 // Each entry stores a view, never a snapshot of answers or progress.
history.scrollRestoration='manual';
const viewFields=['lquery','ltopic','lstatus','lstar','weak','size'];
function readFields(){
 const data={};
 for(const id of viewFields){
  const field=$(id);
  if(field)data[id]=field.type==='checkbox'?field.checked:field.value;
 }
 return data;
}
function applyFields(data){
 for(const id of viewFields){
  const field=$(id);
  if(!field||!(id in data))continue;
  if(field.type==='checkbox')field.checked=data[id];
  else if(field.tagName!=='SELECT'||Array.from(field.options).some(o=>o.value===data[id]))field.value=data[id];
 }
}
function view(){
 const state={page,subject:subject.id,topic:selectedTopic,fields:readFields(),y:scrollY};
 if(page==='quiz'||page==='results'){
  state.key=progress.active;state.uid=s.uid;state.question=s.current;
 }
 return state;
}
let pendingView;
function rememberView(){
 clearTimeout(pendingView);
 const entry=history.state;
 if(entry?.page===page)history.replaceState({...entry,fields:readFields(),y:scrollY},'');
}
function go(name,topic=-1){
 const replace=page===name&&history.state?.subject===subject.id;
 rememberView();
 menu.close();grid.close();page=name;selectedTopic=topic;render();
 history[replace?'replaceState':'pushState'](view(),'');
}
function restoreView(entry){
 clearTimeout(pendingView);
 menu.close();grid.close();
 if(!entry||!Object.hasOwn(pages,entry.page))entry={page:'home'};
 if(entry.subject!==subject.id&&entry.subject)useSubject(entry.subject);
 page=entry.page;
 selectedTopic=entry.topic??-1;
 if(page==='quiz'||page==='results'){
  const target=progress.sessions[entry.key];
  // A reset or restart can invalidate a previous entry.
  if(!target||target.uid!==entry.uid||(page==='results'&&!target.done))page='hub';
  else{
   progress.active=entry.key;s=target;
   if(s.list.includes(entry.question))s.current=entry.question;
  }
 }
 render(false,entry.fields);
 window.scrollTo(0,entry.y||0);
 history.replaceState(view(),'');
}
window.addEventListener('popstate',event=>restoreView(event.state));
window.addEventListener('scroll',()=>{
 clearTimeout(pendingView);pendingView=setTimeout(rememberView,200);
},{passive:true});
app.addEventListener('input',event=>{
 if(viewFields.includes(event.target.id))rememberView();
});
