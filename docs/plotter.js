"use strict";
const eqInput=$('equation'), customIndex=calculus.length;
const graphExamples=['f(x,y) = x² - y²','f(x) = 2sin(x) + cos(3x)','z = sqrt(9-x²-y²)','y = x³ - 3x','f(x,y) = sin(sqrt(x²+y²)*3)','f(x) = 1/x','z = exp(-(x²+y²))','f(x) = abs(x)','f(x,y) = 6 - 3x - 2y'];
let recentGraphs=[];
try{recentGraphs=JSON.parse(localStorage.getItem('mv.recent')||'[]').filter(x=>typeof x==='string').slice(0,6)}catch{}
function issue(msg=''){
 $('issue').textContent=msg;$('issue').hidden=!msg;
 eqInput.setAttribute('aria-invalid',String(!!msg));
}
function activeEquation(){
 if(tab===0)return 'f(x,y) = '+s.expr;
 if(tab===1)return 'f(x) = '+calculus[s.p][1];
 return '';
}
function querySync(){
 eqInput.value=activeEquation();
 $('dimension').value='auto';
 $('shareEq').disabled=tab>1;
 issue();
}
function plotEquation(q,remember=true){
 setRun(false);
 const id=q.dim===3?0:1;
 if(id===0){
  fn=q.f;
  states[0]={...fresh(0),expr:q.expr,span:initialSpan(q.f),p:surfaces.findIndex(z=>z[1]===q.expr),pal:states[0].pal};
 }else{
  calculus[customIndex]=['Custom Curve',q.expr,q.f,x=>slopeAt(q.f,x)];
  states[1]={...fresh(1),p:customIndex,area:false,tangent:false,curveCenter:curveCenter(q.f)};
 }
 elapsed=0;
 switchTab(id);
 if(remember){
  recentGraphs=[q.canonical,...recentGraphs.filter(v=>v!==q.canonical)].slice(0,6);
  try{localStorage.setItem('mv.recent',JSON.stringify(recentGraphs))}catch{}
  try{history.pushState(null,'','#'+routes[id]+'?eq='+encodeURIComponent(q.canonical))}catch{}
 }
 eqInput.blur();
}
function plotFromURL(){
 const [route,query]=location.hash.slice(1).split('?');
 if(![routes[0],routes[1]].includes(route)||!query)return false;
 const text=new URLSearchParams(query).get('eq');
 if(!text)return false;
 try{plotEquation(parseGraph(text),false)}catch(err){switchTab(0);eqInput.value=text;issue(err.message)}
 return true;
}
$('quick').onsubmit=e=>{
 e.preventDefault();
 try{plotEquation(parseGraph(eqInput.value,$('dimension').value))}
 catch(err){issue(err.message);eqInput.focus()}
};
$('dimension').onchange=()=>{
 if($('dimension').value!=='auto')eqInput.value=eqInput.value.replace(/^[^=]*=/,'').trim();
 eqInput.focus();issue();
};
eqInput.oninput=()=>issue();
eqInput.onfocus=()=>eqInput.select();
$('clearEq').onclick=()=>{eqInput.value='';issue();eqInput.focus()};
$('ideas').onclick=()=>{
 setRun(false);closeMenu();
 $('dtitle').textContent='Plot a function';$('dtitle').setAttribute('lang','en');
 const links=list=>list.map(v=>'<button class="topic eqChoice">'+attr(v)+'</button>').join('');
 $('article').innerHTML='<p>Enter a curve or surface, then press Enter. With Auto, a bare expression containing y gives a surface. An explicit left side takes priority. Use radians and parentheses, e.g. sin(2x). For a circle or sphere, plot each half separately using ±sqrt, choosing one sign at a time.</p>'+
 (recentGraphs.length?'<div class="group">Recent on this device</div>'+links(recentGraphs)+'<button class="aux" id="forgetEq">Clear recent graphs</button>':'')+
 '<div class="group">Try an example</div>'+links(graphExamples)+'<p>Functions: sin, cos, tan, asin, acos, atan, sinh, cosh, tanh, sqrt, cbrt, abs, exp, ln, log (natural), log10. Constants: e, pi or π. Use ^ for powers. Separate factors with * when in doubt. Custom readings are numerical estimates.</p>';
 document.querySelectorAll('.eqChoice').forEach(b=>b.onclick=()=>{$('modal').close();eqInput.value=b.textContent;$('dimension').value='auto';$('quick').requestSubmit()});
 if($('forgetEq'))$('forgetEq').onclick=()=>{recentGraphs=[];try{localStorage.removeItem('mv.recent')}catch{}$('modal').close()};
 $('modal').showModal();$('modal').scrollTop=0;
};
$('shareEq').innerHTML=icon('link');
$('shareEq').onclick=async()=>{
 const url=location.href.split('#')[0]+'#'+routes[tab]+'?eq='+encodeURIComponent(activeEquation());
 const local=location.protocol==='file:';
 const text=local?activeEquation():url;
 try{await navigator.clipboard.writeText(text);notify(local?'Equation copied':'Equation link copied · initial settings')}
 catch{prompt('Copy this '+(local?'equation':'equation link'),text)}
};
function readable(x,d=5){
 if(!Number.isFinite(x))return '—';
 return x!==0&&(abs(x)>=1e7||abs(x)<10**-d)?x.toExponential(3):fmt(x,d);
}
function curvePlot(f){
 const v=f(s.x0),m=slopeAt(f,s.x0),area=estimateArea(f,s.a,s.b);
 formula('<span>f(x)</span> = '+attr(safeCurve()));
 const graph=[];let visible=false;
 const flush=()=>{if(graph.length>1){poly(graph,'#52e5fe22',8);poly(graph,'#6ee9ff',3)}graph.length=0};
 for(let i=0;i<=W;i++){
  const x=(i-cx)/unit,y=f(x),p=proj(x,y);
  if(!Number.isFinite(p[1])||abs(p[1])>H*5){flush();continue}
  if(graph.length&&abs(p[1]-graph.at(-1)[1])>H*.65)flush();
  if(s.area&&x>=min(s.a,s.b)&&x<=max(s.a,s.b))line([i,cy],p,y<0?'#b297ff60':'#5ce9ce60',1.05);
  if(p[1]>=0&&p[1]<=H)visible=true;
  graph.push(p);
 }
 flush();
 if(!visible)label("No curve in view. Pan or zoom out.",W/2,H*.4,gold,14);
 if(Number.isFinite(v)){
  if(s.tangent&&Number.isFinite(m))line(proj(s.x0-2*W/unit,v-2*m*W/unit),proj(s.x0+2*W/unit,v+2*m*W/unit),gold,2);
  dot(proj(s.x0,v),5,gold,7);
 }
 showRead(readable(v),readable(m),readable(area));
 legend([[mint,'Curve'],[gold,s.tangent?'Tangent point':'Sample point']]);
}
function safeCurve(){return calculus[customIndex][1]}
function numberControls(){
 for(const el of document.querySelectorAll('#panel input[type=range]')){
  const o=$('o'+el.id);
  if(!o)continue;
  o.title='Click to type a value';o.tabIndex=0;o.setAttribute('role','button');
  const edit=()=>{
   if(o.hidden)return;
   const input=document.createElement('input');
   input.type='number';input.className='direct';input.min=el.min;input.max=el.max;input.step=el.step;
   input.setAttribute('aria-label','Exact '+el.getAttribute('aria-label'));input.value=el.value;
   o.hidden=true;o.after(input);input.focus();input.select();
   let cancel=false;
   input.onkeydown=e=>{
    if(e.key==='Escape'){cancel=true;input.blur()}
    if(e.key==='Enter'){e.preventDefault();if(input.reportValidity())input.blur()}
   };
   input.onblur=()=>{
    if(!cancel&&input.value!==''&&input.checkValidity()){
     el.value=input.value;el.dispatchEvent(new Event('input'));
    }else if(!cancel)notify('Use '+el.min+' to '+el.max+' in steps of '+el.step);
    input.remove();o.hidden=false;
   };
  };
  o.onclick=e=>{e.preventDefault();edit()};
  o.onkeydown=e=>{if(e.key==='Enter'||e.code==='Space'){e.preventDefault();e.stopPropagation();edit()}};
 }
}

