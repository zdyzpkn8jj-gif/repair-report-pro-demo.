/* Repair Report Pro photo module: offline device-local IndexedDB image blobs.
   Photo metadata belongs to each work order; no cloud uploads are configured. */
const PHOTO_CATEGORIES=[
 ['datatag','Data tags / equipment nameplates'],
 ['assembly','Assembly overview'],
 ['damage','Visible damage'],
 ['body','Valve body / pressure boundary'],
 ['seat','Seat / landing surfaces'],
 ['gasket','Gasket / bonnet sealing surfaces'],
 ['packing','Packing bore / packing box'],
 ['hardware','Studs / nuts / bolting'],
 ['trim','Trim / plug / disc'],
 ['actuator','Actuator / positioner'],
 ['after','Completed assembly'],
 ['shipping','Shipping / protective condition'],
 ['other','Other inspection photograph']
];
let photoDbPromise=null,photoUrls=[];
function photoDb(){
 if(!('indexedDB' in window))return Promise.reject(new Error('Photo storage is not supported on this browser'));
 if(!photoDbPromise)photoDbPromise=new Promise((resolve,reject)=>{
  const req=indexedDB.open('rrp-device-photos-v1',1);
  req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains('images'))req.result.createObjectStore('images')};
  req.onsuccess=()=>resolve(req.result);
  req.onerror=()=>reject(req.error||new Error('Local photo database unavailable'));
 }).catch(err=>{photoDbPromise=null;throw err});
 return photoDbPromise;
}
async function storePhotoBlob(id,blob){
 const db=await photoDb();
 return new Promise((resolve,reject)=>{
  const t=db.transaction('images','readwrite'),request=t.objectStore('images').put(blob,id);
  t.oncomplete=()=>resolve();
  t.onerror=()=>reject(t.error||request.error||new Error('Photo storage failed'));
  t.onabort=()=>reject(t.error||new Error('Photo storage aborted'));
 });
}
async function readPhotoBlob(id){
 const db=await photoDb();
 return new Promise((resolve,reject)=>{
  const t=db.transaction('images','readonly'),r=t.objectStore('images').get(id);
  r.onsuccess=()=>resolve(r.result||null);
  r.onerror=()=>reject(r.error||new Error('Cannot read photo'));
 });
}
async function deletePhotoBlob(id){
 const db=await photoDb();
 return new Promise((resolve,reject)=>{
  const t=db.transaction('images','readwrite');t.objectStore('images').delete(id);
  t.oncomplete=resolve;t.onerror=()=>reject(t.error||new Error('Could not delete photo'));
 });
}
function categoryName(id){return PHOTO_CATEGORIES.find(c=>c[0]===id)?.[1]||'Other'}
function photosFor(j){return Array.isArray(j.photos)?j.photos:[]}
const PHOTO_STAGES=['As found','As left','As shipped'];
function photoStageChoices(stage,allowLegacy=false){
 const values=allowLegacy&&stage&&!PHOTO_STAGES.includes(stage)?[...PHOTO_STAGES,stage]:PHOTO_STAGES;
 return (allowLegacy&&!stage?'<option value="" selected>Not documented</option>':'')+values.map(s=>'<option value="'+esc(s)+'"'+(s===stage?' selected':'')+'>'+esc(s)+'</option>').join('');
}
function photoCategoryChoices(category){
 const values=PHOTO_CATEGORIES.some(([id])=>id===category)||!category?PHOTO_CATEGORIES:[...PHOTO_CATEGORIES,[category,'Earlier category: '+category]];
 return values.map(([id,label])=>'<option value="'+esc(id)+'"'+(id===category?' selected':'')+'>'+esc(label)+'</option>').join('');
}
function photoIncluded(p){return p.includeInReport!==false&&PHOTO_STAGES.includes(p.stage)}
function photoCard(p){
 const isIncluded=photoIncluded(p),legacy=!PHOTO_STAGES.includes(p.stage);
 return '<div class="photo-card" data-photo-card="'+esc(p.id)+'"><div class="photo-image"><img data-photo-id="'+esc(p.id)+'" alt="'+esc(categoryName(p.category))+'" loading="lazy"><span class="photo-fallback">Loading photo…</span></div>'+
 '<small>'+esc(p.taken||'')+'</small><div class="grid"><label class="field">Stage<select aria-label="Photo stage" onchange="updatePhotoMeta(\''+esc(p.id)+'\',\'stage\',this.value)">'+photoStageChoices(p.stage,true)+'</select></label><label class="field">Category<select aria-label="Photo category" onchange="updatePhotoMeta(\''+esc(p.id)+'\',\'category\',this.value)">'+photoCategoryChoices(p.category)+'</select></label></div>'+
 '<label class="field">Description<textarea rows="2" oninput="updatePhotoCaption(\''+esc(p.id)+'\',this.value)">'+esc(p.caption||'')+'</textarea></label>'+
 '<label style="display:flex;gap:8px;align-items:center"><input type="checkbox" '+(isIncluded?'checked ':'')+(legacy?'disabled ':'')+'onchange="updatePhotoMeta(\''+esc(p.id)+'\',\'includeInReport\',this.checked)">Include in customer report</label>'+
 (legacy?'<p class="sub">Assign a current reporting stage to include this earlier image.</p>':'')+
 '<div class="photo-actions"><button type="button" class="btn secondary" onclick="downloadJobPhoto(\''+esc(p.id)+'\')">Save image</button><button type="button" class="btn ghost" onclick="removeJobPhoto(\''+esc(p.id)+'\')">Remove</button></div></div>';
}
function photoSection(j){
 const photos=photosFor(j);
 return '<section class="panel photo-panel" style="margin-top:16px"><h3>Photographic evidence <span class="badge" id="photo-count">'+photos.length+' saved · '+photos.filter(photoIncluded).length+' in report</span></h3>'+
 '<p class="sub">Capture as-found assembly, damage, trim, body and seating surfaces, packing box, bolting, as-left condition and as-shipped condition. Photos stay on this device for this demo; no cloud sync or image backup is configured.</p>'+
 '<div class="grid photo-controls"><label class="field">Photo category<select id="photoCategory">'+photoCategoryChoices('datatag')+'</select></label>'+
 '<label class="field">Inspection stage<select id="photoStage">'+photoStageChoices('As found')+'</select></label></div>'+
 '<label class="field">Photo description (optional)<input id="photoCaption" placeholder="Description applied to selected images"></label>'+
 '<div class="photo-capture"><label class="field photo-upload">Take photo<input type="file" accept="image/*" capture="environment" onchange="addJobPhotos(this)" aria-label="Take inspection photograph"></label><label class="field photo-upload">Bulk upload photos<input type="file" id="photoInput" accept="image/*" multiple onchange="addJobPhotos(this)" aria-label="Select inspection photographs"></label></div>'+
 '<p class="sub" id="photoFeedback" role="status">Select several photos at once, then adjust each photo’s category, stage, caption and report inclusion. Images are reduced in size for local storage.</p>'+
 (photos.length?'<div class="grid photo-controls"><label class="field">Filter stage<select id="photoFilter" onchange="filterJobPhotos()"><option value="">All stages</option>'+photoStageChoices('')+'<option value="legacy">Earlier inspection / repair</option><option value="excluded">Excluded from report</option></select></label><label class="field">Search photos<input type="search" id="photoSearch" oninput="filterJobPhotos()" placeholder="Caption, category or filename"></label></div>':'')+
 '<div class="photo-grid">'+photos.map(photoCard).join('')+'</div><p class="sub" id="photoNoMatches" hidden>No photos match the current filter.</p></section>';
}
function updatePhotoCount(){const photos=photosFor(job()),label=document.getElementById('photo-count');if(label)label.textContent=photos.length+' saved · '+photos.filter(photoIncluded).length+' in report'}
function filterJobPhotos(){
 const filter=document.getElementById('photoFilter')?.value||'',term=String(document.getElementById('photoSearch')?.value||'').trim().toLowerCase();let shown=0;
 for(const p of photosFor(job())){
  const el=document.querySelector('[data-photo-card="'+p.id+'"]');if(!el)continue;
  const stageMatch=!filter||(filter==='excluded'?!photoIncluded(p):filter==='legacy'?!PHOTO_STAGES.includes(p.stage):filter===p.stage);
  const queryMatch=[p.caption,categoryName(p.category),p.filename,p.stage].filter(Boolean).join(' ').toLowerCase().includes(term);
  el.hidden=!(stageMatch&&queryMatch);if(!el.hidden)shown++;
 }
 const empty=document.getElementById('photoNoMatches');if(empty)empty.hidden=shown>0||photosFor(job()).length===0;
}
function updatePhotoMeta(id,key,value){
 const j=job(),p=photosFor(j).find(x=>x.id===id);if(!p)return;
 if(key==='stage'&&!PHOTO_STAGES.includes(value)&&value!==p.stage)return;
 if(key==='category'&&!PHOTO_CATEGORIES.some(([k])=>k===value)&&value!==p.category)return;
 if(key==='includeInReport'&&typeof value!=='boolean')return;
 if(!['stage','category','includeInReport'].includes(key)||p[key]===value)return;
 if(!persistVisibleFields())return;
 const prevStage=p.stage;p[key]=value;
 if(key==='stage'&&!PHOTO_STAGES.includes(prevStage)&&PHOTO_STAGES.includes(value)&&p.includeInReport===undefined)p.includeInReport=false;
 if(j.review==='Approved')j.review='Pending';save();
 if(key==='stage'){const card=document.querySelector('[data-photo-card="'+p.id+'"]');if(card){const box=card.querySelector('input[type="checkbox"]');if(box){box.disabled=!PHOTO_STAGES.includes(p.stage);box.checked=photoIncluded(p)}const msg=card.querySelector('p.sub');if(msg&&PHOTO_STAGES.includes(p.stage))msg.hidden=true;}}
 updatePhotoCount();filterJobPhotos();
}
function photoReport(j){
 const photos=photosFor(j);
 return '<section class="section"><h3>Inspection photographs ('+photos.length+')</h3>'+
 (!photos.length?'<p>No inspection photographs attached to this work order.</p>':
 '<div class="photo-grid photo-report-grid">'+photos.map(p=>'<figure class="photo-card"><div class="photo-image"><img data-photo-id="'+esc(p.id)+'" alt="'+esc(categoryName(p.category))+'"><span class="photo-fallback">Photo unavailable on this device — confirm before sharing</span></div><figcaption><b>'+esc(categoryName(p.category))+'</b> — '+esc(p.stage||'')+(p.caption?'<p>'+esc(p.caption)+'</p>':'')+'</figcaption></figure>').join('')+'</div>')+
 '</section>';
}
async function normalizePhoto(file){
 if(!file.type.startsWith('image/'))throw Error('Unsupported photo type');
 if(file.size>25*1024*1024)throw Error('Photo exceeds 25 MB');
 // Browser image decoding applies camera orientation where supported.
 const bitmap=await createImageBitmap(file);
 try{
  const scale=Math.min(1,1600/Math.max(bitmap.width,bitmap.height));
  const canvas=document.createElement('canvas');
  canvas.width=Math.max(1,Math.round(bitmap.width*scale));
  canvas.height=Math.max(1,Math.round(bitmap.height*scale));
  canvas.getContext('2d').drawImage(bitmap,0,0,canvas.width,canvas.height);
  return await new Promise((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(Error('Could not prepare photo')),'image/jpeg',0.8));
 }finally{bitmap.close()}
}
async function addJobPhotos(input){
 const files=Array.from(input.files||[]);if(!files.length)return;
 if(!persistVisibleFields())return;
 input.value='';
 const j=job(),workId=j.id,category=document.getElementById('photoCategory')?.value||'other',stage=document.getElementById('photoStage')?.value||'As found',caption=document.getElementById('photoCaption')?.value.trim()||'';
 const status=document.getElementById('photoFeedback');if(status)status.textContent='Saving '+files.length+' photo(s) on this device…';
 let count=0,errors=[];
 for(const file of files){
  const id='P'+Date.now().toString(36)+Math.random().toString(36).slice(2,10);
  try{
   const blob=await normalizePhoto(file);
   await storePhotoBlob(id,blob);
   j.photos=j.photos||[];
   j.photos.push({id,category,stage,caption,includeInReport:true,taken:new Date().toLocaleString(),filename:file.name,bytes:blob.size});
   count++;
  }catch(err){errors.push(file.name+': '+err.message)}
 }
 if(count){j.review='Pending';save();render();notify(count+' inspection photo(s) saved locally');}
 if(errors.length)alert('Some images could not be stored:\n'+errors.join('\n')+'\nPhotos already saved were kept.');
 else if(!count&&status)status.textContent='No photos were saved.';
}
function updatePhotoCaption(id,value){
 const p=photosFor(job()).find(x=>x.id===id);if(!p)return;
 p.caption=value;job().review='Pending';save();
}
async function removeJobPhoto(id){
 if(!confirm('Remove this photo from the current work order and this device?'))return;
 const j=job(),p=photosFor(j).find(x=>x.id===id);if(!p)return;
 try{await deletePhotoBlob(id);j.photos=j.photos.filter(x=>x.id!==id);j.review='Pending';save();render();notify('Photo removed')}
 catch(e){alert('Could not remove photo: '+e.message)}
}
async function downloadJobPhoto(id){
 try{
  const blob=await readPhotoBlob(id);if(!blob)throw Error('Original photo is not stored on this device');
  const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=id+'.jpg';a.click();setTimeout(()=>URL.revokeObjectURL(url),5000);
 }catch(e){alert(e.message)}
}
async function hydratePhotoImages(){
 photoUrls.forEach(u=>URL.revokeObjectURL(u));photoUrls=[];
 const els=[...document.querySelectorAll('img[data-photo-id]')];
 for(const el of els){
  if(!el.isConnected)continue;
  try{
   const blob=await readPhotoBlob(el.dataset.photoId);
   if(!blob){el.closest('.photo-image')?.classList.add('photo-missing');continue}
   const url=URL.createObjectURL(blob);photoUrls.push(url);
   if(el.isConnected){el.src=url;el.closest('.photo-image')?.classList.add('photo-loaded')}
   else URL.revokeObjectURL(url);
  }catch(e){el.closest('.photo-image')?.classList.add('photo-missing')}
 }
}
