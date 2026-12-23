/* Repair Report Pro — independent job paperwork records.
   Documentation only: no permit issuance, safety clearance, inferred checks,
   automatic test results or torque recommendations. Work-order identity is the only automatic entry. */
const PW_REQ=['Not selected','Required','Optional','Not needed'];
const pwF=(key,label,type='text',required=false,options=[])=>({key,label,type,required,options});
const pwG=(key,title,kind,items)=>({key,title,kind,items:items.map(([id,label])=>({id:id,label}))});
const PW_FORMS={
 jsa:{title:'Pre-task job safety analysis',description:'Task steps, job hazards, actual safeguards and crew briefing.',fields:[
 pwF('taskSteps','Task steps — one actual planned activity per line','area',true),pwF('procedure','Applicable procedure / revision or site JSA reference'),pwF('permitRefs','Related permit or isolation references'),pwF('zeroEnergy','Recorded energy-control verification reference / verifier'),pwF('hazardDetails','Other hazards, chemicals and safety data references','area'),pwF('crew','Crew / contractors who participated (names and dates)','area',true),pwF('preComments','Pre-job comments and changes in conditions','area'),pwF('closeout','Housekeeping / closeout observation and person recording it','area'),pwF('improve','Concerns or improvements for future work','area')
 ],groups:[
 pwG('prep','Pre-task readiness','check',[
 ['sop','Applicable procedure identified and reviewed'],['operator','Site contact consulted about job-specific hazards'],['access','Work area and access evaluated'],['isolation','Required energy-control arrangements reviewed'],['line','Pressure-path work requirements reviewed'],['ppe','Required PPE available and appropriate'],['emergency','Emergency facilities and contacts identified'],['confined','Confined-space requirements evaluated'],['hot','Hot work requirements evaluated'],['tools','Tools selected and inspected'],['fall','Fall protection arrangements evaluated'],['ladder','Ladders inspected where applicable'],['lifting','Lifting equipment and inspection records reviewed'],['barricades','Barricades or access control arrangements reviewed'],['power','Temporary electrical equipment inspected'],['routing','Hose and cord routing assessed'],['gloves','Hand protection reviewed'],['brief','Hazards and controls briefed with crew']
 ]),
 pwG('hazards','Job-specific hazards — record presence and controls','hazard',[
 ['traffic','Vehicle / pedestrian traffic or congestion'],['debris','Dust or airborne debris'],['electrical','Electrical exposure'],['combustibles','Flammable or combustible materials'],['thermal','Hot or cold surfaces'],['noise','Noise'],['pressure','Pressure / stored energy'],['heatstress','Heat stress'],['welding','Welding / radiation / sparks'],['rotating','Moving or rotating equipment'],['pinch','Pinch points'],['rigging','Rigging and lifting'],['sharp','Sharp or rough surfaces'],['structure','Structural condition'],['light','Lighting'],['slip','Slip, trip or fall hazards'],['overhead','Overhead work or falling objects'],['manual','Manual material handling'],['chemical','Chemical exposure']
 ]),
 pwG('attention','Human factors reviewed','hazard',[['rushing','Rushing'],['frustration','Frustration'],['fatigue','Fatigue'],['complacency','Complacency'],['focus','Attention / eyes or mind off task'],['line','Line-of-fire exposure'],['grip','Balance, traction or grip']])
 ]},
 hot:{title:'Hot work documentation',description:'Reference the authorized site permit; record actual gas tests, fire watch and closeout.',fields:[
 pwF('permit','Official permit ID / reference','text',true),pwF('area','Specific work area / equipment'),pwF('activity','Actual work description','area'),pwF('company','Performing company / subcontractor'),pwF('issuer','Authorized permit issuer / recorded name','text',true),pwF('issued','Issue date and time from official permit','datetime-local'),pwF('expires','Expiry / void time from official permit','datetime-local'),pwF('workStart','Actual work start','datetime-local'),pwF('workEnd','Actual work end','datetime-local'),pwF('gasMode','Atmospheric test arrangement as documented','select',false,['Initial only','Continuous','Periodic','Not required by authorized permit','Other / see notes']),pwF('gasReadings','Actual atmosphere readings, units, sample location and time (oxygen, combustible gas, other)','area'),pwF('tester','Gas tester / instrument ID / calibration reference'),pwF('otherPermits','Related permits / isolation references'),pwF('fireWatch','Appointed fire watch (recorded name)'),pwF('watchTraining','Fire-watch training verification reference'),pwF('watchStart','Actual fire watch start','datetime-local'),pwF('watchEnd','Actual fire watch end','datetime-local'),pwF('visits','Inspection / supervisor visits (names, actual times, observations)','area'),pwF('precautions','Site-specific precautions and authorized instructions reference','area'),pwF('approvalRefs','Actual approvals and names / dates / times from original permit','area'),pwF('closure','Permit return / closure status, time and responsible person','area')
 ],groups:[
 pwG('prep','Work-area preparation record','check',[['isolate','Required system preparation and isolation documented'],['combustible','Combustible exposure evaluated and controls recorded'],['openings','Nearby openings and adjoining areas evaluated'],['adjacent','Adjacent operations evaluated'],['fireprotection','Fire protection availability verified'],['dust','Dust / housekeeping evaluated'],['watch','Fire-watch arrangement verified where required'],['equipment','Required firefighting equipment available'],['screens','Screens / shields or other required protection verified'],['air','Required air supply / ventilation arrangements verified'],['atm','Required atmospheric monitoring arrangements recorded'],['procedures','Other required safety procedures and permits referenced']]),
 pwG('watch','Fire watch and closeout record','check',[['training','Appointed fire watch training reviewed by responsible person'],['brief','Fire-watch briefing documented'],['watchrecord','Actual watch period / observations documented'],['return','Permit closeout or return documented']])
 ]},
 pressure:{title:'Pressure-path breaking documentation',description:'Record the authorized permit, process information, verification references and crew.',fields:[
 pwF('permit','Official permit ID / reference','text',true),pwF('issuer','Authorized issuer / supervisor / site contact','text',true),pwF('issued','Actual issue date and time','datetime-local'),pwF('expires','Expiry / void time recorded on official permit','datetime-local'),pwF('work','Equipment and actual work description','area'),pwF('medium','Verified process stream / medium'),pwF('pressure','Actual recorded pressure and units'),pwF('sds','Safety data / process information reference'),pwF('ratings','Documented hazard ratings / reference (health, flammability, reactivity)'),pwF('isolation','Recorded isolation method / verification reference','area'),pwF('release','Recorded pressure-release verification reference / verifier','area'),pwF('crew','Personnel, actual dates and start/end times','area'),pwF('otherPermits','Related permits or site procedures'),pwF('closeout','Actual permit closure / void record and responsible person','area')
 ],groups:[pwG('verification','Pressure-path readiness record','check',[
 ['emergency','Emergency eyewash / shower availability checked'],['stream','Process stream and pressure identified'],['sds','Applicable process hazard information reviewed'],['ppe','Required PPE evaluated'],['purge','Purging requirements evaluated under approved procedure'],['updown','Upstream and downstream hazards evaluated'],['isolate','Required isolation verified by authorized personnel'],['release','Required pressure-release verification documented'],['loto','Applicable lockout / tagout verification documented'],['tools','Special tool requirements evaluated'],['adjacent','Nearby work and changing conditions evaluated'],['break','Authorized break-point selection / precautions documented'],['other','Other required permits evaluated']
 ])]},
 tools:{title:'Hand tool inspection',description:'Record actual condition and exceptions for manual tools and PPE.',fields:[
 pwF('toolSet','Tool set / kit / location inspected'),pwF('inspector','Inspector name or ID','text',true),pwF('removed','Defective tools identified and disposition / replacement references','area'),pwF('comments','Additional observations','area')
 ],groups:[pwG('condition','Tool condition','check',[
 ['handles','Handles securely attached'],['damage','Handles free of damage and makeshift repairs'],['grip','Gripping surfaces free of contamination that affects grip'],['electrical','Tools appropriate for the electrical environment where applicable'],['heads','Impact tool heads securely attached'],['struck','Chisels and punches inspected for damage / burrs'],['drivers','Screwdriver tips inspected for damage'],['jaws','Wrench and plier jaws inspected for wear and security'],['sockets','Sockets, extensions and attachments inspected'],['edges','Hand cutting tools inspected for damage'],['blades','Retractable blade mechanisms inspected'],['ppe','Required PPE reviewed for the work']
 ])]},
 qc:{title:'Final assembly QC checklist',description:'Independent assembly and release documentation; current report readings are shown only as reference.',fields:[
 pwF('assemblyTech','Assembly technician (recorded name)'),pwF('qcBy','QC checker / inspector (recorded name)','text',true),pwF('spec','Applicable job specification / serial record revision','text',true),pwF('torqueWrench','Torque wrench ID / calibration record'),pwF('exceptions','Exceptions, rework, disposition and supporting records','area')
 ],groups:[
 pwG('body','Valve body and bonnet','qc',[['flow','Flow direction correct'],['match','Identification / match markings aligned'],['torque','Body / bonnet bolting verified to job specification'],['material','Body / bonnet bolting material verified'],['packing','Packing verified to job specification'],['locknut','Applicable locknut verified']]),
 pwG('act','Actuator','qc',[['mount','Mounting orientation verified'],['bolting','Casing / piston fasteners verified'],['stem','Stem connection verified'],['travel','Travel verified'],['vent','Vent / breather verified'],['fail','Fail action verified'],['bench','Bench / initial set verified']]),
 pwG('instrument','Positioner and instruments','qc',[['cal','Calibration checked against specification'],['diag','Applicable diagnostic testing documented'],['service','Instrument service state verified'],['mount','Mounting verified'],['feedback','Feedback connections verified'],['tubing','Tubing and fittings verified'],['leaks','Applicable tubing leak check documented']]),
 pwG('id','Nameplates and markings','qc',[['correct','Nameplate information verified'],['legible','Nameplates legible'],['tags','Applicable caution / identification tags present']]),
 pwG('shipping','Finish and preservation','qc',[['paint','Paint / finish condition checked'],['color','Specified finish / paint color checked'],['preserve','Specified preservation treatment documented'],['flanges','Flange protection checked'],['ports','Open-port protection checked'],['report','Repair documentation reviewed'],['photos','Required assembly photographs reviewed']])
 ]},
 bolting:{title:'Gasket and bolting worksheet',description:'Record joint configuration, approved procedure, tool ID, specified and actual torque readings. No torque values or sequences are calculated.',fields:[
 pwF('joint','Joint / flange location or identifier','text',true),pwF('flange','Verified flange size / pressure class'),pwF('boltCount','Stud / bolt count','select',false,['4','8','12','16','20','24','Other']),pwF('boltSize','Nominal bolt size'),pwF('boltMaterial','Fastener material / grade'),pwF('gasket','Gasket type, size and material'),pwF('surface','Observed contact surface finish'),pwF('lubricant','Lubricant used'),pwF('procedure','Approved bolting procedure / torque chart ID and revision','text',true),pwF('method','Recorded tightening method','select',false,['Hand wrench','Manual torque wrench','Hydraulic torque wrench','Impact wrench','Other']),pwF('tool','Torque tool ID / calibration reference'),pwF('units','Torque units','select',false,['ft-lb','in-lb','N·m','Other']),pwF('target','Specified final torque from controlled document'),pwF('r1target','Round 1 specified value'),pwF('r1actual','Round 1 actual record'),pwF('r2target','Round 2 specified value'),pwF('r2actual','Round 2 actual record'),pwF('r3target','Round 3 specified value'),pwF('r3actual','Round 3 actual record'),pwF('r4target','Verification round specified value'),pwF('r4actual','Verification round actual record'),pwF('assembler','Joint assembler (recorded name)'),pwF('qcBy','Quality checker (recorded name)'),pwF('notes','Actual measurements, deviations, additional rounds and inspection references','area')
 ],groups:[pwG('joint','Joint preparation and verification records','check',[
 ['isolation','Applicable isolation / condition verification documented'],['components','Flange, fasteners and hardware inspected'],['lubricant','Specified lubrication checked'],['gasket','Specified gasket identification and installation checked'],['sequence','Applicable approved tightening sequence identified'],['tool','Torque tool suitability and calibration verified'],['gap','Joint gap / uniformity verification documented'],['rounds','Actual tightening-round records documented'],['final','Final verification / independent check documented']
 ])]}
};
const PW_IDENTITY=[['order','Work order'],['task','Work task'],['customer','Customer'],['site','Site / location'],['tag','Equipment tag'],['serial','Assembly serial'],['technician','Assigned technician'],['scope','Work order scope (reference)'],['date','Record date'],['recordedBy','Recorded by (actual name)']];
const PW_CHOICES={check:['Yes','No','N/A','Not verified'],hazard:['Present','Not observed','N/A','Not assessed'],qc:['Pass','Fail','N/A','Not verified']};
const PW_QC_REF={
 'body.flow':'final_valvebodybonnet_flow','body.match':'final_valvebodybonnet_match','body.torque':'final_valvebodybonnet_bolting','body.material':'final_valvebodybonnet_material','body.packing':'final_valvebodybonnet_packing','body.locknut':'final_actuator_locknut',
 'act.mount':'final_actuator_mount','act.bolting':'final_actuator_fasteners','act.stem':'final_actuator_connector','act.travel':'final_actuator_travel','act.vent':'final_actuator_vent','act.fail':'final_finalverification_fail','act.bench':'final_actuator_bench',
 'instrument.cal':'final_positionerandaccessories_calibration','instrument.diag':'final_finalverification_diagnostics','instrument.service':'final_positionerandaccessories_service','instrument.mount':'final_positionerandaccessories_mounting','instrument.feedback':'final_positionerandaccessories_linkage','instrument.tubing':'final_positionerandaccessories_tubing','instrument.leaks':'final_positionerandaccessories_leak','id.correct':'final_finalverification_nameplate','shipping.report':'final_finalverification_report'
};
let pwActiveId='';
function pwText(v){return String(v??'').trim()}
function pwData(j){const p=j?.jobPaperwork;return p&&typeof p==='object'?p:{requirements:{},records:[]}}
function pwEnsure(j){if(!j.jobPaperwork||typeof j.jobPaperwork!=='object')j.jobPaperwork={requirements:{},records:[]};const p=j.jobPaperwork;if(!p.requirements||typeof p.requirements!=='object')p.requirements={};if(!Array.isArray(p.records))p.records=[];return p}
function pwReq(j,type){const value=pwData(j).requirements?.[type];return PW_REQ.includes(value)?value:'Not selected'}
function pwRecords(j,type,includeArchived=false){return (Array.isArray(pwData(j).records)?pwData(j).records:[]).filter(r=>r&&typeof r.id==='string'&&/^PW[a-z0-9]+$/i.test(r.id)&&Object.hasOwn(PW_FORMS,r.type)&&(!type||r.type===type)&&(includeArchived||!r.archived))}
function pwFind(j,id){return pwRecords(j,null,true).find(r=>r.id===id)}
function pwSourceIdentity(j){return {order:j.repairOrder||j.id||'',task:j.workTask||'',customer:j.customer||'',site:j.site||'',tag:j.tag||'',serial:j.serial||'',technician:j.assigned==='Unassigned'?'':j.assigned||'',scope:j.scope||j.complaint||''}}
function pwNewRecord(j,type,id,at){if(!Object.hasOwn(PW_FORMS,type))return null;return {id,type,schemaVersion:1,identity:pwSourceIdentity(j),fields:{},checks:{},attachments:[],createdAt:at,recordedAt:null,archived:false}}
function pwDirty(j,r){if(r)r.recordedAt=null;if(j.review==='Approved')j.review='Pending';save()}
function pwRecordFindings(r){
 const found=[],spec=PW_FORMS[r.type];if(!spec)return found;
 for(const g of spec.groups)for(const item of g.items){const v=r.checks?.[g.key+'.'+item.id]?.status;if(['No','Fail','Not verified','Not assessed'].includes(v))found.push(item.label+' — '+v);}
 return found;
}
function pwIssuesForRecord(r){
 const spec=PW_FORMS[r.type];if(!spec)return ['Unknown form template'];
 const issues=[];
 for(const [k,label] of PW_IDENTITY)if(['order','date','recordedBy'].includes(k)&&!pwText(r.identity?.[k]))issues.push(label);
 for(const f of spec.fields)if(f.required&&!pwText(r.fields?.[f.key]))issues.push(f.label);
 if(r.type==='jsa'&&pwText(r.fields?.taskSteps).split(/\n/).filter(x=>x.trim()).length<4)issues.push('Record at least four actual task steps (one per line)');
 let unanswered=0,exceptionNotes=0;
 for(const g of spec.groups)for(const item of g.items){
  const row=r.checks?.[g.key+'.'+item.id]||{},value=row.status;
  if(!PW_CHOICES[g.kind].includes(value))unanswered++;
  if(['No','Fail','Not verified','Not assessed','Present'].includes(value)&&!pwText(row.note))exceptionNotes++;
 }
 if(unanswered)issues.push(unanswered+' checklist item(s) need an explicit answer');
 if(exceptionNotes)issues.push(exceptionNotes+' indicated hazard / exception(s) need recorded controls, observations or disposition');
 return issues;
}
function pwRecordDone(r){return !!r.recordedAt&&!pwIssuesForRecord(r).length&&!r.archived}
function pwRecordStatus(r){if(r.archived)return 'Archived — retained';if(!pwRecordDone(r))return 'Draft';return pwRecordFindings(r).length?'Documented — exceptions recorded':'Documented'}
function pwRequirementStatus(j,type){
 const mode=pwReq(j,type),records=pwRecords(j,type),done=records.filter(pwRecordDone).length;
 return {mode,total:records.length,done,pending:records.length-done,complete:records.length>0&&done===records.length};
}
function paperworkIssues(j){
 return Object.keys(PW_FORMS).filter(type=>pwReq(j,type)==='Required'&&!pwRequirementStatus(j,type).complete).map(type=>'Required job paperwork: '+PW_FORMS[type].title+' — document active record(s).');
}
function pwTotals(j){
 const required=Object.keys(PW_FORMS).filter(t=>pwReq(j,t)==='Required'),complete=required.filter(t=>pwRequirementStatus(j,t).complete).length;
 const selected=Object.keys(PW_FORMS).filter(t=>['Required','Optional'].includes(pwReq(j,t)));
 return {required:required.length,complete,selected:selected.length};
}
function pwOption(value,label,selected){return '<option value="'+esc(value)+'"'+(value===selected?' selected':'')+'>'+esc(label)+'</option>'}
function pwSetRequirement(select){
 const type=select.dataset.pwType,mode=select.value;if(!Object.hasOwn(PW_FORMS,type)||!PW_REQ.includes(mode))return;
 const j=job();if(!persistVisibleFields())return;const old=pwReq(j,type);if(mode===old)return;
 if(old==='Required'&&mode!=='Required'&&!confirm('Remove the required paperwork designation? Existing records are retained. Confirm this matches the actual job requirements.')){select.value=old;return}
 pwEnsure(j).requirements[type]=mode;pwDirty(j);render();const section=document.getElementById('section-job-paperwork');if(section)section.open=true;notify(PW_FORMS[type].title+': '+mode);
}
function pwRequirements(j,compact=false){
 return '<div class="grid pw-catalog">'+Object.entries(PW_FORMS).map(([type,spec])=>{
  const st=pwRequirementStatus(j,type);
  return '<div class="pw-card"><div><b>'+esc(spec.title)+'</b>'+(compact?'':'<p class="sub">'+esc(spec.description)+'</p>')+'</div><label class="field">Job requirement<select data-pw-type="'+type+'" onchange="pwSetRequirement(this)">'+PW_REQ.map(x=>pwOption(x,x,st.mode)).join('')+'</select></label><small id="pw-count-'+type+'">'+esc(st.total?st.done+' / '+st.total+' active record(s) documented':st.mode==='Required'?'Required — not started':'No records started')+'</small>'+
  (compact?'':'<div class="toolbar"><button class="btn secondary" onclick="pwStartRecord(\''+type+'\')">'+(st.total?'New occurrence / shift':'Start record')+'</button></div>')+
  '</div>';
 }).join('')+'</div>';
}
function pwIntakePanel(j){
 return reportSection(j,'job-paperwork','Job paperwork requirements','<p class="sub">Select only the forms the customer or site requires for this work order. Set other forms Optional or Not needed. Nothing is certified by selecting a requirement.</p>'+pwRequirements(j,true)+'<div class="toolbar"><button class="btn secondary" onclick="change(\'paperwork\')">Open job paperwork →</button></div>');
}
function pwOverview(j,review=false){
 const t=pwTotals(j),issues=paperworkIssues(j);
 const rows=Object.entries(PW_FORMS).filter(([type])=>pwReq(j,type)!=='Not selected'||pwRecords(j,type).length).map(([type,spec])=>{
 const st=pwRequirementStatus(j,type);return '<p class="sub"><b>'+esc(spec.title)+':</b> '+esc(st.mode)+' · '+st.done+'/'+st.total+' documented'+(st.mode==='Required'&&!st.complete?' — requires attention':'')+'</p>';
 }).join('');
 const flagged=pwRecords(j).filter(r=>pwRecordDone(r)&&pwRecordFindings(r).length);
 return '<div class="panel noprint"><div class="flex"><div><h3>Job paperwork</h3><p class="sub">'+(t.required?t.complete+' / '+t.required+' required form types documented':t.selected?'Optional forms available':'No required paperwork selected')+'</p></div><button class="btn secondary" onclick="change(\'paperwork\')">Open job paperwork</button></div>'+
 (review?rows+(flagged.length?'<p class="note">'+flagged.length+' documented record(s) contain exceptions or unverified items. Review the actual records; documentation status is not work authorization.</p>':''):'')+
 (issues.length?'<p class="note">'+issues.length+' required paperwork type(s) pending</p>':'')+'</div>';
}
function pwStartRecord(type){
 if(!Object.hasOwn(PW_FORMS,type)||!persistVisibleFields())return;
 const j=job();if(pwReq(j,type)==='Not needed'&&!confirm('This form is marked Not needed. Start a new optional record instead?'))return;const p=pwEnsure(j),r=pwNewRecord(j,type,'PW'+Date.now().toString(36)+Math.random().toString(36).slice(2,10),new Date().toISOString());
 if(!['Required','Optional'].includes(pwReq(j,type)))p.requirements[type]='Optional';
 p.records.push(r);pwActiveId=r.id;pwDirty(j,r);
 if(state.tab!=='paperwork'){flushView();state.tab='paperwork';startView()}
 render();document.getElementById('pw-editor')?.scrollIntoView({block:'start',behavior:'smooth'});
}
function pwOpenRecord(id){const r=pwFind(job(),id);if(!r)return;pwActiveId=r.id;render();document.getElementById('pw-editor')?.scrollIntoView({block:'start',behavior:'smooth'})}
function pwGroupProgress(r,g){return g.items.filter(it=>PW_CHOICES[g.kind].includes(r.checks?.[g.key+'.'+it.id]?.status)).length+' / '+g.items.length+' answered'}
function pwRefresh(r){
 const j=job(),summary=document.getElementById('pw-editor-status'),issues=document.getElementById('pw-editor-issues'),c=document.getElementById('pw-count-'+r.type),st=pwRequirementStatus(j,r.type);
 if(summary)summary.textContent=pwRecordStatus(r);
 if(issues){const m=pwIssuesForRecord(r);issues.textContent=m.length?m.length+' documentation item(s) pending. Review the fields and checklist.':'Required fields and checklist responses are entered. Review accuracy before marking documented.'}
 if(c)c.textContent=st.done+' / '+st.total+' active record(s) documented';
 const card=document.getElementById('pw-list-'+r.id);if(card)card.textContent=pwRecordStatus(r);for(const g of PW_FORMS[r.type].groups){const label=document.getElementById('pw-progress-'+g.key);if(label)label.textContent=pwGroupProgress(r,g)}
}
function pwEdit(el){
 const j=job(),r=pwFind(j,el.dataset.pwRecord);if(!r||r.archived)return;
 const group=el.dataset.pwGroup,key=el.dataset.pwKey;if(!['identity','fields','note'].includes(group))return;
 if(group==='note'){r.checks=r.checks||{};r.checks[key]=r.checks[key]||{};if(r.checks[key].note===el.value)return;r.checks[key].note=el.value;}
 else {r[group]=r[group]||{};if(String(r[group][key]??'')===el.value)return;r[group][key]=el.value;}
 pwDirty(j,r);pwRefresh(r);
}
function pwChoose(btn){
 const j=job(),r=pwFind(j,btn.dataset.pwRecord);if(!r||r.archived)return;
 const key=btn.dataset.pwKey,value=btn.dataset.pwValue,g=PW_FORMS[r.type].groups.find(x=>key.startsWith(x.key+'.'));if(!g||!PW_CHOICES[g.kind].includes(value))return;
 r.checks=r.checks||{};r.checks[key]=r.checks[key]||{};if(r.checks[key].status===value)return;
 r.checks[key].status=value;pwDirty(j,r);
 btn.closest('.pw-picks').querySelectorAll('button').forEach(b=>{b.setAttribute('aria-pressed',b.dataset.pwValue===value?'true':'false')});
 pwRefresh(r);
}
function pwFillIdentity(){
 const j=job(),r=pwFind(j,pwActiveId);if(!r||r.archived)return;
 const values=pwSourceIdentity(j);let count=0;r.identity=r.identity||{};
 for(const [k,v] of Object.entries(values))if(!pwText(r.identity[k])&&pwText(v)){r.identity[k]=v;count++;}
 if(count){pwDirty(j,r);render()}notify(count?count+' blank job fields filled':'Job identity already entered; no values overwritten');
}
function pwRecordDate(){
 const j=job(),r=pwFind(j,pwActiveId);if(!r||r.archived||pwText(r.identity?.date))return;
 const d=new Date();r.identity=r.identity||{};r.identity.date=[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');pwDirty(j,r);render();
}
function pwMarkDocumented(){
 const j=job(),r=pwFind(j,pwActiveId);if(!r||r.archived)return;
 const issues=pwIssuesForRecord(r);if(issues.length){alert('Complete the documentation first:\n'+issues.join('\n'));return}
 if(!confirm('Mark this record as documented? Confirm that entries reflect actual observations and records. This does NOT issue a permit, certify equipment, authorize work, or replace site approval.'))return;
 r.recordedAt=new Date().toISOString();if(j.review==='Approved')j.review='Pending';save();render();notify('Paperwork documented — not a work authorization');
}
function pwArchive(id,archive){
 const j=job(),r=pwFind(j,id);if(!r||!!r.archived===archive)return;
 if(archive&&!confirm('Archive this occurrence? Entries and attachments are retained, but this record will not count toward current paperwork requirements.'))return;
 r.archived=archive;if(j.review==='Approved')j.review='Pending';save();render();
}
function pwInput(r,group,key,label,type='text',options=[],required=false){
 const value=String(r[group]?.[key]??''),attrs=' data-pw-record="'+esc(r.id)+'" data-pw-group="'+group+'" data-pw-key="'+esc(key)+'" '+(r.archived?'disabled ':'');
 const text=esc(label)+(required?' *':'');
 if(type==='area')return '<label class="field">'+text+'<textarea rows="3" '+attrs+' oninput="pwEdit(this)">'+esc(value)+'</textarea></label>';
 if(type==='select')return '<label class="field">'+text+'<select '+attrs+' onchange="pwEdit(this)">'+pwOption('','— not documented —',value)+options.map(x=>pwOption(x,x,value)).join('')+(value&&!options.includes(value)?pwOption(value,value,value):'')+'</select></label>';
 return '<label class="field">'+text+'<input type="'+esc(type)+'" value="'+esc(value)+'" '+attrs+' oninput="pwEdit(this)"></label>';
}
function pwQCReference(j,r,key){
 if(r.type!=='qc')return '';
 const field=PW_QC_REF[key];if(!field||!pwText(j[field]))return '';
 // Do not display an excluded or out-of-scope final result as a current reference.
 const group=Object.keys(FINAL_INSPECTION_ITEMS).find(g=>field.startsWith('final_'+finalGroupId(g)+'_'));
 if(group&&j[finalGroupNAKey(group)]===true)return '';
 return '<p class="sub">Current repair report (reference only): '+esc(j[field])+' — QC result must be entered independently.</p>';
}
function pwRenderCheck(j,r,g,item){
 const key=g.key+'.'+item.id,row=r.checks?.[key]||{},required=['No','Fail','Not verified','Not assessed','Present'].includes(row.status);
 return '<div class="pw-check"><b>'+esc(item.label)+'</b>'+pwQCReference(j,r,key)+'<div class="pw-picks" role="group" aria-label="'+esc(item.label)+'">'+PW_CHOICES[g.kind].map(v=>'<button type="button" class="pw-pick" data-pw-record="'+esc(r.id)+'" data-pw-key="'+esc(key)+'" data-pw-value="'+esc(v)+'" aria-pressed="'+(v===row.status?'true':'false')+'" '+(r.archived?'disabled ':'')+'onclick="pwChoose(this)">'+esc(v)+'</button>').join('')+'</div>'+
 '<label class="field">Observation / controls / disposition'+(required?' *':'')+'<input type="text" data-pw-record="'+esc(r.id)+'" data-pw-group="note" data-pw-key="'+esc(key)+'" value="'+esc(row.note||'')+'" '+(r.archived?'disabled ':'')+'oninput="pwEdit(this)" placeholder="Record applicable detail"></label></div>';
}
function pwAttachPanel(r){
 const attachments=Array.isArray(r.attachments)?r.attachments.filter(a=>a&&typeof a.id==='string'&&/^PWFILE[a-z0-9]+$/i.test(a.id)):[];
 return '<details style="margin:12px 0"><summary><b>Original controlled paperwork / supporting PDFs ('+attachments.length+')</b></summary><p class="sub">Attach the actual authorized form, current controlled instruction or signed record when available. Files stay in this job pack on this device, never in the customer report automatically.</p>'+
 (!r.archived?'<label class="field">Attach PDF (up to 15 MB each)<input type="file" multiple accept=".pdf,application/pdf" onchange="pwAttachPDFs(this)"></label>':'')+
 attachments.map(a=>'<div class="flex"><span>'+esc(a.name)+'</span><button class="btn secondary" onclick="pwDownloadPDF(\''+esc(r.id)+'\',\''+esc(a.id)+'\')">Save PDF</button></div>').join('')+'</details>';
}
async function pwAttachPDFs(input){
 const j=job(),r=pwFind(j,pwActiveId),files=Array.from(input.files||[]);if(!r||r.archived||!files.length)return;input.value='';let saved=0;const errs=[];
 for(const file of files){try{if(!/\.pdf$/i.test(file.name)||file.size>15e6||await file.slice(0,5).text()!=='%PDF-')throw Error('Invalid PDF or exceeds 15 MB');const id='PWFILE'+Date.now().toString(36)+Math.random().toString(36).slice(2,10);await storePhotoBlob(id,file);r.attachments=Array.isArray(r.attachments)?r.attachments:[];r.attachments.push({id,name:file.name,bytes:file.size,at:new Date().toISOString()});saved++;}catch(e){errs.push(file.name+': '+e.message)}}
 if(saved){pwDirty(j,r);if(job()===j)render();notify(saved+' supporting PDF(s) saved locally')}
 if(errs.length)alert('Some files were not saved:\n'+errs.join('\n'));
}
async function pwDownloadPDF(recordId,id){const r=pwFind(job(),recordId),f=r?.attachments?.find(x=>x.id===id);if(!f)return;try{const blob=await readPhotoBlob(id);if(!blob)throw Error('PDF is not available on this device');const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(url),5000)}catch(e){alert(e.message)}}
function pwFileRefs(r){const files=Array.isArray(r.attachments)?r.attachments:[];return files.length?'<h4>Supporting PDF references (separate files)</h4><ul>'+files.map(f=>'<li>'+esc(f.name)+'</li>').join('')+'</ul>':''}
function pwEditor(j,r){
 const spec=PW_FORMS[r.type],issues=pwIssuesForRecord(r);
 return '<section id="pw-editor" class="panel"><div class="flex"><div><h3>'+esc(spec.title)+'</h3><p class="sub">Record '+esc(r.id)+' · '+esc(r.createdAt||'')+'</p></div><span class="badge" id="pw-editor-status">'+esc(pwRecordStatus(r))+'</span></div>'+
 '<p class="note">Documentation worksheet, not an issued permit or authorization. Verify actual site requirements and applicable controlled documents. No result, signature, permit time or torque is automatically entered.</p>'+
 '<div class="toolbar">'+(!r.archived?'<button class="btn secondary" onclick="pwFillIdentity()">Quick fill blank job details</button><button class="btn secondary" onclick="pwRecordDate()">Use today’s record date (if blank)</button>':'')+'<button class="btn secondary" onclick="pwPrint(\''+esc(r.id)+'\')">Print / save this record</button></div>'+
 '<h4>Work-order identity</h4><div class="grid">'+PW_IDENTITY.map(([k,l])=>pwInput(r,'identity',k,l,k==='date'?'date':k==='scope'?'area':'text',[],['order','date','recordedBy'].includes(k))).join('')+'</div>'+
 '<h4>Job-specific information</h4>'+(r.type==='bolting'?'<p class="sub">Work-order size / class reference: '+esc(j.sizeRating||'Not recorded')+'. Use an approved current procedure and chart; the application does not prescribe torque or sequence.</p>':'')+(r.type==='qc'?'<p class="sub">Current recorded torque tool reference: '+esc(j.test_bodyTorqueWrench||'Not recorded')+'. Confirm the actual QC tool independently.</p>':'')+
 '<div class="grid">'+spec.fields.map(f=>pwInput(r,'fields',f.key,f.label,f.type,f.options,f.required)).join('')+'</div>'+
 spec.groups.map((g,i)=>'<details class="pw-group" '+(i===0?'open':'')+'><summary><b>'+esc(g.title)+'</b> <small id="pw-progress-'+esc(g.key)+'">'+esc(pwGroupProgress(r,g))+'</small></summary>'+g.items.map(it=>pwRenderCheck(j,r,g,it)).join('')+'</details>').join('')+
 pwAttachPanel(r)+'<p id="pw-editor-issues" class="sub">'+esc(issues.length?issues.length+' documentation item(s) pending. Review fields and checklist.':'All required responses entered. Review accuracy before marking documented.')+'</p>'+
 '<div class="toolbar">'+(r.archived?'<button class="btn secondary" onclick="pwArchive(\''+esc(r.id)+'\',false)">Restore occurrence</button>':'<button class="btn" onclick="pwMarkDocumented()">Mark documentation recorded</button><button class="btn ghost" onclick="pwArchive(\''+esc(r.id)+'\',true)">Archive occurrence</button>')+'</div></section>';
}
function pwPrintRecord(r){
 const spec=PW_FORMS[r.type];if(!spec)return '';
 const status=pwRecordStatus(r);
 return '<section class="pw-print-record"><h1>'+esc(spec.title)+'</h1><p><b>'+esc(status.toUpperCase())+'</b> · '+esc(r.id)+'</p><p><b>Repair Report Pro — demonstration documentation only.</b> Not an official permit, certification, approval, signature or work authorization. Use the applicable authorized form and controlled procedures.</p>'+
 '<h3>Work-order identity</h3><table><tbody>'+PW_IDENTITY.map(([k,l])=>'<tr><th>'+esc(l)+'</th><td>'+esc(pwText(r.identity?.[k])||'Not documented')+'</td></tr>').join('')+'</tbody></table>'+
 '<h3>Job-specific information</h3><table><tbody>'+spec.fields.map(f=>'<tr><th>'+esc(f.label)+'</th><td>'+esc(pwText(r.fields?.[f.key])||'Not documented')+'</td></tr>').join('')+'</tbody></table>'+
 spec.groups.map(g=>'<h3>'+esc(g.title)+'</h3><table><thead><tr><th>Item</th><th>Recorded response</th><th>Observation / controls / disposition</th></tr></thead><tbody>'+g.items.map(it=>{const v=r.checks?.[g.key+'.'+it.id]||{};return '<tr><td>'+esc(it.label)+'</td><td>'+esc(v.status||'Not documented')+'</td><td>'+esc(v.note||'')+'</td></tr>'}).join('')+'</tbody></table>').join('')+
 pwFileRefs(r)+'<p>Documentation recorded at: '+esc(r.recordedAt||'Not recorded')+'</p><p>Any required actual signatures or approvals must be obtained using the authorized process.</p></section>';
}
function pwPackRecords(j){return pwRecords(j).filter(r=>['Required','Optional'].includes(pwReq(j,r.type)))}
let pwPrintId='';
function pwPrintMarkup(j,records){return '<h2>Job paperwork packet — '+esc(j.repairOrder||j.id)+'</h2>'+records.map(pwPrintRecord).join('')}
function pwPreparePrint(id){
 const j=job(),records=id?[pwFind(j,id)].filter(Boolean):pwPackRecords(j),el=document.getElementById('pw-print');
 if(!el||!records.length)return false;
 el.innerHTML=pwPrintMarkup(j,records);return true;
}
function pwPrint(id){pwPrintId=id||'';if(!pwPreparePrint(pwPrintId)){alert('No records selected for printing.');return}window.print()}
window.addEventListener('beforeprint',()=>{if(document.getElementById('pw-print'))pwPreparePrint(pwPrintId)});
window.addEventListener('afterprint',()=>{pwPrintId=''});
function paperwork(){
 const j=job(),t=pwTotals(j),records=pwRecords(j,null,true),active=pwFind(j,pwActiveId);
 return panel('<div id="pw-ui" class="noprint"><div class="flex"><div><h2>Job paperwork</h2><p class="sub">'+esc(j.repairOrder||j.id)+' · '+esc(j.customer||'Customer not recorded')+' · '+esc(j.tag||'Tag not recorded')+'</p></div><span class="badge">'+(t.required?t.complete+' / '+t.required+' required types documented':'No required forms selected')+'</span></div>'+
 '<p class="note">Select the forms required for this job or shift. Quick fill uses only available work-order identity. All observations, authorizations, measurements and check outcomes must be recorded independently.</p>'+
 '<p class="sub">This demo does not replace site-approved permits or controlled instructions. A documented record is not confirmation that work is safe to start or continue. Use sample data only; all records and PDFs are stored locally.</p>'+
 pwRequirements(j)+'<div class="toolbar"><button class="btn" onclick="pwPrint(\'\')" '+(!pwPackRecords(j).length?'disabled':'')+'>Print / save current paperwork packet</button><button class="btn secondary" onclick="change(\'technician\')">Technician worksheet</button></div>'+
 (records.length?'<h3>Job records</h3><div class="grid">'+records.map(r=>'<div class="pw-card"><b>'+esc(PW_FORMS[r.type].title)+'</b><small>'+esc(r.identity?.date||r.createdAt||'Date not recorded')+' · <span id="pw-list-'+esc(r.id)+'">'+esc(pwRecordStatus(r))+'</span></small><button class="btn secondary" onclick="pwOpenRecord(\''+esc(r.id)+'\')">Open record</button></div>').join('')+'</div>':'<p class="sub">No job paperwork records started. Select a form and start its first occurrence.</p>')+
 (active?pwEditor(j,active):'')+'</div><article id="pw-print" class="report">'+pwPrintMarkup(j,pwPackRecords(j))+'</article>');
}