// Numeric evaluation uses exactly the same scale and phase as the mesh.
function pointPanel(){
 const box=(v,i)=>field(v,'<input id="coord'+i+'" required type="number" step="any" value="'+(s.mark?.[i]??0)+'">');
 return section('Evaluate a point','<form id="pointForm">'+box('x',0)+box('y',1)+'<button class="aux">Locate</button></form><div id="pointValue" role="status"></div>');
}
function bindPoint(){
 $('pointForm').onsubmit=e=>{
  e.preventDefault();
  setRun(false);probing=null;
  s.mark=[+$('coord0').value,+$('coord1').value];redraw();
 };
}
function pointView(){
 const node=$('pointValue');
 if(!s.mark){node.textContent='';return}
 const [x,y]=s.mark,z=s.amp*fn(x*s.freq+s.phase,y*s.freq);
 const p=proj(x,y,z);
 const valid=Number.isFinite(z),inView=valid&&max(abs(x),abs(y))<=s.span&&abs(z*zScale)<=6.2&&p[0]>=0&&p[0]<=W&&p[1]>=0&&p[1]<=H;
 const msg='f('+x+', '+y+') = '+(valid?readable(z,8):'undefined')+(valid&&!inView?' · outside view':'');
 if(node.textContent!==msg)node.textContent=msg;
 if(inView){dot(p,7,'white',7);dot(p,4,'#ff9e31')}
}
