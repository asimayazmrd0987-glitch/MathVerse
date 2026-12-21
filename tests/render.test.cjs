// Canvas smoke test. The stub records invalid drawing coordinates and failures in each route.
// Use the browser checklist in CONTRIBUTING.md for visual checks and real input behavior.
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const read=file=>fs.readFileSync(path.join(__dirname,'..','docs',file),'utf8');
const noop=()=>{};
function createSession(){
  const drawing=new Proxy({
    createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),
    createLinearGradient:()=>({addColorStop:noop}),
    createRadialGradient:()=>({addColorStop:noop})
  },{get(obj,key){
    return obj[key]??((...args)=>{
      for(const v of args)if(typeof v==='number'&&!Number.isFinite(v))throw Error('Invalid '+key+' coordinate');
    });
  }});
  const elements=new Map();
  function make(){
    return {children:[],append(item){this.children.push(item)},getContext:()=>drawing,
      clientWidth:390,clientHeight:454,style:{setProperty:noop},dataset:{d:2,u:''},value:'1',
      classList:{contains:()=>false},setAttribute:noop,removeAttribute:noop,focus:noop,
      scrollIntoView:noop,addEventListener:noop,close:noop,showModal:noop};
  }
  function get(id){
    if(id==='menu')return null;
    if(!elements.has(id))elements.set(id,make());
    return elements.get(id);
  }
  const document={getElementById:get,createElement:make,querySelectorAll:()=>[],addEventListener:noop,
    fonts:{ready:{then:noop}},body:make()};
  const state=vm.createContext({document,window:{addEventListener:noop},location:{hash:''},innerWidth:1200,
    matchMedia:()=>({matches:false}),requestAnimationFrame:()=>1,setTimeout:noop,clearTimeout:noop});
  for(const [,file] of read('index.html').matchAll(/src="([^"]+\.js)"/g)){
    vm.runInContext(read(file),state,{filename:file});
  }
  return {run:script=>vm.runInContext(script,state),get};
}
test('Render all labs, both lesson languages and every extension preset with storage unavailable',()=>{
  const {run,get}=createSession();
  for(let id=0;id<40;id++){
    try{
      run('switchTab('+id+'); render();');
      assert.ok(get('title').textContent);
      for(const lang of ['en','ur']){
        run("language='"+lang+"'; study()");
        const html=get('article').innerHTML;
        assert.ok(html.includes('lang="'+lang+'"'));
        assert.doesNotMatch(html,/undefined|NaN/);
      }
      if(id<15)continue;
      const n=run('sets[tab].length');
      for(let p=0;p<n;p++){
        run('choose('+p+'); render(); play(); frame(1000); frame(1080); setRun(false);');
        const controls=get('panel').innerHTML;
        assert.doesNotMatch(controls,/undefined|NaN/);
        for(const [,key,min,max] of controls.matchAll(/type="range" id="(\w+)" min="([^"]+)" max="([^"]+)"/g)){
          const before=run('s.'+key);
          for(const value of [Number(min),Number(max),before]){
            run('s.'+key+'='+value+'; (tab>=30?change7:changeExtended)("'+key+'"); render();');
            for(const [,name] of controls.matchAll(/id="(read\d+)"/g)){
              const val=String(get(name).textContent);
              assert.doesNotMatch(val,/NaN|undefined|Infinity/);
            }
          }
        }
        if(id>=22&&id<=26||id===33||id===34)run('for(let j=0;j<traceFrames.length;j++){ s.frame=j; render() }');
      }
    }catch(error){throw new Error('Lab '+id+' failed. '+error.stack);}
  }
});
