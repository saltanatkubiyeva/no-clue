import {readFileSync, existsSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import assert from 'node:assert/strict';

export function validate(html) {
  const files = [...html.matchAll(/<script src="(data\/[^"]+)"/g)].map(m => m[1]);
  const source = files.map(f => readFileSync(f.split('?')[0],'utf8')).join('\n');
  const subjects = runInNewContext(source+'\nsubjects',{}, {timeout:3000});
  const seen = new Set();
  function unique(id) {
    assert(/^[a-z][a-z0-9-]*$/.test(id) && !seen.has(id) && !(id in {}), 'Invalid or duplicate ID '+id);
    seen.add(id);
  }
  for (const subject of subjects) {
    unique(subject.id);
    assert(existsSync(subject.art),subject.art);
    const nums = new Set();
    if(subject.id==='cyber'&&subject.questions.length){
      const prompts=new Set(),cards=new Set(),modules=new Map();
      for(const q of subject.questions){
        const prompt=q.q.toLowerCase().replace(/[^a-z0-9]/g,'');
        assert(!prompts.has(prompt),q.id+' duplicate question');
        prompts.add(prompt);
        assert(q.o.length===4&&new Set(q.o).size===4&&q.a.length===1,q.id+' ABCD');
        assert(['Core','Details','Tricky'].includes(q.level),q.id+' level');
        if(q.term){
          assert(!cards.has(q.term)&&q.term===q.o[q.a[0]]&&q.meaning&&q.category,q.id+' recall');
          cards.add(q.term);
        }
        if(!modules.has(q.module))modules.set(q.module,new Set());
        if(!q.courseOnly)modules.get(q.module).add(q.family);
      }
      for(let m=1;m<=27;m++)assert(modules.get(m)?.size>=2,'Missing module '+m);
    }
    for (const q of subject.questions) {
      unique(q.id);
      assert(Number.isInteger(q.n) && !nums.has(q.n),q.id+' source number');
      nums.add(q.n);
      for (const field of ['q','t','u','ru']) assert(q[field]?.trim(), q.id+' '+field);
      assert(q.o.length>1 && q.o.every(x=>x.trim()),q.id+' options');
      assert(q.a.length && q.a.every(i=>Number.isInteger(i)&&i>=0&&i<q.o.length),q.id+' answer');
      if (q.p) assert.equal(q.p.length,q.a.length,q.id);
      else assert.equal(new Set(q.a).size,q.a.length,q.id);
      const count = q.q.match(/choose (two|three)/i)?.[1];
      if(count) assert.equal(q.a.length,count.toLowerCase()==='two'?2:3,q.id);
      assert(Array.isArray(q.pre) && typeof q.e==='string',q.id);
      for(const f of q.im)assert(existsSync(f),f);
    }
    console.log(subject.name,nums.size,'questions');
  }
}
