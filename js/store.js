const storageKey='no-clue.study';
const defaults=()=>({version:2,dark:false,mixQ:false,mixA:false,subjects:{}});
let writable=true;
const subjectKey=id=>storageKey+'.subject.'+id;
function loadState(){
 try{
  let raw=localStorage.getItem(storageKey);
  if(!raw)return defaults();
  let value=JSON.parse(raw);
  // v1 stored one subject at the root. Keep IDs and all attempts.
  if(value.version===1)value={...defaults(),dark:!!value.dark,subjects:{networks:value.progress||{}}};
  if(value.version!==2||!value.subjects)throw Error('Unsupported version');
  for(const item of subjects){
   const saved=localStorage.getItem(subjectKey(item.id));
   if(saved!==null)value.subjects[item.id]=JSON.parse(saved);
  }
  return {...defaults(),...value};
 }catch{writable=false;document.querySelector('#warning').hidden=false;return defaults()}
}
const db=loadState();
// Split legacy saves and replace imports without losing other subjects on failure.
function persistAll(data){
 const changes=subjects.map(({id})=>[subjectKey(id),JSON.stringify(data.subjects[id])]);
 changes.push([storageKey,JSON.stringify({...data,subjects:{}})]);
 const undo=[];
 try{
  for(const [key,value] of changes){
   const old=localStorage.getItem(key);
   if(value===undefined)localStorage.removeItem(key);
   else localStorage.setItem(key,value);
   undo.push([key,old]);
  }
 }catch(error){
  for(const [key,old] of undo.reverse()){
   if(old===null)localStorage.removeItem(key);
   else localStorage.setItem(key,old);
  }
  throw error;
 }
}
if(writable&&Object.keys(db.subjects).length){
 try{
  const raw=JSON.parse(localStorage.getItem(storageKey));
  if(raw.version===1||Object.keys(raw.subjects).length)persistAll(db);
 }catch{writable=false;document.querySelector('#warning').hidden=false}
}
// Other subjects can change in another tab. Never overwrite their newer snapshots.
function refreshOtherSubjects(){
 if(!writable||!subject)return;
 const latest=loadState();
 if(!writable)return;
 for(const item of subjects){
  if(item.id===subject.id)continue;
  if(latest.subjects[item.id])db.subjects[item.id]=latest.subjects[item.id];
  else delete db.subjects[item.id];
 }
}
function save(){
 if(!writable)return;
 try{
  localStorage.setItem(subjectKey(subject.id),JSON.stringify(progress));
  localStorage.setItem(storageKey,JSON.stringify({...db,subjects:{}}));
  document.querySelector('#warning').hidden=true;
 }
 catch{document.querySelector('#warning').hidden=false}
}
let subject,bank,ids,records,progress,s;
// Regrade the corrected certificate/signature pairs once, preserving selections.
function migrateTrustPairs(){
 const id='ns-127',q=bank[id],h=records[id];
 if(!q||progress.trustPairsFixed)return;
 progress.trustPairsFixed=true;
 if(!h?.history?.length)return;
 const revealed=new Set(),attempts=new Map();
 for(const a of h.history){
  if(a.status==='Revealed')revealed.add(a.session);
  else if(Array.isArray(a.answer)){
   const ok=q.a.every((v,i)=>a.answer[i]===v);
   a.status=ok?(revealed.has(a.session)?'Assisted':'Correct'):'Incorrect';
  }
  attempts.set(a.session,a);
 }
 const graded=h.history.filter(a=>['Incorrect','Correct'].includes(a.status));
 h.first=graded[0];h.independent=graded.at(-1);
 h.errors=graded.filter(a=>a.status==='Incorrect').length;
 h.last=h.history.at(-1).status;h.mastered=h.last==='Correct';
 for(const session of Object.values(progress.sessions)){
  const r=session.answers?.[id],a=attempts.get(session.uid);
  if(r?.status&&a&&r.status!==a.status){r.status=a.status;delete r.line}
 }
 for(const result of progress.results){
  const a=attempts.get(result.uid);
  if(a&&result.scores?.[id]&&result.scores[id]!=='Unanswered')result.scores[id]=a.status;
 }
}
// Four live views, one set of selections. Finished sessions keep their own snapshot.
const sharedKeys=['study','level-Core','level-Details','level-Tricky'];
function sharedStudy(key=progress.active){
 return subject.id==='cyber'&&sharedKeys.includes(key);
}
function studyCount(list){
 return list.filter(id=>progress.studyAnswers[id]?.status).length;
}
function migrateStudy(){
 if(subject.id!=='cyber'||progress.studyAnswers)return;
 const answers=progress.studyAnswers={};
 for(const id of ids){
  const level=bank[id].level;
  const sessions=[progress.sessions.study,progress.sessions['level-'+level]].filter(Boolean);
  const history=records[id]?.history||[];
  const attempts=history.filter(a=>a.mode==='Study'||a.mode===level);
  const latest=attempts.at(-1);
  const candidates=sessions.filter(v=>v.answers[id]?.status);
  // A historical attempt in a replaced session may be the only remaining copy.
  // A blank in its original session, however, may be an intentional reset.
  if(latest&&!sessions.some(v=>v.uid===latest.session)){
   answers[id]={pick:[...latest.answer],status:latest.status};
  }else if(candidates.length){
   const rank=v=>attempts.findLastIndex(a=>a.session===v.uid);
   const source=candidates.sort((a,b)=>rank(b)-rank(a)||b.uid-a.uid)[0];
   answers[id]={...source.answers[id]};
  }else{
   const partial=sessions.find(v=>v.answers[id]?.pick.length);
   if(partial)answers[id]={...partial.answers[id]};
  }
  if(answers[id]?.status==='Revealed'||sessions.some(v=>records[id]?.revealedIn===v.uid)){
   (answers[id]??={pick:[]}).hinted=true;
  }
 }
 for(const key of sharedKeys){
  const v=progress.sessions[key];
  if(v&&!v.done)v.answers={};
 }
}
function useSubject(id){
 refreshOtherSubjects();
 subject=subjects.find(a=>a.id===id&&a.questions.length)||subjects[0];
 db.active=subject.id;
 bank=Object.fromEntries(subject.questions.map(q=>[q.id,q]));
 ids=Object.keys(bank);
 progress=db.subjects[subject.id]??={};
 records=progress.records??={};
 progress.results??=[];
 progress.sessions??={};
 migrateTrustPairs();
 migrateStudy();
 progress.active??='study';
 // Reconcile new and retired questions without dropping their history.
 for(const [key,r] of Object.entries(progress.sessions)){
  r.list=r.list.filter(i=>bank[i]);
  const moduleView=subject.id==='cyber'&&key.startsWith('module-');
  if(!r.done&&(key==='study'||sharedStudy(key)||moduleView)){
   const relevant=i=>moduleView?bank[i].t===r.mode:key==='study'||key==='level-'+bank[i].level;
   r.list=r.list.filter(relevant);
   const listed=new Set(r.list),target=ids.filter(relevant);
   if(target.length!==listed.size){
    // Keep the current ID and any shuffled order. Insert additions near their module.
    const rank=new Map(target.map((id,n)=>[id,n]));
    const ordered=r.list.every((id,n)=>!n||rank.get(r.list[n-1])<rank.get(id));
    if(ordered)r.list=target;
    else for(const id of target){
     if(listed.has(id))continue;
     const at=r.list.findLastIndex(old=>bank[old].module===bank[id].module);
     r.list.splice(at<0?r.list.length:at+1,0,id);
    }
   }
  }
  if(!r.list.length){delete progress.sessions[key];continue}
  if(!r.list.includes(r.current))r.current=r.list[0];
 }
 s=progress.sessions[progress.active];
}
useSubject(db.active);
const rec=id=>records[id]??={history:[],errors:0,mastered:false};
const last=id=>rec(id).last||'Unanswered';
function unresolved(id){
 const h=rec(id);
 if(!h.errors||h.mastered)return false;
 const latest=h.independent||h.history?.slice().reverse().find(a=>['Correct','Incorrect'].includes(a.status));
 return latest?.status!=='Correct';
}
const mistakes=()=>ids.filter(unresolved);
const needsReview=status=>['Incorrect','Revealed','Assisted'].includes(status);
const missing=()=>ids.filter(i=>needsReview(last(i)));
const unanswered=()=>ids.filter(i=>last(i)==='Unanswered');
const stars=()=>ids.filter(i=>rec(i).star);
function record(id,r){
 let h=rec(id);
 let attempt={date:Date.now(),session:s.uid,status:r.status,answer:[...r.pick],mode:s.mode};
 h.history.push(attempt);
 h.last=r.status;
 if(r.status==='Incorrect'){h.errors++;delete h.archiveHidden}
 if(['Incorrect','Correct'].includes(r.status)){h.first??=attempt;h.independent=attempt}
 h.mastered=r.status==='Correct';
 if(r.status==='Revealed')h.revealedIn=s.uid;
}
function theme(){db.dark=!db.dark;render(true)}
function resetAll(stayOnSubject=false){
 const dlg=document.getElementById('reset-dialog'),id=subject.id;
 if(dlg.open)return;
 dlg.returnValue='';

 dlg.onclose=()=>{
  if(dlg.returnValue!=='reset'||subject.id!==id)return;
  if(menu.open)menu.close();
  delete db.subjects[id];useSubject(id);go(stayOnSubject?'hub':'home');
 };
 dlg.showModal();
}
