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
function refreshMatchingSelection(q,r){
 const n=r.pick.filter(x=>x!=null&&x>=0).length;
 const counter=app.querySelector('.reading .tools small');
 if(counter)counter.textContent=n+' / '+q.a.length+' selected';
 const submit=app.querySelector('button[onclick="check()"]');
 if(submit)submit.disabled=!ready(q,r);
 const reset=app.querySelector('button[onclick="resetOne()"]');
 if(reset)reset.disabled=!n;
 const selected=app.querySelector('.strip .current');
 if(selected){
  const tmp=document.createElement('template');tmp.innerHTML=chip(current(),position());
  const fresh=tmp.content.firstElementChild;fresh.setAttribute('aria-current','step');
  selected.replaceWith(fresh);
 }
 if(exam()){
  const completed=s.list.filter(i=>sessionStatus(i)==='Answered').length,total=s.list.length;
  const bar=app.querySelector('.completion');
  if(bar){bar.innerHTML=track(completed,total)+pct(completed,total);bar.title=completed+' / '+total+' answered';}
  const info=app.querySelector('.session-info small');
  if(info)info.textContent=info.textContent.replace(/\d+ \/ \d+ answered$/,completed+' / '+total+' answered');
 }
 save();
}
function exhibits(q){return `<div class="scroll">${q.im.map((src,j)=>`<img class="exhibit" onclick="this.classList.toggle('zoom')" src="${src}" alt="Source exhibit ${q.n}.${j+1}">`).join('')}</div>`}
function feedback(q,r){
 if(!r.status&&!s.done)return '';
 const label=reactions.savedLine(s,progress,q.id,r)??(r.status||'Skipped');
 const [intro,...items]=q.ru.split('\n- ');
 const format=text=>esc(text).replace(/\*\*([^*]+)\*\*|\b([A-Z][A-Z0-9-]{1,})\b/g,(_,name,abbr)=>`<strong>${name||abbr}</strong>`);
 const reason=q.module?csFeedback(q,format,intro,items):`<p lang="ru">${format(intro)}</p>`+(items.length?`<ul lang="ru" class="comparisons">${items.map(text=>`<li>${format(text)}</li>`).join('')}</ul>`:'');
 return `<section class="note" aria-live="polite">${label?`<div class="quip"><canvas data-face="${r.face||mascot.mood(r)}"></canvas><b>${esc(label)}</b></div>`:''}${reason}
 ${q.p&&q.im.length?`<details><summary>Source solution</summary>${exhibits(q)}</details>`:''}</section>`
}
function stepButtons(j,total){
 const end=j+1===total;
 const icon=path=>`<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="${path}"/></svg>`;
 return `<div class="step-pair">
 <button class="round" aria-label="Previous" onclick="moveByIndex(-1)" ${j?'':'disabled'}>${icon('M22 12H2m6-6-6 6 6 6')}</button>
 <button class="round hot" aria-label="${end?'Finish':'Next'}" onclick="${end?'finish()':'moveByIndex(1)'}">${icon(end?'M4 12l5 5L20 6':'M2 12h20m-6-6 6 6-6 6')}</button>
 </div>`
}
function quiz(){
 let id=current(),q=bank[id],r=state(id),j=position(),total=s.list.length,locked=r.status||s.done;
 reactions.watch(s,r);
 let n=s.list.filter(i=>exam()?sessionStatus(i)==='Answered':!!state(i).status).length;
 let selected=r.pick.filter(x=>x!=null&&x>=0).length;
 return `<section class="quiz">
 <div class="study-line">
 <div class="crumbs">${button(subject.name,"go('hub')",'subject-link')}<span>/</span>${button(esc(q.t),'showGrid(true)','topic-link')}${exam()?(s.deadline?'<b id="exam-clock" role="timer"></b>':'<b>Exam</b>'):''}</div>
 <div class="completion" title="${n} / ${total} ${exam()?'answered':'completed'}">${track(n,total)}${pct(n,total)}</div>
 </div>
 <nav class="sticky-index" aria-label="Questions">
 <div class="strip" role="group" aria-label="Question numbers">${s.list.map(chip).join('')}</div>
 <button class="grid-open" title="All questions" aria-label="All questions" onclick="showGrid()"><svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true">${Array.from({length:9},(_,i)=>`<rect x="${i%3*7}" y="${Math.floor(i/3)*7}" width="4" height="4"/>`).join('')}</svg></button>
 ${stepButtons(j,total)}</nav>
 <article class="reading">
 <div class="flex counter"><span class="number">${pad(j+1)}</span><small title="${q.module?q.level:'Source #'+q.n}">/ ${total}${q.module&&!exam()?' · '+q.level:''}</small></div>
 <div class="prompt">${esc(q.q)}</div>${q.pre.map(v=>`<pre>${esc(v)}</pre>`).join('')}${q.p?'':exhibits(q)}
 <button class="copy-question" aria-label="Copy question and options" title="Copy question and options" onclick="copyQuestion(this)">
 <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
 <g><rect x="3" y="7" width="13" height="15" rx="2"/><path d="M8 3.5A2 2 0 0 1 10 2h9a2 2 0 0 1 2 2v11a2 2 0 0 1-1.5 2"/></g><path class="copied-mark" d="m4 12 5 5L20 6"/></svg></button>
 ${choices(q,r,locked)}
 ${q.a.length>1?`<div class="tools${!exam()&&!locked?' check-dock':''}"><small>${selected} / ${q.a.length} selected</small>${!exam()&&!locked?button('Check Answer','check()','btn hot push',!ready(q,r)):''}</div>`:''}
 ${feedback(q,r)}
 <div class="flex actions">${s.done?'':button('↺ Reset Question','resetOne()','',!r.status&&!selected)}
 ${!exam()&&!locked?button('Show Answer <span class="diagonal" aria-hidden="true"></span>','check(true)',''):''}
 <button aria-label="Bookmark" class="round pink push" onclick="bookmark()">${rec(id).star?'★':'☆'}</button>
 </div>
 <div class="session-footer">
 ${button(s.done?'Results':exam()?'Finish Exam':'Finish Session','finish()','finish-link')}
 <details class="session-info"><summary>Session details</summary>
 <small>${esc(s.mode)} · ${esc(q.u)}${q.module?'':' · Source #'+q.n} · ${n} / ${total} ${exam()?'answered':'completed'}</small>
 ${exam()?'':summary(s.list,i=>state(i).status||'Unanswered')}
 <div class="tools">${button('Restart Session','restart()')}</div></details></div>
 </article></section>`
}
function questionText(q){
 const prompts=q.p?.map((v,i)=>(i+1)+'. '+v).join('\n');
 const options=order(q.id).map((j,i)=>String.fromCharCode(65+i)+'. '+q.o[j].replace(/\n/g,'\n   '));
 return [q.q,...q.pre,prompts,options.join('\n')].filter(Boolean).join('\n\n');
}
async function copyExhibit(img){
 await img.decode();
 const canvas=document.createElement('canvas');
 canvas.width=img.naturalWidth;canvas.height=img.naturalHeight;
 canvas.getContext('2d').drawImage(img,0,0);
 return canvas;
}
function writeQuestion(q,text){
 if(q.p||!q.im.length||!window.ClipboardItem||!navigator.clipboard?.write)
  return navigator.clipboard.writeText(text);
 const images=Promise.all([...document.querySelectorAll('.reading .exhibit')].map(copyExhibit));
 const before=[q.q,...q.pre].filter(Boolean).join('\n\n');
 const after=text.slice(before.length).trimStart();
 const paragraph=v=>'<p>'+esc(v).replace(/\n/g,'<br>')+'</p>';
 // Supply promises immediately so Safari retains the click's user activation.
 return navigator.clipboard.write([new ClipboardItem({
  'text/plain':new Blob([text],{type:'text/plain'}),
  'text/html':images.then(items=>new Blob([paragraph(before),
   ...items.map(c=>'<img src="'+c.toDataURL()+'" alt="Question diagram">'),
   paragraph(after)],{type:'text/html'})),
  'image/png':images.then(([c])=>new Promise((resolve,reject)=>
   c.toBlob(blob=>blob?resolve(blob):reject(new Error('PNG unavailable')),'image/png')))
 })]);
}
async function copyQuestion(btn){
 const q=bank[current()],text=questionText(q);
 try{await writeQuestion(q,text)}
 catch{
  const field=document.createElement('textarea');
  field.value=text;
  field.style.cssText='position:fixed;top:0;left:0;opacity:0;font-size:16px';
  document.body.append(field);
  let copied=false;
  try{field.select();field.setSelectionRange(0,text.length);copied=document.execCommand('copy')}
  catch{}finally{field.remove();btn.focus({preventScroll:true})}
  if(!copied){
   const dlg=document.getElementById('copy-dialog'),copy=document.getElementById('copy-text');
   copy.value=text;
   if(!dlg.open)dlg.showModal();
   copy.focus({preventScroll:true});copy.select();
   return;
  }
 }
 btn.classList.add('copied');
 btn.setAttribute('aria-label','Copied');
 clearTimeout(btn.copyTimer);
 btn.copyTimer=setTimeout(()=>{
  btn.classList.remove('copied');
  btn.setAttribute('aria-label',btn.title);
 },1500);
}
