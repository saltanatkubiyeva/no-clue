let page='home';
const pages={home,hub,recall,topics:topicPage,library,archive:library,setup,quiz,results};
window.addEventListener('resize',()=>{
 const strip=app.querySelector('.strip');
 if(!strip)return;
 const active=strip.querySelector('.current');
 strip.scrollLeft=active.offsetLeft-(strip.clientWidth-active.offsetWidth)/2;
});
function render(stay=false,fields=stay?readFields():{},persist=true){
 const preservedY=stay&&page==='quiz'?window.scrollY:null;
 document.documentElement.classList.toggle('dark',db.dark);
 $('sun').setAttribute('aria-checked',String(db.dark));
 $('sun').title=db.dark?'Switch to light mode':'Switch to dark mode';

 menu.innerHTML=`<div class="flex"><strong>no clue.</strong>${button('×','menu.close()','round push')}</div>
 ${row('Home',"go('home')")+row(subject.name,"go('hub')")+subjects.filter(x=>x!==subject&&x.questions.length).map(x=>row(x.name,`useSubject('${x.id}');go('hub')`)).join('')+(s?row('Current session','resume(progress.active)'):'')+row('Question Library',"go('library')")+row('Mistake Archive',"go('archive')")+row('Exam Mode',"go('setup')")}
 ${settings()}<div class="tools">
 ${button('Export progress','progressTransfer.download()')}
 <button class="btn" onclick="document.getElementById('progress-file').click()">Import progress</button></div>
 <div class="tools">${button('Reset All Progress','resetAll()')}</div>`;
 app.innerHTML=pages[page]();mascot.mount();
 applyFields(fields);
 if(page==='quiz'&&exam()&&s.deadline){examTick();if(page!=='quiz')return}
 if(page==='library'||page==='archive')filterList('l');
 if(page==='quiz'){
  const strip=app.querySelector('.strip'),active=strip.querySelector('.current');
  active.setAttribute('aria-current','step');
  strip.scrollLeft=active.offsetLeft-(strip.clientWidth-active.offsetWidth)/2;
 }
 if(!stay)window.scrollTo(0,0);
 else if(preservedY!==null)window.scrollTo(0,preservedY);
 if(persist)save()
}
document.addEventListener('keydown',e=>{
 if(page!=='quiz'||document.querySelector('dialog[open]')||e.ctrlKey||e.metaKey||e.altKey||e.repeat||e.target.matches('input,select,textarea,[contenteditable],button'))return;
 if(e.key==='ArrowLeft')moveByIndex(-1);
 else if(e.key==='ArrowRight')moveByIndex(1);
 else if(e.key==='Enter')check();
 else if(/^[1-9]$/.test(e.key)&&!bank[current()].p)pick(order(current())[+e.key-1]);
 else return;
 e.preventDefault()
});
restoreView(history.state);
window.addEventListener('storage',event=>{
 if(!event.key?.startsWith(storageKey+'.subject.'))return;
 if(event.key===subjectKey(subject.id)){
  if(!isCyber()||!writable)return;
  // Take the most recent snapshot without echoing a save or moving the other tab.
  const latest=loadState().subjects.cyber;
  if(!writable)return;
  const key=progress.active,local=s;
  db.subjects.cyber=latest||{};
  useSubject('cyber');
  const target=progress.sessions[key];
  if(local&&target?.uid===local.uid){
   progress.active=key;s=target;
   if(s.list.includes(local.current))s.current=local.current;
   if(page==='quiz'&&s.done&&!local.done)page='results';
  }else if(page==='quiz'||page==='results'||page==='recall')page='hub';
  if(grid.open)grid.close();
  render(true,readFields(),false);
  history.replaceState(view(),'');
  return;
 }
 refreshOtherSubjects();
 // Refresh the visible selectors without saving this tab's state back.
 if(page==='home'){app.innerHTML=home();mascot.mount()}
 if(page==='archive'||page==='library')app.querySelector('.subject-tabs').outerHTML=subjectTabs();
});

if(document.documentElement.classList.contains("telegram-ios")&&window.visualViewport){
 const syncViewport=()=>document.documentElement.style.setProperty("--visual-top",(visualViewport.scale===1?Math.max(0,visualViewport.offsetTop):0)+"px");
 syncViewport();visualViewport.addEventListener("resize",syncViewport);visualViewport.addEventListener("scroll",syncViewport);
}
