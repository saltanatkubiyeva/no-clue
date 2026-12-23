let page='home';
const pages={home,hub,topics:topicPage,library,archive:library,setup,quiz,results};
// Move the same controls before the scrolling counter slips behind the index.
function dockSteps(){
 if(page!=='quiz')return;
 const bar=app.querySelector('.sticky-index'),counter=app.querySelector('.counter');
 if(!bar||!counter)return;
 const pair=app.querySelector('.step-pair');
 const target=counter.getBoundingClientRect().top<=bar.getBoundingClientRect().bottom+1?bar:counter;
 if(pair.parentNode===target)return;
 const focused=pair.contains(document.activeElement)?document.activeElement:null;
 target.append(pair);
 if(focused)focused.focus({preventScroll:true});
 const strip=bar.querySelector('.strip'),active=strip.querySelector('.current');
 if(active.offsetLeft+active.offsetWidth>strip.scrollLeft+strip.clientWidth)
  strip.scrollLeft=active.offsetLeft-(strip.clientWidth-active.offsetWidth)/2;
}
window.addEventListener('scroll',dockSteps,{passive:true});
window.addEventListener('resize',dockSteps);
function render(stay=false,fields=stay?readFields():{}){
 document.documentElement.classList.toggle('dark',db.dark);

 menu.innerHTML=`<div class="flex"><strong>no clue.</strong>${button('×','menu.close()','round push')}</div>
 ${row('Home',"go('home')")+row(subject.name,"go('hub')")+(s?row('Current session','resume(progress.active)'):'')+row('Question Library',"go('library')")+row('Mistake Archive',"go('archive')")+row('Exam Mode',"go('setup')")}
 ${settings()}<div class="tools">${button('Reset All Progress','resetAll()')}</div>`;
 app.innerHTML=pages[page]();
 applyFields(fields);
 if(page==='library'||page==='archive')filterList('l');
 if(page==='quiz'){
  const strip=app.querySelector('.strip'),active=strip.querySelector('.current');
  active.setAttribute('aria-current','step');
  strip.scrollLeft=active.offsetLeft-(strip.clientWidth-active.offsetWidth)/2;
 }
 if(!stay)window.scrollTo(0,0);
 dockSteps();
 save()
}
document.addEventListener('keydown',e=>{
 if(page!=='quiz'||menu.open||grid.open||e.ctrlKey||e.metaKey||e.altKey||e.repeat||e.target.matches('input,select,textarea,[contenteditable],button'))return;
 if(e.key==='ArrowLeft')moveByIndex(-1);
 else if(e.key==='ArrowRight')moveByIndex(1);
 else if(e.key==='Enter')check();
 else if(/^[1-9]$/.test(e.key)&&!bank[current()].p)pick(order(current())[+e.key-1]);
 else return;
 e.preventDefault()
});
restoreView(history.state);
