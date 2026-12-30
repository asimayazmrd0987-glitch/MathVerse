"use strict";
// Append-only IDs keep v6 bookmarks and completed questions valid.
const labs7 = [
 ["Green’s theorem","green",["Green’s Theorem"],{radius:2,gain:1,t:60,reverse:false}],
 ["Stokes’ theorem","stokes",["Stokes’ Theorem"],{radius:2,gain:1,t:60,tilt:30,reverse:false}],
 ["Divergence theorem","divergence",["Divergence Theorem"],{radius:2,gain:1,t:65,reverse:false}],
 ["Hash tables","hashing",["Linear Probing"],{data:[12,25,15,35,22,32],frame:0}],
 ["Shortest paths","dijkstra",["Dijkstra’s Algorithm"],{source:0,targetNode:5,weight:3,frame:0}],
 ["Descriptive statistics","statistics",["Histogram","Box Plot"],{data:[2,3,4,4,4,5,5,6,7,8,12],bins:7,sample:false,t:100}],
 ["Binomial distribution","binomial",["Binomial Distribution"],{n:12,prob:0.5,k:6,t:100}],
 ["Normal distribution","normal",["Normal Distribution"],{mu:0,sigma:1,low:-1,high:1,t:100}],
 ["Linear regression","regression",["Least Squares"],{data:[1,2,2,4,3,3,4,6,5,8,6,7,7,10],t:100}],
 ["Conditional probability","bayes",["Bayes’ Theorem"],{prior:20,hit:80,falseHit:10,t:100}]
];
for(const [name,route,titles,config] of labs7){
 additionalLabs.push([name,titles.map(t=>[t]),config]);
 routes.push(route);
}
courses[2][2].push(30,31,32);
courses[5][2].push(33,34);
courses.push(['Probability & stats','stats',[35,36,37,38,39]]);
function parseGraph(raw,mode='auto'){
 const value=raw.trim().toLowerCase().replace(/\*\*/g,'^').replace(/÷/g,'/').replace(/√/g,'sqrt').replace(/\s+/g,' ');
 if(!value || value.length>120)throw Error('Enter a formula such as f(x,y) = x² − y².');
 if(/^f\s*\(\s*x(\s*,\s*y)?\s*\)\s*=?$/.test(value))throw Error('Add a formula after the equals sign, for example f(x,y) = x² + y².');
 const pieces=value.split('=');
 const lhs=pieces.length===2?pieces.shift().replace(/\s/g,''):'';
 if(pieces.length!==1 || value.includes('=') && !['y','z','f(x)','f(x,y)'].includes(lhs))
  throw Error('Use y = … or z = … . Solve for y or z first.');
 const expr=pieces[0].trim();
 const dim=lhs?(['z','f(x,y)'].includes(lhs)?3:2):mode==='auto'?(expr.includes('y')?3:2):+mode;
 if(dim===2 && expr.includes('y'))throw Error('Use f(x,y) = … for a surface, or use only x for a curve.');
 if(/\d\s+\d|\d\.\d*\./.test(expr))throw Error('Check the numbers and decimal points.');
 const f=compile(expr);
 return {expr,dim,f,canonical:(dim===3?'f(x,y)':'f(x)')+' = '+expr};
}
// Keep a shifted curve in view without changing the units on either axis.
function curveCenter(f){
 const values=Array.from({length:81},(_,i)=>f(i/10-4)).filter(Number.isFinite);
 if(!values.length||min(...values)<=2&&max(...values)>=-2)return 0;
 const y=values.reduce((a,b)=>abs(a)<abs(b)?a:b);
 return abs(y)<1e7?y:0;
}
function initialSpan(f){
 for(const span of [4.5,9,15]){
  for(let i=-8;i<=8;i++)for(let j=-8;j<=8;j++)
   if(Number.isFinite(f(i*span/8,j*span/8)))return span;
 }
 return 4.5;
}
function slopeAt(f,x){
 const h=1e-5,m=(f(x)-f(x-h))/h,n=(f(x+h)-f(x))/h;
 return abs(m-n)<.001*(1+abs(m)+abs(n))?(m+n)/2:NaN;
}
function estimateArea(f,a,b){
 // Reject gaps and poorly converging estimates rather than integrating through poles.
 const integrate=n=>{
  let total=0;
  for(let i=0;i<=n;i++){
   const v=f(a+(b-a)*i/n);
   if(!Number.isFinite(v))return NaN;
   total+=v*(i===0||i===n?1:i%2?4:2);
  }
  return total*(b-a)/(3*n);
 };
 const x=integrate(256),y=integrate(512);
 return abs(x-y)<.0005*(1+abs(y))?y:NaN;
}
function theoremValues(id,q){
 const a=q.gain,r=q.radius,sg=q.reverse?-1:1;
 const tilt=id===31?q.tilt*PI/180:0;
 const measure=id===32?4*PI*r**3/3:PI*r*r;
 const density=id===32?3*a:sg*2*a*cos(tilt);
 // Independent midpoint samples on the rim (or constant normal flux on a sphere).
 let boundary=0;
 if(id===32) boundary=4*PI*r*r*(a*r);
 else for(let j=0;j<256;j++){
  const t=(j+.5)*TAU/256,x=r*cos(t),y=r*sin(t)*cos(tilt);
  boundary+=sg*a*(-y*(-r*sin(t))+x*r*cos(t)*cos(tilt))*TAU/256;
 }
 return {tilt,measure,density,boundary,inside:density*measure};
}
function hashSteps(data){
 const table=Array(10).fill(null),out=[];let collisions=0;
 const snap=(msg,index=-1)=>out.push({table:table.slice(),index,msg,collisions});
 snap('Ten empty slots. The starting slot is the key modulo 10.');
 for(const key of data){
  let i=key%10;
  snap(key+' mod 10 = '+i+'. Check slot '+i+'.',i);
  while(table[i]!=null && table[i]!==key){
   collisions++;snap('Collision with '+table[i]+'. Try slot '+((i+1)%10)+'.',i);
   i=(i+1)%10;
  }
  const repeat=table[i]===key;
  table[i]=key;snap(repeat?'Already present. Skip this key.':'Place '+key+' in slot '+i+'.',i);
 }
 return out;
}
const nodeLetter7=i=>'ABCDEF'[i];
function shortestSteps(q){
 const edges=[[0,1,4],[0,2,2],[1,2,1],[1,3,5],[2,4,q.weight],[3,4,2],[3,5,2],[4,5,6]];
 const dist=Array(6).fill(Infinity),parent=Array(6).fill(-1),done=new Set(),out=[];
 dist[q.source]=0;
 function snap(msg,active=-1,edge=-1){
  const path=[];
  if(done.has(q.targetNode))for(let i=q.targetNode;i>=0;i=parent[i])path.unshift(i);
  out.push({msg,active,edge,edges,path,dist:dist.slice(),done:[...done]});
 }
 snap('Start at '+nodeLetter7(q.source)+' with distance 0. All other distances are unknown.');
 while(done.size<6){
  let u=-1;
  for(let i=0;i<6;i++)if(!done.has(i)&&(u<0||dist[i]<dist[u]))u=i;
  done.add(u);snap('Settle '+nodeLetter7(u)+' at the smallest remaining distance, '+dist[u]+'.',u);
  if(u===q.targetNode)break;
  edges.forEach(([a,b,w],j)=>{
   if(a!==u&&b!==u)return;
   const v=a===u?b:a;
   if(done.has(v))return;
   const cand=dist[u]+w,better=cand<dist[v];
   if(better){dist[v]=cand;parent[v]=u}
   snap(nodeLetter7(u)+' → '+nodeLetter7(v)+': '+dist[u]+' + '+w+' = '+cand+(better?'. Update distance.':'. Keep earlier distance.'),v,j);
  });
 }
 return out;
}
function statsData(input,sample=false){
 const a=input.slice().sort((x,y)=>x-y),n=a.length,mean=a.reduce((x,y)=>x+y,0)/n;
 const quart=p=>{const h=(n-1)*p,i=floor(h);return a[i]+(h-i)*(a[ceil(h)]-a[i])};
 const variance=a.reduce((t,v)=>t+(v-mean)**2,0)/(n-Number(sample));
 return {a,n,mean,variance,sd:sqrt(variance),q1:quart(.25),median:quart(.5),q3:quart(.75)};
}
function binomial(n,p){
 let row=[1];
 for(let i=0;i<n;i++)row=Array.from({length:i+2},(_,j)=>(row[j]||0)*(1-p)+(row[j-1]||0)*p);
 return row;
}
function normalCDF(z){
 // Evaluate the small tail directly to avoid subtracting nearly equal numbers.
 const x=abs(z);
 if(x===0)return 0.5;
 if(x>39)return z<0?0:1;
 const density=exp(-x*x/2)/sqrt(TAU);
 let tail;
 if(x<2){
   let term=x,total=x;
   for(let i=1;i<=32;i++){term*=x*x/(2*i+1);total+=term;}
   tail=0.5-density*total;
 }else{
   let fraction=0;
   for(let i=112;i>0;i--)fraction=i/(x+fraction);
   tail=density/(x+fraction);
 }
 return z<0?tail:1-tail;
}
function regression(data){
 const pts=Array.from({length:data.length/2},(_,i)=>data.slice(i*2,i*2+2));
 const x=statsData(pts.map(v=>v[0])),y=statsData(pts.map(v=>v[1]));
 const cov=pts.reduce((v,[a,b])=>v+(a-x.mean)*(b-y.mean),0)/pts.length;
 const slope=cov/x.variance;
 return {pts,x,y,slope,intercept:y.mean-slope*x.mean,r:cov/(x.sd*y.sd)};
}
function conditional(q){
 const yes=q.prior*q.hit,no=(100-q.prior)*q.falseHit;
 return {yes,no,posterior:yes/(yes+no)};
}
