const $=id=>document.getElementById(id),menu=$('menu'),grid=$('grid'),app=$('app');
const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const pad=n=>String(n).padStart(3,'0'),pct=(n,d)=>d?Math.round(n/d*100)+'%':'—';
const button=(label,action,cls='btn',off=false)=>`<button class="${cls}" onclick="${action}" ${off?'disabled':''}>${label}</button>`;
const nav=(label,page)=>button(label,`go('${page}')`);
const row=(label,action,extra='')=>button(`${label}<small>${extra}</small>`,action,'row');
const topics=()=>[...new Set(ids.map(i=>bank[i].t))];
const group=t=>ids.filter(id=>bank[id].t===t);
const track=(n,d)=>`<div class="track"><div style="width:${100*n/d}%"></div></div>`;
function continueSubject(id){
 useSubject(id);
 if(s)resume(progress.active);else go('hub');
}
function sessionRows(){
 const ordered=[subject,...subjects.filter(item=>item!==subject)];
 return ordered.map(item=>{
  const data=db.subjects[item.id],session=data?.sessions?.[data.active];
  if(!session)return '';
  const action=session.done?'View results':'Continue';
  const info=session.done?'Results':pad(session.list.indexOf(session.current)+1)+' / '+session.list.length;
  return row((session.done?'✓　':'→　')+action+' · '+esc(item.name),`continueSubject('${item.id}')`,info);
 }).join('');
}
function switchList(id){
 useSubject(id);go(page);
}
function subjectTabs(){
 return '<div class="tools subject-tabs">'+subjects.filter(item=>item.questions.length).map(item=>{
  const current=item===subject;
  const count=page==='archive'?item.questions.filter(q=>{
   const h=db.subjects[item.id]?.records?.[q.id];return h?.errors&&!h.archiveHidden;
  }).length:item.questions.length;
  return `<button class="btn ${current?'hot':''}" aria-pressed="${current}" onclick="switchList('${item.id}')">${esc(item.name)} <span>${count}</span></button>`;
 }).join('')+'</div>';
}
function home(){
 return `<div class="hero"><h1>academic<br>comeback<br><span>pending<i class="ellipsis">...</i></span></h1><button class="mascot-home" aria-label="Make the character jump" onclick="mascot.replay()"><span class="halo" aria-hidden="true"><svg viewBox="0 0 480 230" preserveAspectRatio="none"><rect class="spark" x="98" y="109" width="7" height="7" fill="var(--blue)" style="animation-delay:-0.0s;filter:drop-shadow(0 0 4px var(--blue))"/><rect class="spark" x="151" y="43" width="5" height="5" fill="var(--pink)" style="animation-delay:-0.7s;filter:drop-shadow(0 0 4px var(--pink))"/><rect class="spark" x="355" y="83" width="6" height="6" fill="var(--blue)" style="animation-delay:-1.4s;filter:drop-shadow(0 0 4px var(--blue))"/><rect class="spark" x="327" y="175" width="4" height="4" fill="var(--pink)" style="animation-delay:-2.0999999999999996s;filter:drop-shadow(0 0 4px var(--pink))"/><rect class="spark" x="119" y="166" width="4" height="4" fill="var(--blue)" style="animation-delay:-2.8s;filter:drop-shadow(0 0 4px var(--blue))"/><rect class="spark" x="277" y="30" width="4" height="4" fill="var(--pink)" style="animation-delay:-3.5s;filter:drop-shadow(0 0 4px var(--pink))"/></svg></span><canvas data-face="home"></canvas></button></div>
 <div class="bar label">Subjects</div>
 <div class="tiles">${subjects.map((a,j)=>`<button class="tile" ${a.questions.length?`onclick="useSubject('${a.id}');go('hub')"`:'disabled title="Not available yet"'}><span class="tile-meta">${a.questions.length?'':'<span class="coming-soon">Coming soon</span>'}<small>0${j+1}.</small></span><span class="count">${a.questions.length} questions</span><div>${a.title} ${a.questions.length?'<i><span class="diagonal" aria-hidden="true"></span></i>':''}</div></button>`).join('')}</div>
 ${sessionRows()}
 ${row('↺　Mistake Archive',"go('archive')") +row('▤　Question Library',"go('library')")}`
}
function summary(list=ids,status=last){
 let count=v=>list.filter(i=>status(i)===v).length;
 let c=count('Correct'),w=count('Incorrect'),u=count('Unanswered'),r=count('Revealed'),a=count('Assisted');
 let values={'Completed':(list.length-u)+' / '+list.length,Completion:pct(list.length-u,list.length),Correct:c,Incorrect:w,Revealed:r,Unanswered:u,Accuracy:pct(c,isCyber()&&s?.mode==='Exam'&&list===s.list?list.length:c+w),Mastery:pct(list.filter(i=>rec(i).mastered).length,list.length)};
 if(a)values.Assisted=a;
 return `<div class="stats">${Object.entries(values).map(([k,v])=>`<div><small>${k}</small><b>${v}</b></div>`).join('')}</div>`
}
function reviews(){
 return `<div class="tools">${button('Retry mistakes · '+mistakes().length,"retry('errors')",'btn',!mistakes().length)}
 ${button('Not Mastered · '+missing().length,"retry('missing')",'btn',!missing().length)}
 ${button('Unanswered · '+unanswered().length,"retry('unanswered')",'btn',!unanswered().length)}
 ${button('Bookmarks · '+stars().length,"retry('stars')",'btn',!stars().length)}
 ${nav(isCyber()?'By module':'By topic','topics')+nav('Exam Mode','setup')+nav('Home','home')}</div>`
}
function settings(){
 return `<div class="tools">${['Questions','Answers'].map((v,j)=>`<label><input type="checkbox" ${db[j?'mixA':'mixQ']?'checked':''} onchange="db.${j?'mixA':'mixQ'}=this.checked;save()"> Shuffle ${v}</label>`).join('')}</div><small>Applies to new sessions.</small>`
}
function hub(){
 const sessions=Object.entries(progress.sessions);
 const study=progress.sessions.study;
 const continuing=study&&!study.done;
 const positionText=r=>String(r.list.indexOf(r.current)+1).padStart(2,'0')+' / '+r.list.length;
 const pending=sessions.filter(([k,r])=>k!=='study'&&!r.done);
 const review=[['Mistakes','errors',mistakes()],['Not Mastered','missing',missing()],['Unanswered','unanswered',unanswered()],['Bookmarks','stars',stars()]];
 return `<section class="hub"><h2>${esc(subject.name)}</h2>
 ${track(ids.filter(i=>rec(i).last).length,ids.length)}${summary()}
 <div class="subject-reset"><button class="reset-progress" onclick="resetAll(true)" title="Reset all progress for this subject">Reset progress <span aria-hidden="true">&#8635;</span></button></div>
 <div class="bar label">Study modes</div>
 ${button(`${continuing?'Continue studying':'Start studying'}<small>${isCyber()?studyCount(ids)+' / '+ids.length:continuing?positionText(study):ids.length+' questions'}</small>`,continuing?"resume('study')":"start()",'row hot primary-study')}
 ${isCyber()?csTracks():''}
 ${row(isCyber()?'Practice by Module':'Practice by Topic',"go('topics')")}
 ${isCyber()?row('Quick Recall',"go('recall')", (progress.recall?.known?.length||0)+' / '+ids.filter(i=>bank[i].term).length):''}
 ${row('Exam Mode',"go('setup')")}
 <div class="bar label">Review</div>
 ${review.map(([label,key,list])=>button(`${label}<small>${list.length}</small>`,`retry('${key}')`,'row',!list.length)).join('')}
 <div class="hub-options">
 <details><summary>Study settings</summary>${settings()}</details>
 ${pending.length?`<details><summary>Other sessions · ${pending.length}</summary>${pending.map(([k,r])=>row('Continue · '+esc(r.mode),`resume('${k}')`,positionText(r))).join('')}</details>`:''}
 ${progress.results.length?`<details><summary>Session history</summary>${progress.results.slice().reverse().map(r=>{
  const a=Object.values(r.scores),label=new Date(r.date).toLocaleString('en-GB')+' · '+esc(r.mode)+' · '+pct(a.filter(x=>x==='Correct').length,a.length);
  const session=sessions.find(([,v])=>v.uid===r.uid&&v.done);
  if(session)return row(label,`resume('${session[0]}')`,'Results');
  return `<details><summary>${label}</summary>${Object.entries(r.scores).map(([id,x])=>esc(id)+' — '+esc(x)).join('<br>')}</details>`
 }).join('')}</details>`:''}
 </div></section>`
}
function topicPage(){
 return `<h2>Practice by ${isCyber()?'Module':'Topic'}</h2>${topics().map((t,j)=>{
 let a=group(t),n=a.filter(i=>rec(i).last).length;
 return row(esc(t),`practiceTopic(${j})`,n+' / '+a.length+' completed · '+a.filter(i=>rec(i).mastered).length+' mastered')+track(n,a.length)
 }).join('')}${nav('All modes','hub')}`
}
function setup(){
 if(isCyber())return csExamSetup();
 return `<h2>Exam Mode</h2><p>Answers are graded at the end.</p>
 <label>Questions <input id="size" required type="number" min="1" max="${ids.length}" value="${ids.length}"> / ${ids.length}</label>
 ${settings()}<div class="tools">${button('Start exam <span class="diagonal" aria-hidden="true"></span>','newExam()','btn hot')+nav('Back','hub')}</div>
 ${progress.sessions.exam?row(progress.sessions.exam.done?'Exam results':'Continue exam',"resume('exam')"):''}`
}
let selectedTopic=-1;
function practiceTopic(j){
 const name=topics()[j],list=group(name);
 if(!list.length)return;
 const key='module-'+encodeURIComponent(name).replaceAll("'","%27");
 const sessions=progress.sessions;
 // Reuse a full-topic session started before direct topic navigation.
 const legacy=sessions.topic;
 if(!sessions[key]&&legacy&&!legacy.done&&legacy.mode===name&&legacy.list.length===list.length&&list.every(id=>legacy.list.includes(id))){
  sessions[key]=legacy;
  delete sessions.topic;
 }
 const saved=sessions[key];
 if(saved&&!saved.done){
  saved.list=saved.list.filter(id=>list.includes(id));
  saved.list.push(...list.filter(id=>!saved.list.includes(id)));
  if(!saved.list.includes(saved.current))saved.current=saved.list[0];
  return resume(key)
 }
 start(name,list,key)
}
function filters(prefix){
 let isGrid=prefix==='g';
 return `<div class="tools"><input type="search" aria-label="Search" placeholder="${isGrid?'Position':isCyber()?'Search or #number':'Search or #source number'}" id="${prefix}query" oninput="filterList('${prefix}')">
 <select aria-label="Topic" id="${prefix}topic" onchange="filterList('${prefix}')"><option value="-1">All topics</option>${topics().map((t,j)=>`<option value="${j}" ${!isGrid&&j===selectedTopic?'selected':''}>${esc(t)}</option>`).join('')}</select>
 <select aria-label="Status" id="${prefix}status" onchange="filterList('${prefix}')">${['All statuses',...(isGrid&&exam()?['Answered','Unanswered']:['Correct','Incorrect','Revealed','Unanswered','Assisted','Not Mastered'])].map(x=>`<option>${x}</option>`).join('')}</select>
 <label><input type="checkbox" id="${prefix}star" onchange="filterList('${prefix}')"> ★ Bookmarks</label>
 ${!isGrid&&page==='archive'?'<label><input type="checkbox" id="weak" onchange="filterList(\'l\')"> Not mastered only</label>':''}</div><div id="${prefix}items"></div>`
}
function filterList(p){
 let g=p==='g',l=g?s.list:ids,t=topics()[+$(p+'topic').value],v=$(p+'status').value,str=$(p+'query').value.trim().toLowerCase();
 let a=l.filter((id,j)=>{
  let h=rec(id),q=bank[id],st=g?sessionStatus(id):last(id);
  if(!g&&page==='archive'&&(!h.errors||h.archiveHidden||$('weak').checked&&h.mastered))return false;
  if(t&&q.t!==t||$(p+'star').checked&&!h.star)return false;
  if(v==='Not Mastered'?!needsReview(st):v!=='All statuses'&&st!==v)return false;
  if(!str)return true;
  if(str.startsWith('#'))return q.n===Number(str.slice(1));
  if(/^\d+$/.test(str))return j+1===+str||!g&&q.n===+str;
  return [q.q,q.t,q.u,...q.o,...q.pre,...q.p||[],q.full||''].join(' ').toLowerCase().includes(str)
 });
 let html=a.length?'':'<small>No matches</small>';
 if(g){
  for(let name of topics()){
   let items=a.filter(i=>bank[i].t===name);
   if(items.length)html+=`<h3>${esc(name)}</h3><div class="matrix">${items.map(i=>chip(i,l.indexOf(i))).join('')}</div>`
  }
 }else{
  const clear=page==='archive'&&ids.some(id=>rec(id).errors&&rec(id).mastered&&!rec(id).archiveHidden);
  if(a.length||clear)html+=`<div class="tools">${a.length?button('Practice · '+a.length,'practiceSelection()','btn hot'):''}
   ${clear?button('Clear mastered','clearMastered()','link push'):''}</div>`;
  window.practiceSelection=()=>t&&a.length===group(t).length?practiceTopic(topics().indexOf(t)):start(t||'Selection',a,'selection');
  html+=a.map(id=>{
   let q=bank[id],h=rec(id);
   return button(`<small>${pad(ids.indexOf(id)+1)} · ${isCyber()?q.level:'Source #'+q.n} · ${esc(q.t)} · ${last(id)} ${h.star?'★':''}${page==='archive'?` · ${h.errors} errors · ${h.mastered?'Mastered':'Not mastered'}`:''}</small>${esc(q.q)}`,`openQuestion('${id}')`,'item')+(page==='archive'?button('Retry <span class="diagonal" aria-hidden="true"></span>',`start('Retry',['${id}'],'retry')`,'link'):'')
  }).join('')
 }
 $(p+'items').innerHTML=html
}
function clearMastered(){
 const mastered=ids.filter(id=>{
  const h=rec(id);
  return h.errors&&h.mastered&&!h.archiveHidden;
 });
 if(!mastered.length)return;
 const count=mastered.length;
 confirmAction('Clear mastered?',`Hide ${count} mastered ${count===1?'question':'questions'} from the ${subject.name} archive? Your progress, bookmarks and history stay saved. New mistakes will appear here again.`,'Clear mastered',()=>{
  for(const id of mastered)rec(id).archiveHidden=true;
  render(true);
 });
}
function library(){
 return `<h2>${page==='archive'?'Mistake Archive':'Question Library'}</h2>${subjectTabs()}${page==='archive'?button('Retry mistakes',"retry('errors')",'btn',!mistakes().length):nav(isCyber()?'Practice by Module':'Practice by Topic','topics')} ${nav('All modes','hub')}${filters('l')}`
}
function results(){
 const status=i=>state(i).status||'Unanswered',score=a=>a.filter(i=>status(i)==='Correct').length;
 let n=score(s.list),ts=topics().map(t=>[t,s.list.filter(i=>bank[i].t===t)]).filter(x=>x[1].length).sort((a,b)=>score(a[1])/a[1].length-score(b[1])/b[1].length);
 return `<section class="result"><div class="big pink">${isCyber()&&s.mode==='Exam'?n+' / '+s.list.length:pct(n,s.list.length)}${s.mode==='Exam'? `<canvas data-face="score" data-reaction="${n===s.list.length?'perfect':n/s.list.length>=.8?'impressed':n/s.list.length>=.5?'unsure':'tired'}" aria-hidden="true" ></canvas>` : ''}</div><h2>${reactions.result(n,s.list.length)}</h2>${esc(s.mode)} · ${s.list.length-n} to review</section>
 ${summary(s.list,status)}
 <div class="tools">${button('Review answers','jump(s.list[0])','btn hot')+(isCyber()&&s.mode==='Exam'?button('New exam','launchCyberExam()'):sharedStudy()?button('Restart session','restart()'):isCyber()?button('Study','openQuestion(s.list[0])'):button('Restart all','start()'))}</div>${reviews()}
 <h3>Weakest ${isCyber()?'modules':'topics'} first</h3>${ts.map(([name,a])=>row(esc(name),`practiceTopic(${topics().indexOf(name)})`,score(a)+' / '+a.length+' · '+pct(score(a),a.length))).join('')}
 <h3>Answers</h3>${s.list.map((id,j)=>button(`<small>${j+1} · ${status(id)}</small>${esc(bank[id].q)}`,`jump('${id}')`,'item')).join('')}`
}

