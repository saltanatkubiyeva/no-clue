const progressTransfer=(()=>{
 const file=$('progress-file'),dialog=$('import-dialog');
 let pending;
 function download(){
  refreshOtherSubjects();
  const blob=new Blob([JSON.stringify({format:'no-clue-progress',version:1,created:new Date().toISOString(),data:db})],{type:'application/json'});
  const a=document.createElement('a');
  a.href=URL.createObjectURL(blob);a.download='no-clue-progress.json';
  document.body.append(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href),60000);
 }
 function requireValid(ok){if(!ok)throw Error('Invalid progress')}
 const object=v=>v&&typeof v==='object'&&!Array.isArray(v);
 const statuses=['Correct','Incorrect','Revealed','Assisted'];
 const picks=a=>Array.isArray(a)&&a.every(x=>x===null||Number.isInteger(x)&&x>=-1);
 function validate(raw){
  const bundle=JSON.parse(raw,(k,v)=>{
   requireValid(!Object.hasOwn(Object.prototype,k)&&k!=='prototype'&&!/[<>"`]/.test(k));
   if(typeof v==='string')requireValid(!/[<>"`]/.test(v));
   return v;
  });
  const data=bundle.data;
  requireValid(bundle.format==='no-clue-progress'&&bundle.version===1&&data.version===2&&object(data.subjects));
  requireValid(Object.hasOwn(data.subjects,data.active)&&subjects.some(x=>x.id===data.active&&x.questions.length));
  let attempts=0,stars=0;
  for(const [id,p] of Object.entries(data.subjects)){
   const subject=subjects.find(x=>x.id===id);
   requireValid(subject&&object(p.records)&&object(p.sessions)&&Array.isArray(p.results)&&typeof p.active==='string'&&!Object.hasOwn(Object.prototype,p.active));
   const questions=new Map(subject.questions.map(q=>[q.id,q]));
   if(p.recall){
    const r=p.recall;
    requireValid(Number.isInteger(r.group)&&r.group>=0&&r.group<9&&Number.isInteger(r.module)&&r.module>=0&&r.module<=27);
    for(const list of [r.queue,r.known,r.again])requireValid(Array.isArray(list)&&list.every(id=>questions.get(id)?.term));
   }
   const modes=['Study','Exam','Mistake Review','Not Mastered','Unanswered','Bookmarks','Retry','Selection','Core','Details','Tricky',...subject.questions.map(q=>q.t)];
   requireValid(!p.recentLines||Array.isArray(p.recentLines));
   for(const h of Object.values(p.records)){
    requireValid(Array.isArray(h.history)&&Number.isInteger(h.errors)&&(!h.last||statuses.includes(h.last)));
    for(const a of h.history)requireValid(statuses.includes(a.status)&&picks(a.answer)&&Number.isFinite(a.date));
    attempts+=h.history.length;if(h.star)stars++;
   }
   if(p.studyAnswers!==undefined){
    requireValid(id==='cyber'&&object(p.studyAnswers));
    for(const [k,r] of Object.entries(p.studyAnswers)){
     requireValid(questions.has(k)&&object(r)&&picks(r.pick)&&(!r.status||statuses.includes(r.status))&&(!r.line||typeof r.line==='string')&&(r.hinted===undefined||typeof r.hinted==='boolean'));
    }
   }
   for(const session of Object.values(p.sessions)){
    requireValid(modes.includes(session.mode)&&Number.isFinite(session.uid)&&object(session.answers)&&object(session.order));
    requireValid(Array.isArray(session.list)&&session.list.includes(session.current)&&session.list.every(k=>questions.has(k)));
    if(session.deadline!=null)requireValid(Number.isFinite(session.deadline));
    if(session.run)requireValid(Array.isArray(session.run.seen));
    for(const [k,r] of Object.entries(session.answers)){
     requireValid(questions.has(k)&&picks(r.pick)&&(!r.status||statuses.includes(r.status))&&(!r.line||typeof r.line==='string'));
    }
    for(const [k,order] of Object.entries(session.order)){
     const n=questions.get(k)?.o.length;
     requireValid(Array.isArray(order)&&order.length===n&&new Set(order).size===n&&order.every(j=>Number.isInteger(j)&&j>=0&&j<n));
    }
   }
   for(const r of p.results)requireValid(object(r.scores)&&Number.isFinite(r.date)&&typeof r.mode==='string');
  }
  return {data,attempts,stars};
 }
 file.onchange=async()=>{
  const selected=file.files[0];file.value='';
  if(!selected)return;
  pending=null;
  try{
   requireValid(selected.size<16*1024*1024);
   const {data,attempts,stars}=validate(await selected.text());
   pending=data;
   $('import-stats').textContent='Attempts: '+attempts+' · Bookmarks: '+stars;
   dialog.showModal();
  }catch{showNotice('Invalid progress file','Invalid or incompatible progress file. Nothing changed.')}
 };
 dialog.onclose=()=>{pending=null};
 function apply(){
  if(!pending)return;
  const p=pending.subjects[pending.active],session=p.sessions[p.active];
  try{persistAll(pending)}
  catch{showNotice('Could not save progress','Check available browser storage.');return}
  history.replaceState(session?{page:session.done?'results':'quiz',subject:pending.active,key:p.active,uid:session.uid,question:session.current}:{page:'hub',subject:pending.active},'');
  location.reload();
 }
 return {download,apply};
})();
