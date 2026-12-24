// A reaction belongs to one graded attempt, not to a page render.
const reactions = (() => {
 const lines = {
  right: [
   "okay, we know things.", "look at you go.", "that's the one.", "brain cells connected.",
   "maybe we do have a clue.", "fair enough.", "i'll give you that.", "okay, you got it.",
   "oh, you knew that?", "as expected. obviously.", "i had faith. briefly.", "good. next.",
   "wasn't expecting that.", "okay, noted.", "you're onto something."
  ],
  rolling: [
   "still cooking.", "locked in.", "we're so back.", "the comeback is real.",
   "okay bro, still cooking.", "wait, you're actually cooking.", "since when are you this smart?",
   "i owe you an apology.", "i may have underestimated you.", "okay, i'm listening.",
   "that's getting suspicious.", "do you even need me here?", "you're making my job very boring.",
   "i'm running out of compliments.", "okay, save some for the final.",
   "i take back everything i said.", "so the panic was for what exactly?",
   "you had me worried for nothing.", "academic weapon, apparently."
  ],
  long: [
   "at this point, teach the class.", "are you the answer key?", "did you create this exam?",
   "the professor should be nervous.", "i've stopped being surprised.",
   "you can probably go to sleep now.", "i think i'm the one learning here.",
   "i'm literally just watching at this point.", "do you have somewhere to be?",
   "don't make me regret believing in you.", "academic weapon unlocked.",
   "okay, leave some knowledge for the rest of us."
  ],
  marathon: ["i've been sitting here for a while now.", "you know you can stop, right?",
   "i need a break and i'm not even studying."],
  wrong: [
   "well... moving on.", "okay, let's pretend that didn't happen.", "no clue. literally.",
   "well.", "interesting.", "anyway.", "i saw nothing.", "let's just scroll.", "oh.",
   "i was rooting for you.", "close. emotionally.", "i'll pretend i didn't see that.",
   "not quite, bestie.", "sure. why not.", "i have a few questions.",
   "i see the vision. unfortunately.", "you sure about that?", "a minor setback."
  ],
  cooked: [
   "oh we are so cooked.", "finals week or ur final week?", "bro, lock in.",
   "i'm getting concerned.", "are we guessing now?", "should i be worried?",
   "i fear we have a problem.", "what exactly is the plan here?",
   "have you considered reading the question?", "you're making it really hard to believe in you.",
   "i'm gonna give you a minute.", "okay, genuinely, what's going on?",
   "at least the website name makes sense.", "the comeback is taking its time.",
   "statistically, this is impressive.", "we might need a new strategy.", "okay, let's lock in."
  ],
  severe: ["so... when is the retake?", "your brain might need a restart."],
  lost: [
   "yeah whatever.", "all good things come to an end.", "we were doing so well...",
   "the streak was beautiful while it lasted.", "a moment of silence for that streak.",
   "there goes that.", "well, it was fun while it lasted.", "okay. back to reality.",
   "that hurt me personally.", "i was about to say something nice.", "i looked away for ONE second."
  ],
  jinx: ["i knew i shouldn't have said anything.", "i literally just complimented you.",
   "that's on me. i jinxed it.", "i spoke too soon.", "forget what i said earlier."],
  back: [
   "WE'RE BACK.", "there you are.", "the brain is braining again.", "comeback season.",
   "never doubted you. mostly.", "redemption arc begins.", "oh thank god.",
   "i was getting scared.", "welcome back to consciousness.", "oh, you remembered how to do this.",
   "i almost gave up on you.", "okay, maybe we're not cooked.", "there's still hope.",
   "i knew you had it in you. somewhere.", "oh we're so back.", "okay, let's build on that."
  ],
  fixed: ["personal growth.", "look who learned something.", "much better.",
   "there we go.", "okay, that one counts.", "okay, we're good."],
  hint: ["oh, we're looking?", "research purposes, obviously.", "i was curious too.",
   "fair. i wouldn't know either.", "let's see what we were supposed to know.",
   "we'll remember this one. hopefully.", "no judgment here."],
  assisted: ["okay, but do you actually know it?"]
 };
 const milestones = {
  3:"wait, you're actually cooking.", 5:"academic comeback loading...",
  10:"academic weapon unlocked.", 15:"okay, leave some knowledge for the rest of us.",
  20:"at this point, teach the class.", 30:"the professor should be nervous.",
  40:"are you the answer key?", 50:"fifty. i counted.", 60:"i've stopped being surprised.",
  70:"you can probably go to sleep now.", 75:"i think i'm the one learning here.",
  80:"i'm literally just watching at this point.", 90:"do you have somewhere to be?",
  99:"don't make me regret believing in you.", 100:"ONE HUNDRED. okay, that's insane.",
  125:lines.marathon[0],150:lines.marathon[1],200:lines.marathon[2]
 };
 const context={
  fastMiss:"you didn't even read that.",fastHit:"did you even blink?",
  slowMiss:"all that time...",slowHit:"worth the wait.",
  third:"you two have history.",again:"oh, it's this one again.",
  finally:"i thought we'd be here forever.",peek:"am i just reading these to you now?",
  recovery:"what happened while i was gone?",late:"interesting time to start caring."
 };
 const allowed=new Set([...Object.values(lines).flat(),...Object.values(milestones),...Object.values(context)]);
 let viewing;
 function watch(session,answer){
  if(session.mode==='Exam'||answer.status){viewing=null;return}
  if(viewing?.answer!==answer)viewing={answer,start:performance.now()};
 }
 document.addEventListener('visibilitychange',()=>{viewing=null});
 function choose(progress,pool,special){
  const recent=progress.recentLines??=[];
  let choices=pool.filter(x=>!recent.includes(x));
  if(!choices.length){
   const older=pool.filter(x=>x!==recent[0]).sort((a,b)=>recent.indexOf(b)-recent.indexOf(a));
   choices=older.length?older.slice(0,Math.ceil(older.length/2)):pool;
  }
  const line=special&&special!==recent[0]?special:choices[Math.floor(Math.random()*choices.length)];
  progress.recentLines=[line,...recent.filter(x=>x!==line)].slice(0,15);
  return line;
 }
 // Only the first graded attempt for each question can extend a run.
 function advance(run,id,status){
  const fresh=!run.seen.includes(id);
  if(fresh)run.seen.push(id);
  run.peeks=status==='Revealed'?(run.peeks||0)+1:0;
  if(status==='Correct'){
   if(run.hits===0)run.recovering=run.misses>=3;
   if(fresh)run.hits++;
   run.misses=0;
  }else{
   run.hits=0;
   run.misses=status==='Incorrect'?run.misses+Number(fresh):0;
  }
  return fresh;
 }
 function restore(session,records,stopBefore){
  const run={hits:0,misses:0,seen:[]};
  const attempts=Object.entries(records).flatMap(([id,h])=>(h.history||[])
   .filter(a=>a.session===session.uid).map(a=>({id,attempt:a})))
   .sort((a,b)=>a.attempt.date-b.attempt.date);
  for(const {id,attempt} of attempts){
   if(attempt===stopBefore)break;
   advance(run,id,attempt.status);
  }
  return run;
 }
 function assign(session,progress,id,answer,previous=progress.records[id]?.last){
  if(session.mode==='Exam')return;
  const run=session.run??=restore(session,progress.records);
  const {hits,misses}=run;
  const fresh=advance(run,id,answer.status);
  const recent=progress.recentLines||[];
  const elapsed=viewing?.answer===answer?performance.now()-viewing.start:null;
  const draw=(pool,special)=>choose(progress,pool,special);
  const rare=(line,chance=.4)=>!recent.includes(line)&&Math.random()<chance?line:null;
  const count=progress.records[id]?.errors||0;
  const hour=new Date().getHours();
  const timed=ok=>{
   if(elapsed===null)return;
   if(elapsed<1300)return rare(ok?context.fastHit:context.fastMiss);
   if(elapsed>=45000&&elapsed<300000)return rare(ok?context.slowHit:context.slowMiss);
   if(hour>=2&&hour<4)return rare(context.late,.08);
  };
  switch(answer.status){
   case 'Revealed':return draw(lines.hint,run.peeks>=3&&rare(context.peek,.8));
   case 'Assisted':return draw(lines.assisted);
   case 'Incorrect':{
    const complimented=session.praised;
    session.praised=false;
    if(hits>=3)return draw(complimented?[...lines.lost,...lines.jinx]:lines.lost);
    const repeat=count===2?rare(context.third,1):count>=1?rare(context.again):null;
    if(run.misses>=3){
     const pool=run.misses>=6?[...lines.cooked,...lines.severe]:lines.cooked;
     return draw(pool,repeat||(run.misses>=6&&Math.random()<.35&&lines.severe.find(x=>!recent.includes(x))));
    }
    return draw(lines.wrong,repeat||timed(false));
   }
   case 'Correct':{
    const n=run.hits;
    session.praised=false;
    if(misses>=2)return draw(lines.back);
    if(fresh&&n===5&&run.recovering)return draw(lines.rolling,context.recovery);
    if(fresh&&milestones[n]){
     session.praised=true;
     return draw(lines.rolling,milestones[n]);
    }
    if(previous==='Incorrect')return draw(lines.fixed,count>=2&&rare(context.finally,.85));
    if(n<3)return draw(lines.right,timed(true));
    const pool=[...lines.rolling,...(n>=8?lines.long:[]),...(n>=40?lines.marathon:[])];
    // Save upcoming milestone lines for the actual milestone.
    const reserved=Object.entries(milestones).filter(([k])=>+k>n&&+k<=n+12).map(([,v])=>v);
    const line=draw(pool.filter(v=>!reserved.includes(v)),timed(true));
    session.praised=lines.long.includes(line)||lines.rolling.includes(line);
    return line;
   }
  }
 }
 // Backfill on first view. Replay into temporary state, never the live run.
 function savedLine(session,progress,id,answer){
  if(!answer.status)return;
  if(allowed.has(answer.line))return answer.line;
  if(session.mode==='Exam'&&!session.done)return;
  const history=progress.records[id]?.history||[];
  const index=history.findLastIndex(a=>a.session===session.uid);
  const previous=session.mode==='Exam'?undefined:history[index-1]?.status;
  const run=index<0||session.mode==='Exam'
   ?{hits:0,misses:0,seen:[]}
   :restore(session,progress.records,history[index]);
  // Exams are graded in bulk, so their order cannot establish a streak.
  answer.line=assign({run},{records:{},recentLines:[]},id,answer,previous??null);
  if(!answer.line&&answer.status==='Assisted')answer.line=lines.assisted[0];
  return answer.line;
 }
 function result(n,total){
  if(n===total)return 'academic comeback confirmed.';
  if(n*2===total)return 'perfectly balanced. unfortunately.';
  if(!n)return 'at least the website name makes sense.';
  const pct=Math.min(99,Math.round(100*n/total));
  if(pct>=90)return 'academic weapon status.';
  if(pct>=80)return 'wait, you actually ate.';
  if(pct>=70)return 'we might actually pass.';
  if(pct>=60)return "there's hope.";
  if(pct>=50)return 'living on the edge.';
  if(pct>=30)return 'academic comeback pending...';
  return 'the comeback needs a comeback.';
 }
 return {assign,savedLine,result,watch};
})();
