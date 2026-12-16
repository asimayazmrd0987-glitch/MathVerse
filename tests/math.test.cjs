// Run with node --test tests/math.test.cjs. No packages required.
const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync, existsSync } = require('node:fs');
const { join } = require('node:path');
const vm = require('node:vm');
const root = join(__dirname, '..', 'docs');
const read = name => readFileSync(join(root, name), 'utf8');
const sandbox = vm.createContext({paths:{}});
for(const file of ['math.js','models.js','extended-models.js','study.js','new-lessons.js','urdu.js']){
  vm.runInContext(read(file),sandbox,{filename:file});
}
const lib = vm.runInContext('({compile, surfaces, calculus, trajectory, integral, transform, endpoint, fourier, fourierShapes, riemann, taylor, tangentAt, partialModels, volume, oscillator, wave, circleMotion, limitModels, courses, lessons, routes, practice})',sandbox);
const {PI,abs,hypot}=Math;
function near(a,b,tol=1e-7){assert.ok(abs(a-b)<tol, a+' should be within '+tol+' of '+b)}
test('All lab routes have one course, one lesson and three answer choices',()=>{
  const ids=lib.courses.flatMap(course=>course[2]);
  assert.equal(new Set(ids).size,30);
  assert.equal(ids.length,30);
  assert.equal(new Set(lib.routes).size,30);
  for(const id of ids){
    assert.ok(lib.routes[id]);
    assert.equal(lib.lessons[id].length,3);
    const [example,question,answers,correct,reason]=lib.practice[id];
    assert.ok(example && question && reason && answers[correct]);
    assert.equal(new Set(answers).size,3);
  }
});
test('All HTML and CSS asset paths resolve from a project subdirectory',()=>{
  for(const [,file] of [...read('index.html').matchAll(/(?:href|src)="([^"]+)"/g),...read('style.css').matchAll(/url\((fonts\/[^)]+)\)/g)]){
    assert.ok(!file.startsWith('/') && !file.includes('://') && existsSync(join(root,file)),file);
  }
  for(const [,file] of read('index.html').matchAll(/src="([^"]+\.js)"/g)) new vm.Script(read(file));
});
test('Custom expressions and surface presets',()=>{
  for(const [,expr] of lib.surfaces) assert.ok(Number.isFinite(lib.compile(expr)(.5,1)));
  near(lib.compile('2sin(pi/2) + x^2 - y')(3,2),9);
  near(lib.compile('-x^2')(3,0),-9);
  near(lib.compile('2^3^2')(0,0),512);
  for(const invalid of ['alert(1)','x +','(','window.location','1/0'])assert.throws(()=>lib.compile(invalid));
});
test('Limit examples distinguish a jump from a removable hole',()=>{
  const h=1e-7;
  near(lib.limitModels[0][3](1+h),2,1e-6);
  assert.notEqual(lib.limitModels[1][3](h),lib.limitModels[1][3](-h));
  near(lib.limitModels[2][3](-h),1);
});
test('Slopes and antiderivatives match independent central differences',()=>{
  const h=1e-5;
  for(const [,,f,d,F] of lib.calculus) for(let x=-4;x<=4;x+=.25){
    near((f(x+h)-f(x-h))/(2*h),d(x));
    near((F(x+h)-F(x-h))/(2*h),f(x));
  }
});
test('Left, right and midpoint rules for a quadratic',()=>{
  near(lib.riemann(0,2,2,0).sum,.25);
  near(lib.riemann(0,2,2,1).sum,1.25);
  near(lib.riemann(0,2,100,.5).sum,2/3,.00002);
  near(lib.riemann(1,PI,8,.5).exact,2);
});
test('Maclaurin polynomials approach all three functions',()=>{
  near(lib.taylor(0,1,3),5/6);
  [Math.sin,Math.cos,Math.exp].forEach((f,i)=>near(lib.taylor(i,2,18),f(2)));
});
test('Tangent plane passes through its point with correct slopes',()=>{
  lib.partialModels.forEach(([, , f],i)=>{
    const h=.00001, {u,v,plane}=lib.tangentAt(i,1,2);
    near(plane(1,2),f(1,2));
    near(u,(f(1+h,2)-f(1-h,2))/(2*h));near(v,(f(1,2+h)-f(1,2-h))/(2*h));
  });
});
test('Midpoint boxes converge and integrate affine and bilinear roofs exactly',()=>{
  near(lib.volume(0,4,6).exact,256/12);
  const error=n=>abs(lib.volume(0,4,n).sum-256/12);
  near(error(6)/error(12),4);
  near(lib.volume(1,4,8).sum,32);near(lib.volume(2,4,8).sum,16);
});
test('Helix length, density and oriented work',()=>{
  const length=hypot(8*PI,4);
  near(lib.integral({p:0,field:0,t:100}),length);
  near(lib.integral({p:0,field:1,t:100}),length*1.5);
  [16,8,14].forEach((k,p)=>near(lib.integral({p,field:2,t:100}),k*PI));
});
test('All preset descent paths lower the loss',()=>{
  for(const p of [0,1,2])for(const rate of [.02,.18,.95,1]){
    const path=lib.trajectory({p,x:-3.5,y:1.6,rate});
    path.slice(1).forEach((row,j)=>assert.ok(row[2]<=path[j][2]));
    assert.ok(path.at(-1)[2]<.01);
  }
});
test('Fourier traces recover each preset outline',()=>{
  lib.fourierShapes.forEach(([,f,T=2*PI],i)=>{
    let total=0;
    for(let j=0;j<100;j++){
      const [x,y]=lib.endpoint(lib.fourier(i),j/100),[u,v]=f(j*T/100);
      total+=hypot(x-u,y-v);
    }
    assert.ok(total/100<.01);
  });
});
test('Rotation, scale and shear preserve the expected determinant',()=>{
  const [a,b,c,d]=lib.transform({entries:[1,.85,0,1],angle:43,sx:2,sy:3});near(a*d-b*c,6);
});
test('Spring energy is conserved over many times',()=>{
  for(let i=0;i<200;i++){
    const o=lib.oscillator(2,10,.7,i/10);near(o.pe+o.ke,2.45);near(2*o.acc,-10*o.x);
  }
});
test('Standing wave nodes and superposition',()=>{
  for(let t=0;t<5;t+=.125){
    near(lib.wave(.8,4,.5,2,t).sum,0);
    near(lib.wave(.8,4,.5,1,t).sum,1.6*Math.cos(PI*t));
  }
});
test('Circular velocity is perpendicular to acceleration',()=>{
  for(let t=0;t<10;t+=.1){
    const c=lib.circleMotion(2,5,t);near(c.vx*c.ax+c.vy*c.ay,0);
    near(c.acc,c.speed**2/2);near(hypot(c.x,c.y),2);
  }
});


