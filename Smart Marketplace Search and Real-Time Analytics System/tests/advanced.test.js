const assert=require('node:assert/strict'),A=require('../src/advanced-engine.js'),S=require('../src/advanced-sessions.js');
let count=0;
for(const [id,title,,label,def,min,max] of S.defs){const r=S.run(id);assert.equal(r.pass,true,`${id}: ${title}`);assert.ok(r.tables.length>0||Object.keys(r.metrics).length>0);assert.ok(Number.isFinite(r.elapsedMs));if([13,14,15,16,18,20,21,23,26,27,28,29,30,31,33,35].includes(id)){for(const n of [min,max]){let r=S.run(id,{n,seed:2027});assert.equal(r.pass,true,`${id} ${label}=${n}`)}}console.log('PASS Session '+id+' '+title);count++}
const b=new A.Bloom(128,3);['a','b','c'].forEach(x=>b.add(x));assert.ok(['a','b','c'].every(x=>b.has(x)));
let h=new A.HLL(8),i=new A.HLL(8),j=new A.HLL(8);['a','b','c'].forEach(x=>h.add(x));['a','b'].forEach(x=>i.add(x));['b','c'].forEach(x=>j.add(x));assert.deepEqual(i.merge(j).r,h.r);assert.throws(()=>i.merge(new A.HLL(6)));
let c=new A.CMS(4,3);c.add('a',20);c.add('b',7);assert.ok(c.estimate('a')>=20);assert.throws(()=>c.add('a',-1));
let a=[{id:'a',v:[0,0]},{id:'b',v:[1,0]},{id:'c',v:[0,1]}],q=[0,0];assert.deepEqual(A.ids(A.kdSearch(A.kdBuild(a),q,2).best),['a','b']);assert.deepEqual(A.ids(A.ballSearch(A.ballBuild(a),q,2).best),['a','b']);
assert.deepEqual(A.ids(A.rrf([[{id:'a'},{id:'b'}],[{id:'b'}]])),['b','a']);assert.equal(A.metrics([{id:'b'},{id:'a'}],{a:3}).MRR,.5);
console.log(count+' session acceptance groups passed; additional primitive tests passed.');
