function sessionStatus(id){
 let r=state(id);
 return r.status||(r.pick.some(j=>j!=null&&j>=0)?'Answered':'Unanswered')
}
function chip(id,j){
 let status=sessionStatus(id),mark={Correct:'✓',Incorrect:'×',Revealed:'◉',Assisted:'◇',Answered:'●',Unanswered:'·'}[status];
 return `<button title="${status}" aria-label="Question ${j+1} · ${status}" class="chip ${status} ${current()===id?'current':''} ${j&&bank[s.list[j-1]].t!==bank[id].t?'cut':''}" onclick="jump('${id}')">${j+1}<br>${mark}${rec(id).star?'<em>★</em>':''}</button>`
}
function showGrid(byTopic=false){
 grid.innerHTML=`<div class="flex"><b>All questions</b>${button('×','grid.close()','round push')}</div>${filters('g')}`;
 if(byTopic)$('gtopic').value=topics().indexOf(bank[current()].t);
 filterList('g');grid.showModal()
}
function choices(q,r,locked){
 const sequence=order(q.id),multi=q.a.length>1,graded=!!r.status||s.done,seen=r.status==='Revealed';
 if(q.p)return q.p.map((prompt,k)=>{
  let value=r.pick[k],ok=value===q.a[k];
  return `<label class="answer match ${q.o.some(v=>v.length>40)?'wide-options':''} ${graded?ok||seen?'yes':'no':''}">${esc(prompt)}
  <select ${locked?'disabled':''} onchange="pick(+this.value,${k})"><option value="-1">Choose…</option>${sequence.map(j=>`<option value="${j}" ${j===value?'selected':''}>${esc(q.o[j])}</option>`).join('')}</select>
  ${graded?(ok?'✓':(seen?'':'× ')+'✓ '+esc(q.o[q.a[k]])):''}</label>`
 }).join('');
 return sequence.map((j,index)=>{
  let selected=r.pick.includes(j),right=q.a.includes(j);
  let cls=graded?(right?'yes':selected&&!seen?'no':''):selected?'chosen':'';
  let symbol=cls==='yes'?'✓':cls==='no'?'×':multi&&selected?'✓':String.fromCharCode(65+index);
  return `<button class="answer ${cls}" aria-pressed="${selected}" onclick="pick(${j})" ${locked?'disabled':''}><span class="mark ${multi?'multi':''}">${symbol}</span><span class="${/^(R[12]\(|access-list|ip |dot1x|aaa |crypto )/.test(q.o[j])?'mono':''}">${esc(q.o[j])}</span>${graded&&right&&!selected&&!seen?'<small class="push">Missed</small>':''}</button>`
 }).join('')
}
function exhibits(q){return `<div class="scroll">${q.im.map((src,j)=>`<img class="exhibit" onclick="this.classList.toggle('zoom')" src="${src}" alt="Source exhibit ${q.n}.${j+1}">`).join('')}</div>`}
function feedback(q,r){
 if(!r.status&&!s.done)return '';
 let label={Correct:"wait, you're actually cooking.",Incorrect:'well... moving on.',Revealed:'Answer revealed',Assisted:'Correct with help · Retry in a new session for mastery.'}[r.status]||'Skipped';
 let reason=esc(q.ru).replace(/\b[A-Z][A-Z0-9-]{1,}\b/g,'<strong>$&</strong>');
 return `<section class="note" aria-live="polite"><b>${label}</b><p lang="ru">${reason}</p>
 ${q.e?`<details><summary>Original explanation</summary><p>${esc(q.e)}</p></details>`:''}
 ${q.p?`<details><summary>Source solution</summary>${exhibits(q)}</details>`:''}</section>`
}
function quiz(){
 let id=current(),q=bank[id],r=state(id),j=position(),total=s.list.length,locked=r.status||s.done;
 let n=s.list.filter(i=>exam()?sessionStatus(i)==='Answered':!!state(i).status).length;
 let selected=r.pick.filter(x=>x!=null&&x>=0).length;
 return `<section class="quiz">
 <div class="study-line">
 <div class="crumbs">${button(subject.name,"go('hub')",'subject-link')}<span>/</span>${button(esc(q.t),exam()?'showGrid(true)':`libraryTopic(${topics().indexOf(q.t)})`,'topic-link')}${exam()?'<b>Exam</b>':''}</div>
 <div class="completion" title="${n} / ${total} ${exam()?'answered':'completed'}">${track(n,total)}${pct(n,total)}</div>
 </div>
 <nav class="strip" aria-label="Question numbers">${s.list.map(chip).join('')}</nav>
 <article class="reading">
 <nav class="flex counter" aria-label="Questions"><span class="number">${pad(j+1)}</span><small title="Source #${q.n}">/ ${total}</small>
 <button class="grid-open push" title="All questions" aria-label="All questions" onclick="showGrid()"><svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true">${Array.from({length:9},(_,i)=>`<rect x="${i%3*7}" y="${Math.floor(i/3)*7}" width="4" height="4"/>`).join('')}</svg></button>
 <button class="round" aria-label="Previous" onclick="moveByIndex(-1)" ${j?'':'disabled'}>←</button>
 <button class="round hot" aria-label="${j+1===total?'Finish':'Next'}" onclick="${j+1===total?'finish()':'moveByIndex(1)'}">${j+1===total?'✓':'→'}</button></nav>
 <div class="prompt">${esc(q.q)}</div>${q.pre.map(v=>`<pre>${esc(v)}</pre>`).join('')}${q.p?'':exhibits(q)}
 ${choices(q,r,locked)}
 ${q.a.length>1?`<div class="tools"><small>${selected} / ${q.a.length} selected</small>${!exam()&&!locked?button('Check Answer','check()','btn hot push',!ready(q,r)):''}</div>`:''}
 ${feedback(q,r)}
 <div class="flex actions">${s.done?'':button('↺ Reset Question','resetOne()','',!r.status&&!selected)}
 ${!exam()&&!locked?button('Show Answer ↗','check(true)',''):''}
 <button aria-label="Bookmark" class="round pink push" onclick="bookmark()">${rec(id).star?'★':'☆'}</button>
 ${button(s.done?'Results':exam()?'Finish Exam':'Finish Session','finish()','finish-link')}
 ${j+1<total?button('Next →','moveByIndex(1)','btn hot'):''}</div>
 <details class="session-info"><summary>Session details</summary>
 <small>${esc(s.mode)} · ${esc(q.u)} · Source #${q.n} · ${n} / ${total} ${exam()?'answered':'completed'}</small>
 ${exam()?'':summary(s.list,i=>state(i).status||'Unanswered')}
 <div class="tools">${button('Restart Session','restart()')}</div></details>
 </article></section>`
}
