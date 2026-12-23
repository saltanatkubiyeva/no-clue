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