const extra = vm.runInContext('({urdu,odeModel,tripleModel,circuit,wireB,refract,fieldMaps,flow,eigenState,lensState,electric,dotModel,traceFor,treeNodes,graphEdges,searchValues})',sandbox);
test('30 Urdu explanations each include an activity, worked example, quiz and reason',()=>{
  assert.equal(extra.urdu.length,30);
  for(const [theory,trial,example,q,options,key,why] of extra.urdu){
    for(const text of [theory,trial,example,q,why])assert.match(text,/[\u0600-\u06ff]/);
    assert.equal(new Set(options.split('|')).size,3);
    assert.ok(options.split('|')[key]);
  }
});
test('Euler convergence and exact solutions for growth, decay and logistic growth',()=>{
  for(let p=0;p<3;p++){
    const a=extra.odeModel(p,.55,1,4),b=extra.odeModel(p,.55,1,40);
    near(a.exact(0),1);
    near(a.approx(a.h),1+a.h*a.rhs(1));
    near((a.exact(2.00001)-a.exact(1.99999))/.00002,a.rhs(a.exact(2)));
    assert.ok(abs(b.approx(3)-a.exact(3))<abs(a.approx(3)-a.exact(3)));
  }
});
test('Triple integrals include partial fills, exact affine sums and convergent quadratic sums',()=>{
  for(const p of [0,1,2])near(extra.tripleModel(p,3,5,0).mass,0);
  near(extra.tripleModel(0,3,5,1).mass,27);
  near(extra.tripleModel(1,4,7,.5).mass,32);
  const a=extra.tripleModel(2,3,2,1),b=extra.tripleModel(2,3,4,1);
  near(a.exact,81);near(a.exact-a.mass,4*(b.exact-b.mass));
});
test('Resistance, current and power conservation in both ideal circuits',()=>{
  for(const p of [0,1]){
    const c=extra.circuit(p,9,15,30);
    near(c.R,p?10:45);
    near(c.power,c.i1*c.v1+c.i2*c.v2);
    if(p)near(c.i1+c.i2,c.I);else near(c.v1+c.v2,9);
  }
});
test('Wire field and the vector sum for two charges',()=>{
  near(extra.wireB(-4,4),20);near(extra.wireB(4,8),10);
  near(extra.wireB(0,4),0);
  near(extra.electric(0,2,0,0)[0],17.9751);
  for(const p of [1,2])near(hypot(...extra.electric(p,2,0,0)),0);
  assert.equal(extra.electric(1,2,1,0),null);
});
test('Snell law including critical angle and total reflection',()=>{
  near(extra.refract(1,1.5,30).out,19.471220634);
  const crit=extra.refract(1.5,1,0).critical;
  near(extra.refract(1.5,1,crit).out,90,1e-5);
  assert.equal(extra.refract(1.5,1,45).out,null);
});
test('Converging and diverging lenses, virtual image and infinity',()=>{
  const a=extra.lensState(0,10,30);
  near(a.i,15);near(a.m,-.5);
  near(extra.lensState(0,10,5).i,-10);
  assert.equal(extra.lensState(0,10,10).i,Infinity);
  near(extra.lensState(1,10,30).i,-7.5);
});
test('Vector field trajectories satisfy the differential equations',()=>{
  extra.fieldMaps.forEach(([a,b,c,d],p)=>{
    const at=t=>extra.flow(p,.8,2,3,t);
    const [x,y]=at(.5),left=at(.49999),right=at(.50001);
    near((right[0]-left[0])/.00002,.8*(a*x+b*y));
    near((right[1]-left[1])/.00002,.8*(c*x+d*y));
  });
});
test('Eigenvector, quarter turn and dot product cases',()=>{
  near(extra.eigenState(0,45).eigenvalue,3);
  near(extra.eigenState(0,135).eigenvalue,1);
  near(extra.eigenState(1,90).eigenvalue,.5);
  near(extra.eigenState(2,180).eigenvalue,1);
  for(let i=0;i<360;i++)assert.equal(extra.eigenState(3,i).eigenvalue,null);
  near(extra.dotModel(3,2,60).dot,3);near(extra.dotModel(2,3,90).dot,0);near(extra.dotModel(3,2,120).dot,-3);
});
test('All four sorts preserve their initial frame and sort repeated keys correctly',()=>{
  for(const values of [[8,3,6,1,9,4,2,7,5],[1,1,3,2],[3,2,1],[1,2,3]]){
    for(let p=0;p<4;p++){
      const history=extra.traceFor(22,{p,values});
      assert.deepEqual([...history[0].a],values);
      assert.deepEqual([...history.at(-1).a],[...values].sort((a,b)=>a-b));
      assert.ok(history.every((f,i)=>!i||f.comparisons>=history[i-1].comparisons));
    }
  }
});
test('Both searches report present and absent targets at every slider position',()=>{
  for(let p=0;p<2;p++)for(let target=1;target<=27;target++){
    const f=extra.traceFor(23,{p,target}).at(-1);
    assert.equal(f.i,extra.searchValues.indexOf(target));
    assert.equal(f.found,f.i>=0);
    assert.ok(f.count<=(p?11:4));
  }
});
test('Graph traversals visit every vertex once from all starting points',()=>{
  for(let p=0;p<2;p++)for(let origin=0;origin<8;origin++){
    const f=extra.traceFor(24,{p,origin}).at(-1);
    assert.equal(new Set(f.order).size,8);assert.equal(f.order[0],origin);
    assert.equal(f.tree.length,7);assert.equal(f.pending.length,0);
    if(origin===0)assert.equal(f.order.join(''),p?'01364257':'01234567');
  }
});
test('FIFO, LIFO and four binary tree visitation orders',()=>{
  assert.equal(extra.traceFor(25,{p:0}).at(-1).out.join(','),'34,42,15,25,12');
  assert.equal(extra.traceFor(25,{p:1}).at(-1).out.join(','),'12,25,34,15,42');
  ['2,4,6,8,10,12,14','8,4,2,6,12,10,14','2,6,4,10,14,12,8','8,4,12,2,6,10,14'].forEach((order,p)=>{
    assert.equal(extra.traceFor(26,{p}).at(-1).order.join(','),order);
  });
});
test('Vercel serves the app directory and standalone export embeds local scripts, icons and fonts',()=>{
  const fs=require('node:fs'),{execFileSync}=require('node:child_process');
  const out=fs.mkdtempSync(join(require('node:os').tmpdir(),'mathverse-'));
  try{
    assert.equal(JSON.parse(read('../vercel.json')).outputDirectory,'docs');
    const file=join(out,'edition.html');
    execFileSync(process.execPath,[join(root,'../tools/offline.cjs'),file]);
    const html=readFileSync(file,'utf8');
    assert.doesNotMatch(html,/(?:href|src)="(?!data:)|url\(fonts\//);
    assert.equal((html.match(/data:font\/woff;base64/g)||[]).length,4);
    for(const [,path] of read('index.html').matchAll(/src="([^"]+\.js)"/g))assert.ok(html.includes(read(path)));
    assert.ok(html.includes(read('fonts/noto-OFL.txt')));
  } finally { fs.rmSync(out,{recursive:true,force:true}); }
});


test('User arrays accept spaces, commas and duplicates but reject invalid or oversized lists',()=>{
  const parse=vm.runInContext('parseArray',sandbox);
  assert.deepEqual([...parse('3, 1, 2 2,99')],[3,1,2,2,99]);
  for(const v of ['','1','2, -5','2,0','100,1','4.5,6','NaN,3','2e1,3',Array(13).fill(1).join(',')])assert.equal(parse(v),null);
  assert.equal(vm.runInContext('urduTitles.length',sandbox),30);
});

