/* Anonymized, replayable training work order based on a repair-report video.
   No employer/customer identifiers, original photographs, OEM PDFs or genuine approvals.
   All entries are training fixtures, not equipment specifications or instructions. */
const REPLAY_VERSION=1;
const REPLAY_STEPS=[
 {title:'Advisor intake',tab:'intake'},
 {title:'As-found inspection',tab:'technician',button:'1 · Record sample as-found inspection'},
 {title:'Overhaul / as left',tab:'technician',button:'2 · Record sample overhaul'},
 {title:'Calibration and diagnostics',tab:'technician',button:'3 · Record sample testing'},
 {title:'Final inspection',tab:'review',button:'4 · Record sample final inspection'},
 {title:'Advisor approval & report',tab:'report'}
];
function isReportReplay(j){return j?.demo===true&&j.reportReplay?.version===REPLAY_VERSION}
function replayStep(j){return Math.max(0,Math.min(4,Number(j?.reportReplay?.step)||0))}
function replayFill(j,fields){for(const [k,v] of Object.entries(fields))if(j[k]===undefined||j[k]===null||j[k]==='')j[k]=v}
function reportReplayFixture(id){
 return {id,repairOrder:id,workTask:'TASK-DEMO-01',customerRef:'DEMO-PO-01',tag:'DEMO-TCV-210',customer:'Summit Process Industries (fictional)',site:'Training site — Water Service',serviceCenter:'Demo service center',assigned:'Demo Technician',purchaseOrder:'DEMO-PO-01',serviceDate:'2026-10-01',surplus:'No',project:'Fictional valve overhaul',serviceJobType:'Functional repair',processMedium:'Water',
 device:'Sliding-stem control valve',manufacturer:'Fisher',serial:'DEMO-BODY-210',model:'NotchFlo DST',sizeRating:'2 in / Class 1500',bodyConnection:'Buttweld',packingType:'Graphite',trimCharacteristic:'NotchFlo',trimPort:'1-1/2 in',flowDirection:'Up',bodyBolting:'B7 (illustrative reported material)',actuator:'Pneumatic diaphragm / digital positioner',actuatorBrand:'Fisher',actuatorSerial:'DEMO-ACT-210',actuatorModel:'667',actuatorSize:'60',actuatorFailAction:'Fail close',handwheel:'None',actuatorMounting:'N/A',actuatorMountingPosition:'1',positionerBrand:'Fisher',positionerSerial:'Unknown',positionerModel:'DVC6200',positionerAction:'Direct',positionerWirePositive:'Black',positionerWireNegative:'White',accessories:'67CFR regulator',
 complaint:'Scheduled valve overhaul and actuator service.',scope:'Remove actuator and overhaul valve trim, seals and packing; inspect reusable body and actuator components; reassemble, replace digital positioner, calibrate and document final verification. Training reconstruction from a completed repair report.',
 status:'Not started',percent:0,priority:'Normal',findings:'',action:'',verification:'Not performed',testing:'',parts:[],tools:[],notes:'',hold:'',review:'Pending',created:new Date().toISOString().slice(0,10),demo:true,
 reportReplay:{version:REPLAY_VERSION,step:0},history:[{at:new Date().toLocaleString(),text:'Fictional report replay started; identities replaced and example data reconstructed.'}]};
}
// Explicit part-level training observations. They are not auto-filled on any real job.
const REPLAY_FINDINGS={
 body:{body:['Worn','Clean'],gasket:['Worn','Clean'],seat:['Worn','Clean'],bonnet:['Worn','Reuse'],packing:['Worn','Polish'],bolting:['Corroded','Replace']},
 trim:{plug:['Worn','Replace'],cage:['Worn','Replace'],seat:['Worn','Replace'],stem:['Worn','Replace'],bushing:['N/A','N/A'],seals:['Worn','Replace']},
 actuator:{assembly:['Worn','Rebuild'],casing:['Worn','Clean'],stem:['Worn','Replace'],connector:['Good','Reuse'],bushing:['Worn','Replace'],spring:['Good','Reuse'],bolting:['Worn','Replace'],soft:['Worn','Replace'],handwheel:['N/A','N/A']},
 positioner:{assembly:['Worn','Replace'],relay:['Worn','Replace'],ip:['Worn','Replace'],feedback:['Good','Reuse'],gauges:['Worn','Replace']},
 accessories:{tubing:['Good','Reuse'],airset:['Worn','Reuse'],accessory:['N/A','N/A']}
};
const REPLAY_FINAL={
 'Valve body / bonnet':{flow:'Pass',match:'Pass',bolting:'Pass',material:'N/A',packing:'Pass',clean:'Pass'},
 'Actuator':{mount:'Pass',fasteners:'Pass',connector:'Pass',locknut:'Pass',travel:'Pass',bench:'Pass',stops:'N/A',block:'Pass',handwheel:'N/A',vent:'Pass',scale:'N/A'},
 'Positioner and accessories':{range:'N/A',transducer:'N/A',otherRange:'N/A',calibration:'Pass',mounting:'Pass',linkage:'Pass',tubing:'Pass',leak:'Pass',wiring:'Pass',service:'Pass',transmitter:'Pass',terminal:'Pass',regulator:'Pass',vents:'Pass',booster:'Pass',gauges:'N/A'},
 'Final verification':{nameplate:'Pass',fail:'Pass',switches:'N/A',solenoid:'N/A',isolation:'Pass',stroke:'Pass',dcs:'Pass',drains:'Pass',locks:'N/A',diagnostics:'Pass',report:'Pass',tools:'N/A',area:'Pass'}
};
const REPLAY_SHOTS=[
 {step:1,stage:'As found assembly',items:['Assembly overview','Valve and positioner identification','Actuator nameplate']},
 {step:1,stage:'As found trim',items:['Worn trim / plug and stem','Bolting condition','Sealing and seating surfaces']},
 {step:2,stage:'As left trim',items:['Replacement plug / stem','Seat ring and gasket kit','Rebuilt diaphragm assembly','New bushings and seals']},
 {step:2,stage:'As left assembly',items:['Completed valve assembly','New digital positioner','Packing and accessory condition']}
];
function replayApply(j,step){
 if(!isReportReplay(j)||step!==replayStep(j)+1||step>4)throw Error('Replay steps must be recorded in sequence.');
 if(step===1){
  for(const [group,parts] of Object.entries(REPLAY_FINDINGS))for(const [part,[found,action]] of Object.entries(parts))replayFill(j,{['part_'+group+'_'+part+'_found']:found,['part_'+group+'_'+part+'_rec']:action});
  replayFill(j,{part_body_comments:'Training reconstruction: body, seating and gasket surfaces showed wear. Inspect and clean reusable surfaces; replace affected hardware.',part_trim_comments:'Worn plug/stem, cage, seat and seals identified; replacement trim and soft goods planned.',part_actuator_comments:'Actuator disassembled for overhaul; inspect reusable connector and spring; replace worn stem/rod, bolting, bushing and soft goods.',part_positioner_comments:'Worn digital positioner identified for replacement; original instrument serial not readable.',part_accessories_comments:'Tubing and regulator remain in service for this illustrative example; note follow-up for regulator.',cal_af_travel:'3/8 in',cal_af_benchSet:'23–35 psi',cal_af_signalOpen:'20 mA',cal_af_signalClosed:'4 mA',cal_af_supply:'50 psi',cal_af_failAction:'Close',test_afDiagnostics:'No'});
  j.constructionConfirmed={signature:constructionSignature(j),at:new Date().toISOString(),assigned:'Demo Technician (simulated confirmation)'};
  j.status='Inspection';j.percent=35;
 }
 if(step===2){
  for(const k of REPORT_CONSTRUCTION_KEYS){const v=k==='positionerSerial'?'DEMO-DVC-NEW-210':reportConstructionValue(j,k);if(v)replayFill(j,{['left_'+k]:v})}
  replayFill(j,{constructionChanged:'Yes',constructionDifferenceNote:'Digital positioner replaced; installed instrument serial differs from the original unconfirmed serial. All identifying numbers are fictional.',scopeCompleted:'Open and inspect; Overhaul; Calibration / diagnostics',actionsDisposition:'Yes — completed as documented',notes:'FICTIONAL TRAINING CASE: Valve and actuator overhauled. Worn trim, seals and packing renewed; reusable body surfaces cleaned, packing bore polished, and affected fasteners replaced. Actuator rebuilt; new digital positioner installed. Work and values are a reconstruction for demonstration, not a verified equipment record.',recommendationCategory:'Calibration / diagnostics',futureRecommendations:'Review future diagnostic trends and consider regulator/feedback hardware follow-up during the next service opportunity. Illustrative recommendation only.'});
  if(!j.parts?.length)j.parts=['Replacement trim assembly','Seat ring / seals','Packing set','Actuator soft goods','Replacement fasteners','Digital positioner'];
  j.status='Reassembly';j.percent=70;
 }
 if(step===3){
  replayFill(j,{cal_al_travel:'3/8 in',cal_al_benchSet:'23–35 psi',cal_al_signalOpen:'20 mA',cal_al_signalClosed:'4 mA',cal_al_supply:'50 psi',cal_al_failAction:'Close',cal_technician:'Demo Technician',test_date:'2026-10-03',test_technician:'Demo Technician',test_witness:'N/A',test_alDiagnostics:'Yes',test_controlRoomStroke:'Yes',test_packingPressure:'N/A',test_packingResult:'Pass',test_seatClass:'IV',test_seatPressure:'N/A',test_allowableLeakage:'N/A',test_actualLeakage:'N/A',test_seatResult:'Not performed',test_hydroPressure:'N/A',test_hydroDuration:'N/A',test_hydroResult:'Not performed',test_bodyTorque:'Not transcribed — reference approved procedure',test_packingTorque:'N/A',test_evidence:'FICTIONAL sample reconstructed from report: as-left calibration and control-room stroke documented; diagnostics recorded. Seat leakage and hydrostatic readings were not documented. Packing result is illustrative; no test pressure has been invented. Torque value not transcribed. Do not use sample measurements as specifications.',test_diagnosticFile:'Illustrative diagnostic summary (not an OEM file)',test_diagnosticStage:'As left',test_diagnosticTag:j.tag,test_diagnosticValveSerial:j.serial,test_diagnosticPositionerSerial:j.left_positionerSerial,test_diagnosticIdentityStatus:'Confirmed correct assembly',test_diagnosticIdentityNote:'Simulated check of matching fictional identifiers. Not an actual OEM diagnostic record.'});
  j.status='Testing';j.percent=90;
 }
 if(step===4){
  for(const [group,items] of Object.entries(FINAL_INSPECTION_ITEMS))for(const [key] of items){const result=REPLAY_FINAL[group]?.[key];if(!result)throw Error('Missing explicit fictional final inspection fixture: '+key);replayFill(j,{['final_'+finalGroupId(group)+'_'+key]:result})}
  replayFill(j,{final_value_fail:'Closed',final_value_regulator:'50 psi (illustrative recorded value)',final_value_strokeReason:'Illustrative commanded travel checks: 0%, 25%, 50%, 75%, 100%. No actual instrument readings supplied.',final_notes:'SIMULATION ONLY: Final inspection reconstructed from the video using explicit example Pass/N/A outcomes. Not a safety authorization, test certificate, or actual customer acceptance. Supporting evidence is illustrative; original photos and OEM diagnostics are not attached.',final_completedBy:'Demo Technician',final_completedDate:'2026-10-03'});
  j.status='Complete';j.percent=100;
 }
 j.reportReplay.step=step;j.review='Pending';j.history=j.history||[];j.history.unshift({at:new Date().toLocaleString(),text:'Replay — '+REPLAY_STEPS[step].title+' (sample data)'});
}
function replayPdfBlob(j){
 const safe=s=>String(s).replace(/[^\x20-\x7e]/g,' ').replace(/[\\()]/g,'\\$&');
 const lines=['REPAIR REPORT PRO | TRAINING DIAGNOSTIC SUMMARY','ILLUSTRATIVE ONLY - not a ValveLink or OEM report','Work order: '+j.id,'Tag: '+j.tag,'Instrument: '+(j.left_positionerSerial||'Not entered'),'Stage: As left','Example evidence: status monitor and step response study.','The original report video showed as-left diagnostic pages.','Actual diagnostic curves, status values and measurements','were NOT transcribed or reproduced.','Attach the authorized original diagnostic PDF for real work.','This file is not a test certificate or equipment specification.'];
 const stream='BT /F1 11 Tf 50 744 Td 16 TL '+lines.map((l,i)=>(i?'T* ':'')+'('+safe(l)+') Tj').join('\n')+' ET';
 const objects=['<< /Type /Catalog /Pages 2 0 R >>','<< /Type /Pages /Kids [3 0 R] /Count 1 >>','<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>','<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>','<< /Length '+stream.length+' >>\nstream\n'+stream+'\nendstream'];
 let out='%PDF-1.4\n',offsets=[0];objects.forEach((o,i)=>{offsets.push(out.length);out+=(i+1)+' 0 obj\n'+o+'\nendobj\n'});const xref=out.length;
 out+='xref\n0 '+offsets.length+'\n0000000000 65535 f \n'+offsets.slice(1).map(n=>String(n).padStart(10,'0')+' 00000 n \n').join('')+'trailer\n<< /Size '+offsets.length+' /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF\n';
 return new Blob([out],{type:'application/pdf'});
}
let replayBusy=false;
function startReportReplay(){
 if(replayBusy)return;
 if(!confirm('Start a NEW fictional report replay? All existing work orders and saved photos will remain unchanged.'))return;
 if(!persistVisibleFields())return;
 let id='REPLAY-'+Date.now().toString(36).toUpperCase();while(state.jobs.some(x=>x.id===id))id+='X';
 serialCardDraft=null;priorReportDraft=null;currentServiceDraft=null;flushView();
 const j=reportReplayFixture(id);state.jobs.unshift(j);state.selected=id;state.tab='intake';startView();save();render();window.scrollTo({top:0,behavior:'instant'});notify('Report replay created — start with advisor intake');
}
async function advanceReportReplay(expected){
 const j=job();if(replayBusy||!isReportReplay(j)||expected!==replayStep(j)+1||expected>4)return;
 if(!persistVisibleFields())return;
 if(!confirm('Record the next fictional training stage: '+REPLAY_STEPS[expected].title+'? Existing manually entered values are preserved.'))return;
 replayBusy=true;
 try{
  // Write the demo diagnostic PDF through the normal local attachment storage, not a fake filename.
  // A failed storage write does not prevent the walkthrough; it remains visibly unavailable.
  const before=structuredClone(j),draft=structuredClone(before);replayApply(draft,expected);
  if(expected===3&&!diagnosticFiles(draft).some(f=>f.replayExample===true)){
   const blob=replayPdfBlob(draft),id='D'+Date.now().toString(36)+Math.random().toString(36).slice(2,10);
   try{await storePhotoBlob(id,blob);draft.diagnosticFiles=[...diagnosticFiles(draft),{id,name:'Training_Diagnostic_Summary.pdf',stage:'As left',bytes:blob.size,at:new Date().toISOString(),replayExample:true}]}catch(e){draft.test_diagnosticFile='Illustrative diagnostic summary — local PDF storage unavailable';draft.test_evidence+=' Sample PDF could not be saved on this device.'}
  }
  if(!state.jobs.includes(j))return;
  // Preserve any edits made while the local PDF was saving.
  for(const [k,v] of Object.entries(draft))if(JSON.stringify(v)!==JSON.stringify(before[k])&&JSON.stringify(j[k])===JSON.stringify(before[k]))j[k]=v;
  // The synchronous stage fields are otherwise blank-only, including report-specific checks.
  save();if(job()===j){flushView();state.tab=REPLAY_STEPS[expected].tab;startView();save();render();window.scrollTo({top:0,behavior:'instant'});notify('Recorded: '+REPLAY_STEPS[expected].title)}
 }catch(e){alert('Could not record replay stage: '+e.message)}finally{replayBusy=false}
}
function replayLaunchButton(){return '<button class="btn" onclick="startReportReplay()">Start completed-report replay</button>'}
function replayGuide(j){
 if(!isReportReplay(j))return '';
 const step=replayStep(j),approved=j.review==='Approved'&&!missing(j).length;
 const next=step<4?'<button class="btn" onclick="advanceReportReplay('+(step+1)+')">'+esc(REPLAY_STEPS[step+1].button)+'</button>':approved?'<button class="btn" onclick="change(\'report\')">Open completed customer report</button>':'<button class="btn" onclick="change(\'review\')">Review and approve report →</button>';
 return '<div class="demoGuide noprint"><b>Completed-report replay · '+esc(j.id)+'</b><p>Fictional identities and training data; based on the overhaul case shown in the completed-report video. No live customer records or actual equipment authorization.</p><div class="steps">'+REPLAY_STEPS.map((s,i)=>'<span style="'+(i<step||approved?'background:#e5f6ea;color:#17623c;':i===step?'background:#dbeafe;color:#164a81;':'')+'">'+(i<step||approved?'✓ ':i===step?'● ':'')+esc(s.title)+'</span>').join('')+'</div><p class="sub">'+esc(j.status)+' · '+docProgress(j).percent+'% documentation. Use the stage button to enter the next sample, or open the workspace and edit the fields manually.</p><div class="toolbar">'+next+'<button class="btn secondary" onclick="change(\'technician\')">Technician workspace</button><button class="btn secondary" onclick="change(\'report\')">Preview report</button><button class="btn ghost" onclick="startReportReplay()">Replay from start (new work order)</button></div></div>'
}
function replayEvidenceReport(j){
 if(!isReportReplay(j)||replayStep(j)<1)return '';
 const shots=REPLAY_SHOTS.filter(s=>s.step<=replayStep(j));
 return '<section class="section"><h3>Reference photo shot list — training case</h3><p class="note">These are descriptions of photo categories in the reference video, not actual attached photographs. Attach authorized originals in the technician workspace to populate photographic evidence.</p>'+shots.map(s=>'<p><b>'+esc(s.stage)+':</b> '+esc(s.items.join(' · '))+'</p>').join('')+'</section>'
}
function replayRecordAcceptance(j){
 if(!isReportReplay(j))return;
 // Only the explicit approval click records acceptance; names remain fictional, never authenticated.
 replayFill(j,{final_acceptedBy:'Demo Advisor (simulated approval)',final_acceptedDate:new Date().toISOString().slice(0,10)});
 j.reportReplay.approvalRecordedAt=new Date().toISOString();
}
