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
 progress.active=key;s=progress.sessions[key];go(s.done?'results':'quiz');
}
function resume(key){progress.active=key;s=progress.sessions[key];go(s.done?'results':'quiz')}
function restart(){
 if(!confirm('Restart this session? Current selections will be cleared. Your study history stays saved.'))return;
 start(s.mode,progress.active==='study'?ids:s.list,progress.active)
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
 let id=current(),q=bank[id],r=state(id);
 if(s.done||r.status||j===undefined)return;
 if(q.p)r.pick[k]=j;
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
 record(id,r)
}
function check(reveal=false){
 let id=current(),r=state(id);
 if(exam()||s.done||r.status||!reveal&&!ready(bank[id],r))return;
 grade(id,reveal);render(true);
 let note=app.querySelector('.note');
 if(note&&note.getBoundingClientRect().top>innerHeight-90)note.scrollIntoView({block:'nearest'})
}
function resetOne(){if(!s.done){delete s.answers[current()];render(true)}}
function bookmark(){let h=rec(current());h.star=!h.star;render(true)}
function finish(){
 if(s.done)return go('results');
 let skipped=s.list.filter(id=>exam()?!state(id).pick.some(x=>x!=null&&x>=0):!state(id).status).length;
 if(!confirm('Finish '+s.mode+'? '+skipped+' unanswered. Your results will be saved.'))return;
 if(exam())for(let id of s.list)if(state(id).pick.some(x=>x!=null&&x>=0))grade(id);
 s.done=Date.now();
 progress.results.push({date:s.done,mode:s.mode,uid:s.uid,scores:Object.fromEntries(s.list.map(id=>[id,state(id).status||'Unanswered']))});
 go('results')
}
function newExam(){
 let field=document.querySelector('#size');
 if(!field.reportValidity())return;
 if(progress.sessions.exam&&!progress.sessions.exam.done&&!confirm('Replace the unfinished exam?'))return;
 start('Exam',ids,'exam',Number(field.value))
}
function retry(kind){
 const lists={errors:mistakes,missing,stars};
 start({errors:'Mistake Review',missing:'Not Mastered',stars:'Bookmarks'}[kind],lists[kind](),kind)
}
