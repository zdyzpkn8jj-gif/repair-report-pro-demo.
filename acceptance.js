/* Repair Report Pro customer acceptance capture.
   Local demo documentation only; handwritten marks are not authenticated identities. */
const CS_MAX_STROKES=100,CS_MAX_POINTS=2400,CS_W=900,CS_H=360;
function csDigest(value){
 // Revision identifier for ordinary edit detection; not a cryptographic signature.
 let a=2166136261,b=2246822519;
 for(let i=0;i<value.length;i++){let c=value.charCodeAt(i);a=Math.imul(a^c,16777619);b=Math.imul(b^c,3266489917)}
 return (a>>>0).toString(16).padStart(8,'0')+'-'+(b>>>0).toString(16).padStart(8,'0')+'-'+value.length;
}
function csRevision(j){return csDigest(JSON.stringify([j.id,j.tag,j.serial,reportMainContent(j),reportTrailingContent(j),j.photos||[],j.diagnosticFiles||[],j.reportFiles||[]]))}
function csValidStrokes(strokes){
 if(!Array.isArray(strokes)||!strokes.length||strokes.length>CS_MAX_STROKES)return false;
 let count=0,ink=0;
 for(const s of strokes){
  if(!Array.isArray(s)||!s.length)return false;
  for(let i=0;i<s.length;i++){const p=s[i];if(!Array.isArray(p)||p.length!==2||p.some(x=>typeof x!=='number'||!Number.isFinite(x)||x<0||x>1))return false;
   if(++count>CS_MAX_POINTS)return false;
   if(i)ink+=Math.hypot(p[0]-s[i-1][0],p[1]-s[i-1][1]);
  }
 }
 return ink>=0.018;
}
function csRecordValid(r){return !!(r&&r.version===1&&typeof r.name==='string'&&r.name.trim()&&r.name.length<=120&&typeof r.signedAt==='string'&&Number.isFinite(Date.parse(r.signedAt))&&typeof r.revision==='string'&&r.attested===true&&csValidStrokes(r.strokes))}
function csCanSign(j){return !!j&&j.review==='Approved'&&!missing(j).length}
function csStatus(j){
 const r=j?.customerAcceptance;if(!r)return 'unsigned';
 if(!csRecordValid(r)||r.voidedAt||!csCanSign(j)||r.revision!==csRevision(j))return 'outdated';
 return 'signed';
}
function csInvalidateBeforeSave(jobs){
 for(const j of jobs||[]){const r=j?.customerAcceptance;if(r&&!r.voidedAt&&csStatus(j)==='outdated'){
  r.voidedAt=new Date().toISOString();r.voidReason='Report changed, approval withdrawn, or saved signature data could not be validated.';
 }}
}
function csDistributionToken(j){const r=j.customerAcceptance;return r?[csStatus(j),r.signedAt,r.revision,r.voidedAt,csDigest(JSON.stringify(r.strokes||[]))]:[]}
function csMakeRecord(j,name,role,strokes,checked){
 name=String(name||'').trim();role=String(role||'').trim();
 if(!csCanSign(j))throw Error('Finish advisor approval before recording customer acceptance.');
 if(!name||name.length>120||role.length>120)throw Error('Enter the signer’s name (up to 120 characters).');
 if(!checked)throw Error('The signer must confirm they reviewed this report and entered their own mark.');
 if(!csValidStrokes(strokes))throw Error('Draw a signature or mark before saving.');
 const now=new Date();
 return {version:1,name,role,attested:true,signedAt:now.toISOString(),localTime:now.toLocaleString(),timezone:Intl.DateTimeFormat().resolvedOptions().timeZone||'',revision:csRevision(j),strokes:strokes.map(s=>s.map(p=>[p[0],p[1]])),demo:true};
}
function csPaint(canvas,strokes){
 const ctx=canvas.getContext('2d');if(!ctx)return false;ctx.clearRect(0,0,canvas.width,canvas.height);
 ctx.strokeStyle='#122b49';ctx.fillStyle='#122b49';ctx.lineWidth=3.5*canvas.width/CS_W;ctx.lineCap='round';ctx.lineJoin='round';
 for(const s of strokes){if(!s.length)continue;const [x,y]=s[0];ctx.beginPath();ctx.moveTo(x*canvas.width,y*canvas.height);if(s.length===1){ctx.arc(x*canvas.width,y*canvas.height,ctx.lineWidth/2,0,Math.PI*2);ctx.fill();continue}
 for(let i=1;i<s.length;i++)ctx.lineTo(s[i][0]*canvas.width,s[i][1]*canvas.height);ctx.stroke()}
 return true;
}
function csImage(strokes){
 if(!csValidStrokes(strokes))return '';
 try{const c=document.createElement('canvas');c.width=CS_W;c.height=CS_H;if(!csPaint(c,strokes))return '';return c.toDataURL('image/png')}catch(e){return ''}
}
function csDate(r){return (r.localTime||r.signedAt)+(r.timezone?' · '+r.timezone:'')}
function csSignatureSummary(j){
 const status=csStatus(j),r=j.customerAcceptance;
 if(status==='signed')return '<div class="success">Customer acceptance mark saved · '+esc(r.name)+' · '+esc(csDate(r))+'</div>';
 if(status==='outdated')return '<div class="alert">Previous customer acceptance is not current. A new signature is needed for the approved report revision. Prior record retained.</div>';
 return '<p class="sub">Customer acceptance is optional and separately recorded after advisor approval.</p>';
}
function csTechnicianPanel(j){
 return '<div class="panel noprint"><h4>Customer acceptance signature</h4>'+csSignatureSummary(j)+'<button type="button" class="btn secondary" onclick="csOpen()">Open acceptance signature pad</button></div>';
}
function csOpen(){change('report');document.getElementById('cs-panel')?.scrollIntoView({block:'start',behavior:'smooth'})}
function csPanel(j){
 const status=csStatus(j),r=j.customerAcceptance;
 const introduction='<p class="sub">Optional customer acceptance, separate from advisor approval. Use a mouse, finger or stylus. This public demonstration stores the mark on this device only; use fictional names and test marks, not actual customer signatures.</p>';
 const history=Array.isArray(j.customerAcceptanceHistory)?j.customerAcceptanceHistory.length:0;
 if(status==='signed')return '<section id="cs-panel" class="cs-panel noprint"><h3>Customer acceptance signature</h3>'+introduction+csSignatureSummary(j)+'<div class="toolbar"><button type="button" class="btn secondary" onclick="csVoid()">Withdraw signature / record a new one</button></div><p class="sub">The mark is embedded in the printable report below. '+history+' earlier record(s) retained.</p></section>';
 if(!csCanSign(j))return '<section id="cs-panel" class="cs-panel noprint"><h3>Customer acceptance signature</h3>'+introduction+csSignatureSummary(j)+'<p class="note">Approve the report first to enable signing. No signature is generated automatically.</p><button type="button" class="btn secondary" onclick="change(\'review\')">Advisor review</button></section>';
 return '<section id="cs-panel" class="cs-panel noprint"><h3>Customer acceptance signature</h3>'+introduction+csSignatureSummary(j)+'<div class="grid"><label class="field">Signer’s printed name<input id="cs-name" maxlength="120" autocomplete="off" placeholder="Demo customer representative"></label><label class="field">Title / role (optional)<input id="cs-role" maxlength="120" autocomplete="off" placeholder="e.g. Site representative"></label></div><label class="field">Draw signature or mark below</label><div class="cs-canvas-wrap"><canvas id="cs-canvas" width="'+CS_W+'" height="'+CS_H+'" aria-label="Signature drawing area" role="img"></canvas><span class="cs-baseline" aria-hidden="true"></span></div><div class="toolbar"><button type="button" class="btn secondary" id="cs-undo" disabled>Undo stroke</button><button type="button" class="btn ghost" id="cs-clear" disabled>Clear drawing</button></div><label class="cs-attest"><input id="cs-attest" type="checkbox"> I reviewed this report and am entering my own signature or mark for this demonstration.</label><p class="sub" id="cs-message" role="status">Draw a signature, enter a name and confirm before saving.</p><div class="toolbar"><button type="button" class="btn" id="cs-save" disabled>Save acceptance signature</button></div><p class="note">Date and time are recorded automatically using this device. Not an authenticated or tamper-proof signature service.</p></section>'
}
function csPrintedReport(j){
 const status=csStatus(j),r=j.customerAcceptance;
 if(status==='signed'){
  const image=csImage(r.strokes);
  if(!image)return '<section class="section"><h3>Customer acceptance</h3><p class="note">Saved signature image could not be rendered; verify before sharing.</p></section>';
  return '<section class="section cs-print"><h3>Customer acceptance signature</h3><div class="grid"><p><b>Signer:</b><br>'+esc(r.name)+'</p><p><b>Role:</b><br>'+esc(r.role||'Not provided')+'</p><p><b>Recorded date and time:</b><br>'+esc(csDate(r))+'</p><p><b>Report revision:</b><br>'+esc(r.revision)+'</p></div><img class="cs-mark-image" src="'+image+'" alt="Recorded handwritten customer acceptance mark"><p class="note">Demonstration mark recorded on this device. Not an authenticated identity or actual customer authorization.</p></section>';
 }
 if(status==='outdated')return '<section class="section cs-print"><h3>Customer acceptance</h3><p>Not signed for this report revision. Previous mark is retained in the local record and is not presented as current acceptance.</p></section>';
 return j.final_signatureLine===true?'<section class="section cs-print"><h3>Customer acceptance</h3><p style="margin-top:25px"><b>Customer signature:</b> ____________________________________ &nbsp; <b>Date:</b> _______________</p><p class="note">Unsigned line for optional paper acceptance.</p></section>':'';
}
function csVoid(){
 const j=job();if(csStatus(j)!=='signed')return;
 if(!confirm('Withdraw the current demonstration signature? The mark and timestamp will remain in the local history, but will not appear as current acceptance.'))return;
 const old=structuredClone(j.customerAcceptance);
 j.customerAcceptance.voidedAt=new Date().toISOString();j.customerAcceptance.voidReason='Withdrawn by app user; replacement signature required.';
 if(save()===false){j.customerAcceptance=old;return}
 render();document.getElementById('cs-panel')?.scrollIntoView({block:'start'});notify('Signature withdrawn; prior record retained');
}
function csBind(){
 const c=document.getElementById('cs-canvas');if(!c)return;
 const j=job(),name=document.getElementById('cs-name'),role=document.getElementById('cs-role'),attest=document.getElementById('cs-attest'),saveBtn=document.getElementById('cs-save'),undo=document.getElementById('cs-undo'),clear=document.getElementById('cs-clear'),msg=document.getElementById('cs-message');
 let strokes=[],active=null,pointer=null,pointCount=0;
 const current=()=>job()===j&&c.isConnected;
 const update=()=>{csPaint(c,strokes);undo.disabled=strokes.length===0;clear.disabled=strokes.length===0;saveBtn.disabled=!current()||!name.value.trim()||name.value.trim().length>120||!attest.checked||!csValidStrokes(strokes);msg.textContent=pointCount>=CS_MAX_POINTS?'Drawing limit reached; undo or clear to continue.':saveBtn.disabled?'Draw a signature, enter a name and confirm before saving.':'Ready to save the acceptance signature.'};
 const point=e=>{const r=c.getBoundingClientRect();if(!r.width||!r.height)return null;const clamp=x=>Math.round(Math.max(0,Math.min(1,x))*10000)/10000;return [clamp((e.clientX-r.left)/r.width),clamp((e.clientY-r.top)/r.height)]};
 const add=e=>{if(!active||pointCount>=CS_MAX_POINTS)return;const p=point(e);if(!p)return;const last=active.at(-1);if(last&&Math.hypot(p[0]-last[0],p[1]-last[1])<0.0015)return;active.push(p);pointCount++};
 c.addEventListener('pointerdown',e=>{if(pointer!==null||!current()||pointCount>=CS_MAX_POINTS||strokes.length>=CS_MAX_STROKES||(e.pointerType==='mouse'&&e.button!==0))return;e.preventDefault();const p=point(e);if(!p)return;active=[p];strokes.push(active);pointCount++;pointer=e.pointerId;try{c.setPointerCapture(pointer)}catch(err){}update()});
 c.addEventListener('pointermove',e=>{if(e.pointerId!==pointer||!active)return;e.preventDefault();const events=typeof e.getCoalescedEvents==='function'?e.getCoalescedEvents():[];for(const ev of events.length?events:[e])add(ev);update()});
 function finish(e,discard=false){if(e.pointerId!==pointer)return;if(discard&&active){pointCount-=active.length;strokes.pop()}else add(e);active=null;pointer=null;update()}
 c.addEventListener('pointerup',e=>finish(e));c.addEventListener('pointercancel',e=>finish(e,true));c.addEventListener('lostpointercapture',e=>{if(e.pointerId===pointer){active=null;pointer=null;update()}});
 undo.addEventListener('click',()=>{if(pointer!==null)return;const removed=strokes.pop();pointCount-=removed?.length||0;update()});
 clear.addEventListener('click',()=>{if(pointer!==null)return;strokes=[];pointCount=0;update()});
 name.addEventListener('input',update);role.addEventListener('input',update);attest.addEventListener('change',update);
 saveBtn.addEventListener('click',()=>{
  if(!current()||pointer!==null)return;
  try{
   const record=csMakeRecord(j,name.value,role.value,strokes,attest.checked);
   if(csStatus(j)==='signed')throw Error('Withdraw the existing signature before replacing it.');
   const old=j.customerAcceptance,oldHistory=j.customerAcceptanceHistory;
   if(old)j.customerAcceptanceHistory=[...(Array.isArray(oldHistory)?oldHistory:[]),structuredClone(old)];
   j.customerAcceptance=record;
   if(save()===false){if(old)j.customerAcceptance=old;else delete j.customerAcceptance;if(oldHistory)j.customerAcceptanceHistory=oldHistory;else delete j.customerAcceptanceHistory;throw Error('Signature was not saved; drawing is retained so you can retry.')}
   render();document.getElementById('cs-panel')?.scrollIntoView({block:'start'});notify('Acceptance signature saved locally');
  }catch(e){msg.textContent=e.message}
 });
 update();
}
