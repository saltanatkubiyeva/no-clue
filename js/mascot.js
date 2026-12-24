const mascot=(()=>{let nowDot=0,started=false;let tmp=document.createElement('canvas'),p=tmp.getContext('2d');
tmp.width=tmp.height=120;const layer=document.createElement('canvas');layer.width=layer.height=120;const base=p;
const pink='#ff008c',ink='#000000',white='#ffffff',blue='#2518ef';
let dark,body,bg,eye;
const clamp=x=>Math.min(1,Math.max(0,x)),smooth=x=>(x=clamp(x),x*x*(3-2*x)),lerp=(a,b,t)=>a+(b-a)*t,R=Math.round;
function box(x,y,w,h,col){p.fillStyle=col;p.fillRect(R(x),R(y),R(w),R(h))}
function rect(x,y,w,h,r,col){for(let i=0;i<h;i++){let j=Math.min(i,h-1-i),cut=j>=r?0:R(r-Math.sqrt(r*r-(r-j-.5)**2));box(x+cut,y+i,w-2*cut,1,col)}}
function line(x,y,u,v,col,w=1){let n=Math.max(Math.abs(u-x),Math.abs(v-y),1);for(let i=0;i<=n;i++)box(lerp(x,u,i/n),lerp(y,v,i/n),w,w,col)}
function star(x,y,col,s=3){box(x-s,y,2*s+1,1,col);box(x,y-s,1,2*s+1,col);box(x-1,y-1,3,3,col)}


function glasses(x,y,t){
 const rim=dark?ink:white;
 box(x-21,y-5,42,2,rim);
 for(const X of [x-18,x+2]){
  box(X,y-4,16,8,rim);box(X+2,y+4,12,2,rim);
  box(X+2,y-3,12,6,ink);box(X+4,y+3,8,1,ink);
  box(X+4,y-2,4,2,white);box(X+4,y,2,2,white)
 }
}
function eyes(x,y,m,g,blink,lit=false){
 const t=nowDot,fg=lit||!dark?white:ink, iris=lit||!dark?ink:white;
 const drop=smooth((t-11.2)/.26);
 if(m===5&&drop===1){glasses(x,y+R(2*pulse2(t,11.46,11.7)),t);return}
 for(let k=0;k<2;k++){
  let X=x-18+k*19,Y=y,h=7,look=R(3*g);
  if(m===0&&!lit&&t>=3.6){
   look=t<4.14?3:t<4.21?0:-3;
   if(t>=4.62&&t<5.17)h=t<4.71||t>5.06?3:1;
  }
  if(m===2){
   look=t<5.72?-3:t<5.84?0:3;
   h=t<5.97?6:k?8:4;
   if(t>6.87&&k)h=6;
  }
  if(m===3){
   h=t<7.6?5:4;Y+=1;
   look=t<7.98?3:t<8.11?0:-3;
   if(t>8.58&&t<9.14)h=1;
  }
  if(m===4){look=t<10.41?0:3;h=t<9.48?5:t<10.35?11:7;if(t>10.08&&t<10.21)h=1}
  if(m===6){look=-3;h=(t>13.71&&!(k&&t>14.15&&t<14.53))?1:5}
  if(m===7)h=9;
  if(blink)h=1;
  const bottom=Y+3;
  if(h===1){box(X+1,bottom-2,15,2,fg);continue}
  const top=bottom-h;
  for(let j=0;j<h;j++){
   let cut=j===h-1?3:j===h-2?1:0;
   if(h>=9)cut=Math.max(cut,j===0?2:j===1?1:0);
   box(X+cut,top+j,17-2*cut,1,fg);
  }
  box(X+7+look,top+(h>=9?3:0),4,h>=9?4:h<=5?2:3,iris)
 }
 if(m===5)glasses(x,y-R(25*(1-drop)),t)
}
function crt(t,scale,show,face,glitch){
 if(scale<=0)return;
 p=layer.getContext('2d');p.clearRect(0,0,120,120);
 const outline=dark?white:ink,shell=dark?ink:white,mid=dark?'#444444':'#cccccc',shade=blue;
 for(let x of [37,72]){box(x,92,15,6,outline);box(x+2,93,11,3,shade)}
 rect(21,25,72,69,7,outline);rect(23,27,68,65,5,mid);rect(28,22,67,71,6,outline);rect(30,24,63,67,4,shade);
 rect(33,21,66,73,5,outline);rect(35,23,62,69,3,shell);box(36,24,59,1,dark?blue:white);
 for(let j=0;j<3;j++)box(24,59+j*4,6,2,ink);
 rect(39,28,54,48,5,mid);rect(40,29,53,46,5,outline);rect(41,30,51,44,4,'#000000');
 box(35,79,62,1,mid);box(42,84,27,2,outline);box(61,86,4,1,outline);box(80,81,10,10,mid);box(81,82,8,8,show?pink:ink);
 if(face===-2){
  rect(42,31,49,42,4,dark?ink:white);
  for(let i=0;i<9;i++)box(44,34+i*4,45,1,dark?'#181818':'#eeeeee');
  box(45,33,7,1,dark?white:white);box(44,34,1,4,dark?white:white);
 }
 if(glitch>0){for(let i=0;i<15;i++){let z=Math.floor(t*23)*13+i*7;box(44+z%18,34+z*3%36,7+z%22,1+i%2,[pink,white,blue][i%3])}}
 if(face>=0){eyes(66,52,face,t<1.6?-1:1,(t>1.58&&t<1.71),true)}
 p=base;p.imageSmoothingEnabled=false;p.drawImage(layer,R(60*(1-scale)),R(98*(1-scale)),R(scale*120),R(scale*120))
}

function dot(t,x,foot,w,h,m,g,blink,melt){
 const rows=[[8,13],[6,14],[5,15],[4,15],[4,16],[3,16],[2,16],[1,16],[0,15],[0,14],[1,3],[4,6]];
 const W=R(w/5)*5,H=R(h/5)*5,L=x-W/2-2,T=foot-H-5;
 const unit=i=>R(i*W/16/5)*5;
 for(const j of [1,0]){
  const col=j?pink:body,dx=L+5*j,dy=T+5*j;
  for(let i=0;i<10;i++){
   const [a,b]=rows[i],top=R(i*H/50)*5,bottom=R((i+1)*H/50)*5;
   box(dx+unit(a),dy+top,unit(b)-unit(a),bottom-top,col)
  }
  if(H>=35)box(dx,dy+H-5,unit(3),7,col);
  for(let k of [5,11])box(dx+unit(k),dy+H-5,10,10,col)
 }
 if(melt>.5)for(let i of [0,1,2])box(L+unit(3+i*5),foot+7+5*((i+Math.floor(t*5))%2),5,5,pink);
 eyes(R(x+W*.16),R(T+H*.52),m,g,blink)
}

function paint(node,t,mode){
 dark=db.dark;body=dark?white:ink;nowDot=t;
 const idx=t<3.6?0:t<5.4?1:t<7.2?2:t<9.3?3:t<11.2?4:t<13.4?5:t<15.6?6:7;
 const ease=(a,b)=>smooth((t-a)/(b-a)),pulse=(a,b)=>Math.sin(Math.PI*clamp((t-a)/(b-a)));
 p.clearRect(0,0,120,120);
 let pop=ease(1.95,2.83),landing=pulse(2.83,3.22),jump=pulse(1.95,2.83),ret=ease(14.7,15.59),leap=pulse(14.7,15.59);
 let scale=1-.19*pop+.19*ret-.045*pulse(.85,1.13);
 let size=1-ease(2.48,2.93)+ease(14.46,15.15);
 crt(t,scale*size,(t>.93&&t<2.2)||(t>15.4&&t<17.65),t>1.28&&t<1.95?0:t>15.51&&t<15.82?7:-1,(t>.97&&t<1.28)||(t>17.42&&t<17.65))
 if(t>1.78&&t<2.05){for(let k of [-1,1])rect(62+18*k,70-4*ease(1.78,1.98)+5*ease(2,2.32),8,6,2,body)}
 if(t>=1.95&&t<15.59){
 let melt=ease(7.22,7.79)-ease(9.3,9.69),spring=pulse(9.31,10.04),bounce=pulse(11.2,11.67),idle=Math.sin(5*t);
 let m=[0,0,2,3,4,5,6,7][idx],g=idx===1?1-2*ease(4.1,4.28):idx===2?.52:idx===4?0:.85;
 let foot=lerp(68,96,pop)-jump*19-spring*16-bounce*7-30*ret-leap*19;
 let h=R(49+idle-landing*13-melt*29+jump*4+spring*7-9*pulse(14.4,14.7));
 let w=R(80+landing*11+melt*19-jump*9-spring*7);
 p.save();let x=lerp(63,59,pop)+6*ret;let z=.48+.52*pop-.52*ret;
 if(t<2.24||t>15.35){p.beginPath();p.rect(0,0,120,75);p.clip()}
 p=layer.getContext('2d');p.clearRect(0,0,120,120);dot(t,60,100,w,h,m,g,(t>4.86&&t<4.99)||(t>6.94&&t<7.04)||(t>10.73&&t<10.85),melt);p=base;p.imageSmoothingEnabled=false;p.drawImage(layer,R(x-60*z),R(foot-100*z),R(z*120),R(z*120));p.restore()
 if(spring>.4){star(20,41+R(idle*3),pink);star(100,66-R(idle*4),dark?white:blue,2)}
 if(landing>.2)for(let k of [-1,1])box(58+k*(40+landing*5),94-landing*4,4,2,pink);
 }

 const c=node.getContext('2d');c.clearRect(0,0,120,100);c.drawImage(tmp,0,-11);
 if(t>=2.2&&t<15.4){
  const f=ease(2.2,2.92)-ease(14.68,15.4);
  const x=85+f*(14+Math.sin(t*3)*1.3)+15*pulse(2.2,2.92);
  const y=75+f*(-46+Math.sin(t*4)*2+20*(ease(7.3,8)-ease(9.3,9.68)));
  c.fillStyle=pink;c.fillRect(R(x)-4,R(y)-4,8,8)
 }
}
function mood(r){
 if(r.status==='Revealed'||r.status==='Assisted')return 'peek';
 if(r.status==='Incorrect')return s.run?.misses>=3?'melt':'doubt';
 if(s.run?.hits>=10)return 'glasses';if(s.run?.hits>=5)return 'smug';
 if(/back|again|comeback|there you are/i.test(r.line||''))return 'wow';
 return 'idle'
}
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let active,frame,pointer;
window.addEventListener('pointermove',e=>{pointer={x:e.clientX,y:e.clientY,time:performance.now()}},{passive:true});
function hero(node,age,boot,leap){
 dark=db.dark;body=dark?white:ink;
 const bounds=node.getBoundingClientRect();
 const tracking=pointer&&!reduced.matches&&performance.now()-pointer.time<3000;
 const tile=document.querySelector('.tile:hover,.tile:focus-visible');
 const look=tile&&!reduced.matches?(tile===document.querySelector('.tile')?-1:1):tracking?2*clamp((pointer.x-bounds.left)/bounds.width)-1:-1;
 const jump=leap?pulse2(age,.09,.51):0;
 const squash=leap?pulse2(age,.51,.79)+pulse2(age,0,.09):0;
 const cool=leap&&age>.32&&age<2;
 nowDot=cool?11.47+age:1;
 p=base;p.clearRect(0,0,120,120);
 dot(age,58,83-15*jump,80+10*squash,50-10*squash,cool?5:0,look,age%5.6>5.45||(!reduced.matches&&age<.16&&!boot&&!leap),0);
 if(!boot||age>=.65)box(96,20+R(Math.sin(age*2)*2)-8*jump,8,8,pink);
 const c=node.getContext('2d');c.clearRect(0,0,120,100);c.drawImage(tmp,0,0);
}
function television(node,age,boot,leap){
 const c=node.getContext('2d');
 dark=db.dark;body=dark?white:ink;
 const a=leap?age:10;
 const extent=smooth((a-.12)/.62)-smooth((a-2.25)/.65);
 const arc=pulse2(a,.12,.74)+pulse2(a,2.25,2.90);
 const on=!boot||age>.65;
 const ready=!boot||age>.93;
 p.clearRect(0,0,120,120);
 crt(age,1-.10*extent,on&&extent<.15,ready?-2:-1,on&&!ready);
 if(ready){
  const bounds=node.getBoundingClientRect();
  const watching=pointer&&performance.now()-pointer.time<3300&&!reduced.matches;
  const look=watching?Math.max(-1,Math.min(1,(pointer.x-bounds.left-.55*bounds.width)/(.45*bounds.width))):age%7>4.5?.85:-.86;
  const blink=age%4.6>4.4||age%8.7>8.53;
  const squat=pulse2(a,.74,1.05);
  const foot=R(67+27*extent-23*arc);
  const x=R(66-7*extent+look);
  const z=.48+.52*extent;
  const reaction=node.dataset.reaction;
  const pose=({perfect:5,impressed:4,unsure:2,tired:3})[reaction]||0;
  const melt=pose===3?1:0;
  nowDot=pose===5?11.7+age%1.6:pose===4?9.8:pose===2?6.25:pose===3?8.3:1;
  p=layer.getContext('2d');p.clearRect(0,0,120,120);
  dot(age,60,100,80+9*squat,50-12*squat-25*melt,pose,look,blink,melt);
  p=base;p.imageSmoothingEnabled=false;
  p.drawImage(layer,R(x-60*z),R(foot-100*z),R(120*z),R(120*z));
  if(extent>.13)box(83+16*extent+8*arc,81-53*extent-12*arc+Math.sin(age*4)*2,8,8,pink);
 }
 c.clearRect(0,0,120,100);c.drawImage(tmp,0,-11);
}

function animate(node,boot,leap=false){
 cancelAnimationFrame(frame);active=node;
 node.width=120;node.height=100;node.setAttribute('aria-hidden','true');
 let start=performance.now(),prev=-100,mode=node.dataset.face;
 if(boot&&!reduced.matches){
  const a=document.querySelector('.logo span').getBoundingClientRect(),b=node.getBoundingClientRect();
  const mark=document.createElement('i');mark.className='flying-pixel';document.body.append(mark);
  const x=a.left+a.width/2,y=a.bottom-a.height*.28,X=b.left+b.width*100/120,Y=b.top+b.height*.26;
  mark.style.width=mark.style.height=b.width/15+'px';mark.style.top=mark.style.left=-b.width/30+'px';
  mark.animate([{transform:'translate('+x+'px,'+y+'px) scale(.4)'},{transform:'translate('+((x+X)*.5)+'px,'+(y-18)+'px)'},{transform:'translate('+X+'px,'+Y+'px)'}],{duration:650,easing:'ease-in-out'}).onfinish=()=>mark.remove();
 }
 function tick(ms){
  if(!node.isConnected)return;
  if(!reduced.matches)frame=requestAnimationFrame(tick);
  if(ms-prev<45)return;prev=ms;
  const age=(ms-start)/1000,life=reduced.matches?0:age;
  if(mode==='home')return hero(node,life,boot&&!reduced.matches,leap&&!reduced.matches);
  let t=3.65+life%1.74;
  if(mode==='idle')t=life%6<1.15?3.7+life%1.15:life%6<2.8?5.25:3.9;
  if(mode==='doubt')t=6.12+life%.77;
  if(mode==='melt')t=7.25+Math.min(life,.57)+(life>0.57?(life-.57)%1.41:0);
  if(mode==='wow')t=9.4+life%1.76;
  if(mode==='glasses')t=11.21+Math.min(life,.4)+(life>.4?(life-.4)%1.72:0);
  if(mode==='peek')t=13.85+life%.76;
  if(mode==='drop'||mode==='smug'){
 dark=db.dark;body=dark?white:ink;nowDot=1;p=base;p.clearRect(0,0,120,120);
 dot(life,58,80,80,50,mode==='smug'?3:7,0,life%4>3.85,0);
 if(mode==='drop'&&!reduced.matches&&life<.55)glasses(71,51+65*(life/.55)**2,life);
 box(96,19,8,8,pink);
 const ctx=node.getContext('2d');ctx.clearRect(0,0,120,100);ctx.drawImage(tmp,0,0);return
}
if(mode==='score'){
 const pose=node.dataset.reaction;
 const x=reduced.matches?1:life%5;
 nowDot=({perfect:12,impressed:9.88,unsure:6.3,tired:8.3})[pose];
 dark=db.dark;body=dark?white:ink;p=base;p.clearRect(0,0,120,120);
 const jump=pose==='perfect'?pulse2(x,0,.55):0;
 const slump=pose==='tired'?smooth(x/.45):0;
 dot(life,57,85-14*jump,80+10*slump,50-25*slump,({perfect:5,impressed:4,unsure:2,tired:3})[pose],-1,x>4.86,slump);
 box(97,22+23*slump+2*Math.sin(3*x),8,8,white);
 const ctx=node.getContext('2d');ctx.clearRect(0,0,120,100);ctx.drawImage(tmp,0,0);return
}
  if(reduced.matches)t=({melt:8.2,glasses:12.2,wow:10,peek:13.9})[mode]||t;
  paint(node,t,mode)
 }
 tick(start)
}
function mount(){
 cancelAnimationFrame(frame);
 document.querySelectorAll('.flying-pixel').forEach(el=>el.remove());
 const node=app.querySelector('[data-face]');if(!node)return;
 const boot=page==='home'&&!started;if(boot)started=true;animate(node,boot)
}
return {mount,mood,replay:()=>animate(active,false,true)}
})();function pulse2(t,a,b){return Math.sin(Math.PI*Math.max(0,Math.min(1,(t-a)/(b-a))))}

function enterTile(tile,id){
 const open=()=>{useSubject(id);go('hub')};
 const hero=document.querySelector('.mascot-home canvas');
 if(!hero||matchMedia('(prefers-reduced-motion:reduce)').matches)return open();
 if(tile.parentElement.dataset.busy)return;
 tile.parentElement.dataset.busy='1';
 const a=hero.getBoundingClientRect(),b=tile.querySelector('i').getBoundingClientRect();
 const el=document.createElement('i');el.className='flying-pixel';document.body.append(el);
 el.animate([{transform:'translate('+(a.left+a.width*5/6)+'px,'+(a.top+a.height*.24)+'px)'},{transform:'translate('+(b.left+b.width/2)+'px,'+(b.top+b.height/2)+'px) scale(.5)',background: getComputedStyle(tile).color}],{duration:280,easing:'ease-in'}).onfinish=()=>{el.remove();if(tile.isConnected)open()};
}
