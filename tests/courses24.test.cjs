const {test}=require("node:test");
const assert=require("node:assert/strict");
require("../docs/curriculum24.js");
require("../docs/courses24.js");
const {courses,topics,ids,correct,valid,parse}=Curriculum24;
test("Course inventory, level split and all 486 sample evaluations",()=>{
  assert.equal(courses.length,9);assert.equal(Object.keys(ids).length,54);
  for(const c of courses){
    assert.equal(c.items.length,6);
    assert.equal(c.items.filter(t=>t.ms).length,2);
    assert.equal(Courses24.cases[c.key].length,6);
    for(const t of c.items){
      assert.equal(ids[t.id],t);
      assert.ok(t.task.includes('{n}'),t.id);
      for(let i=1;i<=9;i++){
        const y=t.run(i);assert.ok(Number.isFinite(y));
        assert.ok(correct(+y.toFixed(3),y));
        const s=Courses24.substitution(t,i);
        assert.doesNotMatch(s,/undefined|NaN|Infinity/);
        assert.ok(correct(+s.split(' ≈ ')[1],y));
        assert.ok(Array.from({length:9},(_,j)=>j+1).filter(j=>!correct(t.run(j),y)).length>=2);
      }
    }
  }
});
test("Independent reference answers at input 3 across each course",()=>{
  const refs=[
    [6,1800,-1.5,2.25,.6,.25],[-.0625,Math.log(1.6),10/3,.25,27/256,13],
    [6,40.5*Math.PI,6*Math.PI*Math.SQRT2,108*Math.PI,6,2/3],
    [54,27,500*Math.log(4),10-10/Math.E,Math.sqrt(4.5),7],
    [3+Math.sqrt(3),2,4,3.2,Math.sqrt(10),1.2],
    [32,7,9,6,6,8/3],[16,1-Math.exp(-.6),9.8/3,5/12,4/3,.5],
    [6/11,Math.log(10/3),-1,3/4,Math.exp(1.5)/(1+Math.exp(1.5)),2],
    [4.4,6/7,17,3750,0,1/7]
  ];
  courses.forEach((c,i)=>c.items.forEach((t,j)=>assert.ok(Math.abs(t.run(3)-refs[i][j])<1e-10,t.id)));
});
test("Decimal and fraction grading rejects blank or ambiguous numeric input",()=>{
  for(const bad of ['', ' ', '1/0','/3','1/2/3','2.3,4','NaN','1e309','Infinity','3x','0xff'])assert.ok(!correct(parse(bad),0));
  assert.equal(parse('−1,25'),-1.25);assert.equal(parse(' 3 / 4 '),.75);
  assert.ok(!correct(.001,0));assert.ok(correct(parse('3e-4'),.0003));
});
test("Course backup validation and printable worksheets",()=>{
  assert.ok(valid({'topic-attention':{star:true,guided:true,note:'a',status:'review',variant:2}}));
  for(const r of [null,[],{x:{}},{'topic-attention':{note:'x'.repeat(1201)}},{'topic-attention':{variant:10}},{'topic-attention':{status:'fake'}}])assert.ok(!valid(r));
  for(const c of courses)for(const answers of [false,true]){
    let output;
    Courses24.worksheet(c,{esc:String,download:(id,html)=>output=html},answers);
    assert.equal(output.split('<section>').length,8);
    assert.equal(output.includes(Courses24.cases[c.key].at(-1)),answers);
    assert.doesNotMatch(output,/undefined|\{n\}|NaN/);
  }
});
