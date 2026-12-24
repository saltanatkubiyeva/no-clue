const isCyber=()=>subject.id==='cyber';
const csLevels=['Core','Details','Tricky'];
function csTracks(){
 return '<div class="tools tracks">'+csLevels.map(level=>{
  const list=ids.filter(id=>bank[id].level===level);
  const done=studyCount(list);
  return button(level+' <small>'+done+' / '+list.length+'</small>',"studyLevel('"+level+"')");
 }).join('')+'</div>';
}
function studyLevel(level){
 const key='level-'+level,old=progress.sessions[key];
 if(old&&!old.done)return resume(key);
 start(level,ids.filter(id=>bank[id].level===level),key);
}
function csExamSetup(){
 const prev=progress.sessions.exam;
 return `<h2>Exam Mode</h2><div class="bar label">Cyber Security Fundamentals</div>
 <h3>40 questions · 80 minutes</h3>
 <p>All 27 modules. One answer per question. Answers are shuffled and graded at the end.</p>
 <p>The timer keeps running if you leave. Unanswered questions count toward the total.</p>
 <div class="tools">${button('Start exam','launchCyberExam()','btn hot')+nav('Back','hub')}</div>
 ${prev?row(prev.done?'Exam results':'Continue exam',"resume('exam')"):''}`;
}
function buildExam(){
 const usage=new Map(),seen=new Set(),list=[];
 for(const result of progress.results)if(result.mode==='Exam'){
  for(const id of Object.keys(result.scores))usage.set(id,(usage.get(id)||0)+1);
 }
 const prev=new Set(progress.sessions.exam?.list);
 const pool=shuffle(ids.filter(id=>!bank[id].courseOnly));
 const rank=id=>(prev.has(id)?100000:0)+(usage.get(id)||0);
 pool.sort((a,b)=>rank(a)-rank(b));
 const modules=shuffle(topics());
 for(const name of modules.concat(modules.slice(0,13))){
  const id=pool.find(i=>bank[i].t===name&&!seen.has(bank[i].family));
  list.push(id);seen.add(bank[id].family);
 }
 return shuffle(list);
}
function launchCyberExam(){
 const begin=()=>{
  if(!isCyber())return;
  start('Exam',buildExam(),'exam');
 };
 const old=progress.sessions.exam;
 if(old&&!old.done)return confirmAction('Replace unfinished exam?','Your unfinished mock exam will be replaced.','Start new exam',begin);
 begin();
}
function examTick(){
 if(!isCyber()||!exam()||!s.deadline)return;
 const left=Math.ceil((s.deadline-Date.now())/1000);
 if(left<=0){
  if(page==='quiz'){
   document.querySelectorAll('dialog[open]').forEach(d=>d.close());
   completeSession();
  }
  return;
 }
 const node=$('exam-clock');
 if(node){node.textContent=Math.floor(left/60)+':'+String(left%60).padStart(2,'0');node.classList.toggle('pink',left<300)}
}
setInterval(examTick,500);
document.addEventListener('visibilitychange',examTick);

const recallGroups=['All cards','Acronyms','Laws & Standards','Organizations & Intelligence','Commands & Tools','Protocols & Ports','Numbers & Fields','Cryptography',"Don't confuse"];
function recallState(){
 return progress.recall??={group:0,module:0,known:[],queue:[],again:[]};
}
function recallPool(r){
 return ids.filter(id=>{
  const q=bank[id];
  return q.term&&(!r.module||r.module===q.module)&&(!r.group||(r.group===1?q.full:q.category===recallGroups[r.group]));
 });
}
function changeDeck(field,value){
 const r=recallState();r[field]=Number(value);r.queue=[];render(true);
}
function recall(){
 if(!isCyber())return hub();
 const r=recallState(),pool=recallPool(r),known=new Set(r.known);
 const todo=pool.filter(id=>!known.has(id));
 r.queue=r.queue.filter(id=>todo.includes(id));
 if(!r.queue.length)r.queue=shuffle(todo);
 const q=bank[r.queue[0]];
 const select=(field,names)=>`<select aria-label="Card ${field}" onchange="changeDeck('${field}',this.value)">${names.map((name,i)=>`<option value="${i}" ${r[field]===i?'selected':''}>${esc(name)}</option>`).join('')}</select>`;
 return `<h2>Quick Recall</h2>
 <div class="tools deck-filters">${select('group',recallGroups)}${select('module',['All modules',...topics()])}</div>
 <div class="bar label">${pool.length-todo.length} / ${pool.length} known <small>${r.again.filter(id=>pool.includes(id)).length} again</small></div>
 ${track(pool.length-todo.length,pool.length||1)}
 ${q?`<section class="recall-card">
 <small>${esc(q.t)}</small><h2>${esc(q.term)}</h2>
 <button class="btn hot" id="flip" onclick="this.hidden=true;$('meaning').hidden=false">Show meaning ↓</button>
 <div id="meaning" hidden>${q.full?`<h3>${esc(q.full)}</h3>`:''}<p lang="ru">${esc(q.meaning)}</p>
 <div class="tools">${button('Again','rateCard(false)')+button('Got it','rateCard(true)','btn hot')}</div></div></section>`:
 `<h3>${pool.length?'Deck complete.':'No cards in this selection.'}</h3>${pool.length?button('Review this deck','repeatDeck()'):''}`}
 <div class="tools">${nav('All modes','hub')}</div>`;
}
function rateCard(ok){
 const r=recallState(),id=r.queue.shift();
 if(!id)return;
 r.again=r.again.filter(i=>i!==id);
 if(ok)r.known.push(id);
 else{r.again.push(id);r.queue.splice(5,0,id)}
 render(true);
}
function repeatDeck(){
 const r=recallState(),pool=recallPool(r);
 r.known=r.known.filter(id=>!pool.includes(id));render(true);
}
function csFeedback(q,format,intro,items){
 const text=[q.q,...q.o,q.ru].join(' ');
 const terms=text.match(/[A-Za-z0-9]+(?:[+/-][A-Za-z0-9]+)*/g)||[];
 const expansion=k=>k==='AV'&&q.module===25?'Attack Vector':csGlossary[k];
 const extras=[...new Set(terms)].filter(k=>Object.hasOwn(csGlossary,k)&&!q.ru.includes(expansion(k))&&!(k==='MAC'&&q.module===13));
 const shared=q.term?.startsWith('ISO/IEC')?' ('+q.full+')':'';
 const lines=items.map(v=>'<li>'+format(shared?v.replace(shared,''):v)+'</li>').join('');
 return '<p lang="ru">'+format(intro)+'</p>'+
 (lines?'<details class="cs-extra"><summary>Compare options</summary><ul lang="ru" class="comparisons">'+lines+'</ul></details>':'')+
 (extras.length?'<details class="cs-extra"><summary>Abbreviations</summary>'+extras.map(k=>'<p><b>'+esc(k)+'</b> — '+esc(expansion(k))+'</p>').join('')+'</details>':'');
}
