// Choose once per graded attempt. Rendering a saved question never draws again.
const reactions = (() => {
 const lines = {
  right: ["okay, we know things.", "look at you go.", "that's the one.", "brain cells connected.", "maybe we do have a clue."],
  rolling: ["still cooking.", "locked in.", "we're so back.", "the comeback is real.", "okay bro, still cooking."],
  wrong: ["well... moving on.", "okay, let's pretend that didn't happen.", "no clue. literally.", "bro, lock in."],
  lost: ["all good things come to an end.", "we were doing so well...", "even legends miss.", "the streak was beautiful while it lasted.", "a moment of silence for that streak."],
  back: ["WE'RE BACK.", "there you are.", "the brain is braining again.", "comeback season.", "never doubted you. mostly.", "redemption arc begins."],
  fixed: ["personal growth.", "look who learned something."],
  hint: ["research purposes, obviously.", "we'll remember this one. hopefully.", "no judgment here."],
  assisted: ["okay, but do you actually know it?"]
 };
 const milestones = {
  3: "wait, you're actually cooking.",
  5: "academic comeback loading...",
  7: "who even are you anymore?",
  10: "academic weapon unlocked.",
  15: "okay, leave some knowledge for the rest of us.",
  20: "at this point, teach the class.",
  30: "the professor should be nervous.",
  40: "are you the answer key?"
 };
 const misses = {2:"a minor setback.",3:"okay, let's lock in.",10:"your brain might need a restart."};

 // Only the first graded attempt for each question can extend a run.
 function advance(run,id,status){
  const fresh=!run.seen.includes(id);
  if(fresh)run.seen.push(id);
  if(status==='Correct'){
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
 function choose(progress,key,special){
  const recent=progress.recentLines??=[];
  const pool=lines[key];
  let choices=pool.filter(x=>!recent.includes(x));
  if(!choices.length)choices=pool.filter(x=>x!==recent[0]);
  const line=special&&special!==recent[0]?special:choices[Math.floor(Math.random()*choices.length)];
  if(!line)return '';
  progress.recentLines=[line,...recent.slice(0,2)];
  return line;
 }
 function assign(session,progress,id,answer,previous=progress.records[id]?.last){
  if(session.mode==='Exam')return;
  const run=session.run??=restore(session,progress.records);
  const {hits,misses:errors}=run;
  const fresh=advance(run,id,answer.status);
  const draw=(key,special)=>choose(progress,key,special);
  switch(answer.status){
   case 'Revealed':return draw('hint');
   case 'Assisted':return draw('assisted');
   case 'Incorrect':
    if(hits>=3)return draw('lost');
    return draw('wrong',fresh&&misses[run.misses]);
   case 'Correct':
    if(errors>=2)return draw('back');
    if(fresh&&milestones[run.hits])return draw('rolling',milestones[run.hits]);
    if(previous==='Incorrect')return draw('fixed');
    return draw(run.hits>=3?'rolling':'right');
  }
 }
 // Backfill on first view. Replay into temporary state, never the live run.
 function savedLine(session,progress,id,answer){
  if(!answer.status||answer.line!=null)return answer.line;
  if(session.mode==='Exam'&&!session.done)return;
  const history=progress.records[id]?.history||[];
  const index=history.findLastIndex(a=>a.session===session.uid);
  const previous=session.mode==='Exam'?undefined:history[index-1]?.status;
  const run=index<0||session.mode==='Exam'
   ?{hits:0,misses:0,seen:[]}
   :restore(session,progress.records,history[index]);
  // Exams are graded in bulk, so their order cannot establish a streak.
  answer.line=assign({run},progress,id,answer,previous??null);
  if(!answer.line&&answer.status==='Assisted')answer.line=lines.assisted[0];
  return answer.line;
 }
 function result(n,total){
  if(n===total)return 'academic comeback confirmed.';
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
 return {assign,savedLine,result};
})();
