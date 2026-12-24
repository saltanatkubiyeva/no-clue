function shuffle(list){
 let a=list.slice();
 for(let j=a.length-1;j>0;j--){let k=Math.floor(Math.random()*(j+1));[a[j],a[k]]=[a[k],a[j]]}
 return a;
}
const exam=()=>s?.mode==='Exam'&&!s.done;
const state=id=>s.answers[id]??={pick:[]};
const current=()=>s.current;
const position=()=>s.list.indexOf(current());
function start(mode='Study',list=ids,key='study',count=list.length,keep=false){
 if(!list.length)return;
 if(!keep||!progress.sessions[key]){
  list=(db.mixQ?shuffle(list):list.slice()).slice(0,count);
  progress.sessions[key]={mode,list,uid:Date.now(),answers:{},order:{},mix:db.mixA,current:list[0]};
 }
 if(mode==='Exam'&&isCyber()){
  progress.sessions[key].deadline=Date.now()+80*60000;
  progress.sessions[key].mix=true;
 }
 progress.active=key;s=progress.sessions[key];go(s.done?'results':'quiz');
}
function resume(key){progress.active=key;s=progress.sessions[key];go(s.done?'results':'quiz')}
function confirmAction(title,message,label,onConfirm){
 const dlg=document.getElementById('action-dialog');
 if(dlg.open)return;
 document.getElementById('action-title').textContent=title;
 document.getElementById('action-description').textContent=message;
 document.getElementById('action-confirm').textContent=label;
 dlg.returnValue='';
 dlg.onclose=()=>{
  if(dlg.returnValue==='confirm')onConfirm();
 };
 dlg.showModal();
}
function showNotice(title,message){
 const dlg=document.getElementById('notice-dialog');
 document.getElementById('notice-title').textContent=title;
 document.getElementById('notice-description').textContent=message;
 if(!dlg.open)dlg.showModal();
}
function restart(){
 if(isCyber()&&s.mode==='Exam')return launchCyberExam();
 const session=s,subjectId=subject.id,key=progress.active;
 confirmAction('Restart session?','Current selections will be cleared. Your study history stays saved.','Restart session',()=>{
  if(s!==session||subject.id!==subjectId||progress.active!==key)return;
  start(s.mode,key==='study'?ids:s.list,key);
 });
}
function jump(id){
 if(!s.list.includes(id))return;
 s.current=id;go('quiz')
}
function openQuestion(id){
 if(!s||progress.active!=='study'||s.done||!s.list.includes(id))start('Study',ids,'study',ids.length,!progress.sessions.study?.done);
 jump(id)
}
function moveByIndex(delta){jump(s.list[position()+delta])}
function order(id){
 let q=bank[id],a=q.o.map((_,j)=>j);
 if(s.order[id]?.length!==a.length){
  let result=(q.p||s.mix&&!q.fixed)?shuffle(a):a;
  if(q.p&&result.every((v,k)=>v===k))result.push(result.shift());
  s.order[id]=result;
 }
 return s.order[id]
}
function pick(j,k){
 if(exam()&&s.deadline&&Date.now()>=s.deadline)return examTick();
 let id=current(),q=bank[id],r=state(id);
 if(s.done||r.status||j===undefined)return;
 if(q.p){r.pick[k]=j;refreshMatchingSelection(q,r);return;}
 else if(q.a.length===1)r.pick=exam()&&r.pick.includes(j)?[]:[j];
 else r.pick=r.pick.includes(j)?r.pick.filter(v=>v!==j):[...r.pick,j];
 if(!exam()&&!q.p&&q.a.length===1)check();
 else render(true)
}
function ready(q,r){return q.p?q.p.every((_,j)=>r.pick[j]>=0&&r.pick[j]!=null):r.pick.length>0}
function grade(id,reveal=false){
 let q=bank[id],r=state(id);
 let ok=q.a.length===r.pick.length&&q.a.every((a,j)=>q.p?r.pick[j]===a:r.pick.includes(a));
 r.status=reveal?'Revealed':ok?(rec(id).revealedIn===s.uid?'Assisted':'Correct'):'Incorrect';
 r.line=reactions.assign(s,progress,id,r);
 record(id,r)
}
function check(reveal=false){
 let id=current(),r=state(id);
 if(exam()||s.done||r.status||!reveal&&!ready(bank[id],r))return;
 grade(id,reveal);render(true);

}
function resetOne(){if(!s.done){delete s.answers[current()];render(true)}}
function bookmark(){let h=rec(current());h.star=!h.star;render(true)}
function finish(){
 if(s.done)return go('results');
 let skipped=s.list.filter(id=>exam()?!state(id).pick.some(x=>x!=null&&x>=0):!state(id).status).length;
 const session=s,subjectId=subject.id;
 const label=exam()?'Finish exam':'Finish session';
 confirmAction(label+'?',skipped+' unanswered. Your results will be saved.',label,()=>{
  if(s!==session||subject.id!==subjectId||s.done)return;
  completeSession();
 });
}
function completeSession(){
 if(s.done)return go('results');
 if(exam())for(let id of s.list)if(state(id).pick.some(x=>x!=null&&x>=0))grade(id);
 s.done=Date.now();
 progress.results.push({date:s.done,mode:s.mode,uid:s.uid,scores:Object.fromEntries(s.list.map(id=>[id,state(id).status||'Unanswered']))});
 go('results')
}
function newExam(){
 let field=document.querySelector('#size');
 if(!field.validity.valid){showNotice('Invalid question count','Choose a whole number between 1 and '+ids.length+'.');return;}
 const count=Number(field.value),subjectId=subject.id,previous=progress.sessions.exam;
 const begin=()=>{if(subject.id===subjectId)start('Exam',ids,'exam',count)};
 if(previous&&!previous.done){
  confirmAction('Replace unfinished exam?','Your current exam selections will be cleared. Your study history stays saved.','Replace exam',()=>{
   if(subject.id===subjectId&&progress.sessions.exam===previous)begin();
  });
 }else begin();
}
function retry(kind){
 const lists={errors:mistakes,missing,unanswered,stars};
 start({errors:'Mistake Review',missing:'Not Mastered',unanswered:'Unanswered',stars:'Bookmarks'}[kind],lists[kind](),kind)
}
