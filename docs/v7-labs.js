"use strict";
const hints7=['Follow the boundary in gold','','','Keys wrap from slot 9 to 0','Undirected • positive edge costs','Data stays on this device','Independent trials • fixed probability','Area between the two limits','Vertical lines show residuals','Counts per 10,000 people'];
function dataForm7(){
 const pairs=tab===38,hash=tab===33;
 const rows=pairs?regression(s.data).pts.map(p=>p.join(', ')).join('; '):s.data.join(', ');
 const help=hash?'2–10 integer keys from 0 to 999.':pairs?'Enter 2–50 pairs. Separate points with a semicolon or a new line.':'Enter 2–200 numbers. Separate with spaces or commas.';
 return '<form id="dataForm">'+field(pairs?'Points (x, y)':hash?'Keys':'Your data','<textarea id="dataset" maxlength="3000" rows="2">'+attr(rows)+'</textarea>')+'<div id="dataHelp" role="status">'+help+'</div><button class="aux">Apply data</button></form>';
}
function panel7(pre){
 const r=range,progress=r('t','Progress',0,100,.1,1,'%');
 const lab=(list,reads)=>section('',...list)+readings(...reads);
 if(tab<=32){
  const flux=tab===32;
  return lab([r('radius','Radius R',.5,3,.1,1),r('gain','Field strength a',-2,2,.1,1),tab===31?r('tilt','Tilt θ',0,90,1,0,'°'):'',progress,flux?'':sw('reverse','Reverse orientation')],flux?['Volume','Divergence','Surface flux','Volume integral']:['Disk area',tab===31?'Curl · normal':'Oriented curl','Circulation','Surface integral']);
 }
 if(isAlgorithm()){
  traceFrames=tab===33?hashSteps(s.data):shortestSteps(s);
  s.frame=clamp(s.frame,0,traceFrames.length-1);
  const nodes='ABCDEF'.split('');
  return section('',tab===33?dataForm7():field('Start',options('source',nodes))+field('Destination',options('targetNode',nodes))+r('weight','Cost C ↔ E',1,12,1,0))+
   section('Walkthrough',r('frame','Step',0,traceFrames.length-1,1,0),'<div class="steps"><button class="aux" id="prevStep">Previous</button><button class="aux" id="nextStep">Next step</button></div><div id="stepText" role="status"></div>')+
   (tab===33?readings('Keys stored','Collisions','Load factor'):readings('Settled','Distance to target','Shortest path'));
 }
 switch(tab){
 case 35:return lab([pre('Chart'),dataForm7(),s.p?'':r('bins','Bins',2,16,1,0),sw('sample','Sample variance')],['Count','Mean','Median','Q1 • Q3','Variance','Std. deviation']);
 case 36:return lab([r('n','Trials n',1,40,1,0),r('prob','Success probability',0,1,.01),r('k','Successes k',0,s.n,1,0)],['P(X = k)','P(X ≤ k)','P(X ≥ k)','Mean','Std. deviation']);
 case 37:return lab([r('mu','Mean μ',-10,10,.1,1),r('sigma','Std. deviation σ',.2,6,.1,1),r('low','Limit A',-25,25,.1,1),r('high','Limit B',-25,25,.1,1)],['Between limits','Left tail','Right tail','z(A) • z(B)']);
 case 38:return lab([dataForm7()],['Slope','Intercept','Pearson r','R²','Points']);
 case 39:return lab([r('prior','Prevalence P(A)',1,99,1,0,'%'),r('hit','P(+ | A)',1,100,1,0,'%'),r('falseHit','P(+ | not A)',0,100,1,0,'%')],['True positives','False positives','All positive','P(A | +)']);
 }
}
function parseData7(text,id){
 const parts=x=>x.trim().split(/[\s,]+/).map(t=>/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(t)?Number(t):NaN);
 const chunks=text.trim().split(/[;\n]+/).map(parts);
 const data=chunks.flat();
 if(data.some(x=>!Number.isFinite(x)||abs(x)>1e6))throw Error('Use decimal numbers between −1,000,000 and 1,000,000.');
 if(id===38){
  if(chunks.length<2||chunks.length>50||chunks.some(c=>c.length!==2))throw Error('Enter 2–50 points like 1,2; 2,4; 3,5.');
  if(new Set(chunks.map(p=>p[0])).size<2)throw Error('Use at least two different x values.');
 }else if(id===33){
  if(data.length<2||data.length>10||data.some(x=>x<0||x>999||!Number.isInteger(x)))throw Error('Enter 2–10 integers from 0 to 999.');
 }else if(data.length<2||data.length>200)throw Error('Enter 2–200 values.');
 return data;
}
function bind7(){
 if(isAlgorithm())bindExtended();
 for(const k of ['source','targetNode'])if($(k))$(k).onchange=()=>{s[k]=+$(k).value;s.frame=0;setRun(false);build()};
 if($('dataForm'))$('dataForm').onsubmit=e=>{
  e.preventDefault();
  try{s.data=parseData7($('dataset').value,tab);s.frame=0;s.t=100;setRun(false);build()}
  catch(err){$('dataHelp').textContent=err.message;$('dataHelp').style.color=gold}
 };
}
function change7(k){
 setRun(false);
 if(k==='weight'){
  traceFrames=shortestSteps(s);s.frame=0;$('frame').max=traceFrames.length-1;sync('frame');
 }
 if(tab===36&&k==='n'){s.k=min(s.k,s.n);$('k').max=s.n;sync('k')}
}
function begin7(){
 if(isAlgorithm())beginExtended();
 else if(s.t>=100)s.t=0;
}
function tick7(dt){
 if(isAlgorithm())return advanceExtended(dt);
 s.t=min(100,s.t+dt*(tab<=32?13:28));
 if(tab<=32)sync('t');
 if(s.t>=100)setRun(false);
}
function draw7(){
 if(tab<=32)theoremView();
 else if(isAlgorithm())traceView();
 else statsView();
}
function theoremView(){
 const b=labBox(),r=s.radius,a=s.gain,sg=s.reverse?-1:1,flux=tab===32;
 const v=theoremValues(tab,s),c=cos(v.tilt),d=sin(v.tilt);
 const k=b.size/(2*max(2.6,r*1.31))*s.zoom, angle=tab===30?0:s.az-.61,el=tab===30?PI/2:s.el;
 const P=(x,y,z=0)=>[b.x+k*(x*cos(angle)+y*sin(angle)),b.y+k*((x*sin(angle)-y*cos(angle))*sin(el)-z*cos(el))];
 const rim=t=>P(r*cos(t),r*sin(t)*c,r*sin(t)*d);
 const seq=(fn,end=TAU,n=120)=>Array.from({length:n+1},(_,i)=>fn(end*i/n));
 const progress=s.t/100;
 if(!flux){
  formula('F = a(−y, x, 0) &nbsp; · &nbsp; ∮ F · dr = '+(tab===30?(s.reverse?'−∬ 2a dA':'∬ 2a dA'):'∬ curl F · n dS'));
  poly(seq(rim),mint,2,mint+'24');
  for(let i=1;i<=4;i++)poly(seq(t=>P(r*i/5*cos(t),r*i/5*sin(t)*c,r*i/5*sin(t)*d)),mint+'45',1);
  for(let j=0;j<16;j++){
   const t=j*TAU/16;line(P(0,0),rim(t),mint+'36');
   for(const u of [.5,.91]){
    const x=u*r*cos(t),y=u*r*sin(t)*c,z=u*r*sin(t)*d;
    if(abs(a)*hypot(x,y)>.0001)arrow(P(x,y,z),P(x-.15*a*y,y+.15*a*x,z),blue,1.6,5);
   }
  }
  if(tab===31){
   const p=P(0,-sg*d*r,sg*c*r);arrow(P(0,0),p,lilac,2.6);label('n',p[0]+12,p[1],lilac,16);
  }
  const t=TAU*progress*sg;poly(seq(rim,t),gold,3);
  arrow(rim(t-.16*sg),rim(t),gold,3,10);dot(rim(t),4,gold,8);
  const sign=sg>0?'Positive':'Reversed';
  legend([[mint,'Disk'],[gold,sign+' path'],[blue,'Field']]);
 }else{
  formula('F = a(x, y, z) &nbsp; · &nbsp; ∯ F · n dS = ∭ 3a dV');
  dot(P(0,0),r*k,'#5ce9ce12');
  const point=(u,w,f=1)=>P(f*r*cos(u)*cos(w),f*r*sin(u)*cos(w),f*r*sin(w));
  for(let i=0;i<12;i++){
   const t=i*TAU/12;poly(seq(w=>point(t,w),TAU,64),mint+'4d',1);
   for(const w of [-1,-.5,0,.5,1]){
    if(i%2&&abs(w)>.8)continue;
    const p=point(t,w);
    if(a!==0)arrow(p,point(t,w,1+.14*a),a>0?gold:lilac,1.7,6);
    if(progress>0)dot(point(t,w,1+.14*a*progress),2.3,white7);
   }
  }
  for(let j=-4;j<=4;j++)poly(seq(u=>point(u,j*.31)),mint+'70',1);
  legend([[mint,'Closed surface'],[a<0?lilac:gold,a<0?'Inward field':a>0?'Outward field':'Zero field']]);
 }
 showRead(...[v.measure,v.density,v.boundary,v.inside].map(x=>fmt(x,5)));
}
const white7='#f2f7ff';
function traceView(){
 const f=traceFrames[s.frame],b=labBox();
 $('prevStep').disabled=!s.frame;$('nextStep').disabled=s.frame===traceFrames.length-1;
 $('stepText').textContent=f.msg;
 if(tab===33){
  formula('h(k) = k mod 10 &nbsp; · &nbsp; next = (i + 1) mod 10');
  const w=min(b.w/5.6,b.h/3.6,115);
  f.table.forEach((v,i)=>{
   const x=b.x+(i%5-2)*w,y=b.y+(i<5?-.74:.74)*w,c=i===f.index?gold:v==null?axisColor:mint;
   ctx.fillStyle=c+'20';ctx.strokeStyle=c;ctx.lineWidth=1.6;ctx.beginPath();ctx.roundRect(x-w*.43,y-w*.36,w*.86,w*.72,7);ctx.fill();ctx.stroke();
   label(i,x,y-w*.54,textColor,12);label(v??'–',x,y,c,min(w*.34,24));
  });
  const n=f.table.filter(v=>v!==null).length;showRead(n,f.collisions,fmt(n/10));legend([[mint,'Stored'],[gold,'Current slot']]);
 }else{
  formula('d(v) ← min(d(v), d(u) + w)');
  const w=min(b.w*.83,b.h*1.76),h=min(b.h*.64,w*.54);
  const pts=[[-.5,0],[-.24,-.5],[-.24,.5],[.24,-.5],[.24,.5],[.5,0]].map(([x,y])=>[b.x+x*w,b.y+y*h]);
  f.edges.forEach(([u,v,cost],j)=>{
   const x=pts[u],y=pts[v],path=f.path.includes(u)&&f.path.includes(v)&&abs(f.path.indexOf(u)-f.path.indexOf(v))===1;
   const col=path?mint:j===f.edge?gold:'#667da2';line(x,y,col,path?4:2);
   const mid=[(x[0]+y[0])/2,(x[1]+y[1])/2];dot(mid,10,'#10182a');label(cost,...mid,path||j===f.edge?col:white7,13);
  });
  pts.forEach((p,i)=>{
   const col=f.active===i?gold:f.done.includes(i)?mint:blue;
   dot(p,16,col);label(nodeLetter7(i),...p,'#0a1421',14);label(Number.isFinite(f.dist[i])?f.dist[i]:'∞',p[0],p[1]+(i===1||i===3?-26:27),white7,14);
  });
  showRead(f.done.length,Number.isFinite(f.dist[s.targetNode])?f.dist[s.targetNode]:'∞',f.path.map(nodeLetter7).join(' → ')||'—');
  legend([[mint,'Settled'],[gold,'Current'],[blue,'Unsettled']]);
 }
}
function statsView(){
 const b=labBox(),w=b.w*.92,h=b.h*.76,X=b.x-w/2,Y=b.y+h/2,t=s.t/100;
 const rect=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)};
 const num=x=>readable(x,3),pct=x=>fmt(100*x,3)+'%';
 const bars=(values,peak,color,name,skip=1)=>{
  const dx=w/values.length;
  line([X,Y],[X+w,Y],axisColor);
  values.forEach((v,i)=>{
   const height=h*v*t/peak,x=X+dx*i;
   rect(x+dx*.06,Y-height,dx*.88,height,color(i));
   if(i%skip===0){label(name(i),x+dx/2,Y+17,textColor,12);if(dx>42&&v>0)label(tab===35?v:fmt(v,3),x+dx/2,Y-height-11,white7,12)}
  });
 };
 if(tab===35){
  const z=statsData(s.data,s.sample),lo=z.a[0],hi=z.a.at(-1);
  showRead(z.n,num(z.mean),num(z.median),num(z.q1)+' • '+num(z.q3),num(z.variance),num(z.sd));
  if(!s.p){
   const bins=lo===hi?1:s.bins,dx=(hi-lo)/bins||1,a=Array(bins).fill(0);
   z.a.forEach(x=>a[min(bins-1,floor((x-lo)/dx))]++);
   formula('Bin width = '+num(dx)+' &nbsp; · &nbsp; Labels show lower edges');
   bars(a,max(...a),i=>i===a.indexOf(max(...a))?mint:blue,i=>num(lo+i*dx),ceil(54*bins/w));
   legend([[blue,'Count'],[mint,'First highest bin']]);
  }else{
   formula('IQR = Q₃ − Q₁ = '+num(z.q3-z.q1));
   const plot=v=>hi===lo?b.x:X+w*(v-lo)/(hi-lo),y=b.y;
   line([plot(lo),y],[plot(hi),y],mint,2);
   rect(plot(z.q1),y-h*.2*t,plot(z.q3)-plot(z.q1),h*.4*t,'#367ac7');
   [lo,z.q1,z.median,z.q3,hi].forEach((v,i)=>{
    const x=plot(v),c=i===2?gold:mint;
    line([x,y-h*.2],[x,y+h*.2],c,2);
    if(i===2||!i&&v!==z.median||i===4&&v!==z.median)label(num(v),x,y+h*(i===2?-.36:.36),c,13);
   });
   legend([[mint,'Min to max'],[blue,'Middle 50%'],[gold,'Median']]);
  }
 }else if(tab===36){
  const a=binomial(s.n,s.prob),sum=arr=>arr.reduce((v,x)=>v+x,0);
  formula('X ~ Bin('+s.n+', '+fmt(s.prob)+') &nbsp; · &nbsp; k = '+s.k);
  bars(a,max(...a),i=>i===s.k?gold:i<s.k?mint:blue,i=>i,ceil(32*a.length/w));
  showRead(pct(a[s.k]),pct(sum(a.slice(0,s.k+1))),pct(sum(a.slice(s.k))),num(s.n*s.prob),num(sqrt(s.n*s.prob*(1-s.prob))));
  legend([[mint,'Below k'],[gold,'Exactly k'],[blue,'Above k']]);
 }else if(tab===37){
  const z=x=>(x-s.mu)/s.sigma,A=z(s.low),B=z(s.high),a=min(A,B),u=max(A,B);
  formula('P('+fmt(min(s.low,s.high))+' ≤ X ≤ '+fmt(max(s.low,s.high))+')');
  const point=i=>[b.x+i*w/8,Y-h*exp(-i*i/2)];
  const curve=[];
  for(let i=-400;i<=400;i++){
   const v=i/100,p=point(v);curve.push(p);
   if(v>=a&&v<=a+(u-a)*t)line([p[0],Y],p,'#5ce9ce66',w/800+1);
  }
  poly(curve,mint,3);line([X,Y],[X+w,Y],axisColor);
  for(let i=-4;i<=4;i+=2)label(fmt(s.mu+i*s.sigma),point(i)[0],Y+18,textColor,13);
  for(const v of [A,B])if(abs(v)<=4)line([point(v)[0],Y],point(v),gold,2);
  showRead(pct(a>0?normalCDF(-a)-normalCDF(-u):normalCDF(u)-normalCDF(a)),pct(normalCDF(a)),pct(normalCDF(-u)),num(A)+' • '+num(B));
  legend([[mint,'Density • μ ± 4σ view'],[gold,'Limits']]);
 }else if(tab===38){
  const q=regression(s.data),lo=q.x.a[0],hi=q.x.a.at(-1),fit=x=>q.slope*x+q.intercept;
  const bottom=min(q.y.a[0],fit(lo),fit(hi)),top=max(q.y.a.at(-1),fit(lo),fit(hi));
  const point=(x,y)=>[X+(x-lo)*w/(hi-lo),Y-(top===bottom?h/2:(y-bottom)*h/(top-bottom))];
  formula('ŷ = '+num(q.slope)+'x '+(q.intercept<0?'− ':'+ ')+num(abs(q.intercept)));
  line([X,Y],[X+w,Y],axisColor);line([X,Y],[X,Y-h],axisColor);
  for(let i=0;i<=4;i++){
   label(num(lo+(hi-lo)*i/4),X+w*i/4,Y+17,textColor,12);
   if(top!==bottom||i===0)label(num(bottom+(top-bottom)*i/4),X-5,Y-h*(top===bottom?.5:i/4),textColor,11,'right');
  }
  const end=lo+t*(hi-lo);line(point(lo,fit(lo)),point(end,fit(end)),gold,2.6);
  for(const [x,y] of q.pts){line(point(x,y),point(x,fit(x)),lilac,1,[4,4]);dot(point(x,y),5,mint,4)}
  showRead(num(q.slope),num(q.intercept),num(q.r),num(q.r**2),q.pts.length);
  legend([[mint,'Data'],[gold,'Fit'],[lilac,'Residual']]);
 }else{
  const v=conditional(s),p=v.posterior;
  formula('P(A | +) = P(A ∩ +) / P(+)');
  for(const [i,x,y,c] of [[0,s.prior*100,v.yes,mint],[1,10000-s.prior*100,v.no,gold]]){
   const top=Y-h+i*h*.36;label((i?'Without A':'With A')+'   ·   '+y+' of '+x+' positive',X,top,white7,14,'left');
   rect(X,top+14,w,13,'#253651');rect(X,top+14,w*y/x*t,13,c);
  }
  label('Of all positives, '+pct(p)+' have A',b.x,Y-h*.23,mint,min(19,W/24));
  rect(X,Y-9,w,23,gold);rect(X,Y-9,w*p*t,23,mint);
  showRead(v.yes,v.no,v.yes+v.no,pct(p));legend([[mint,'True positive'],[gold,'False positive']]);
 }
}
