globalThis.CircuitLab = (() => {
  "use strict";
  const {kinds,pins,position,insert,examples,parts,solve}=DC22;
  const $=id=>document.getElementById(id);
  const magnitude=n=>Math.abs(n)<1e-12?0:+n.toPrecision(6);
  const num=n=>String(magnitude(n)).replace(/^-/,"−");
  const V=n=>n==null?"—":num(n)+" V";
  const I=n=>n==null?"—":num(1000*n)+" mA";
  const P=n=>n==null?"—":num(1000*n)+" mW";
  const signed=xs=>xs.map((x,k)=>(x.n<0?(k?" − ":"−"):(k?" + ":""))+x.label).join("")||"0";
  const pair=e=>e.a+" → "+e.b;
  const desc=e=>e.kind==="V"?V(e.value):e.kind==="R"?num(e.value)+" Ω":e.kind==="S"?(e.open?"Open":"Closed"):"Wire";
  const coord=p=>{const [x,y]=position(p);return [61+x*155,53+y*110];};
  const colors={W:"#73e5cf",S:"#a7e789",R:"#ffd082",V:"#96bcff"};
  const icon={
    W:'<path d="M3 17H8L16 7H21"/><circle cx="3" cy="17" r="2"/><circle cx="21" cy="7" r="2"/>',
    R:'<path d="M1 12H4L6 7 10 17 14 7 18 17 20 12H23"/>',
    V:'<path d="M2 12H10M10 3V21M15 7V17M15 12H22M3 5H7M5 3V7"/>',
    S:'<path d="M1 15H5M6 14L17 7M19 15H23"/><circle cx="6" cy="15" r="1.6"/><circle cx="18" cy="15" r="1.6"/>',
    probe:'<circle cx="12" cy="12" r="9"/><path d="M8 8L12 17 16 8"/>',
    select:'<path d="M5 3L20 13 13 14 9 21Z"/>'
  };
  const glyph=k=>`<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${icon[k]}</svg>`;
  function board(edges,{picked=-1,first,red,black,highlight,marked=[],mini=false,flow=true,solution,showV=false}={}){
    const bg="#0c192a",wire="#70e2ce";
    const text=(x,y,s,color,size=14)=>`<text x="${x}" y="${y}" fill="${color}" font-size="${size}" font-weight="600" text-anchor="middle" stroke="${bg}" stroke-width="4" paint-order="stroke">${s}</text>`;
    const control=(key,name)=>mini?"":`role="button" tabindex="0" aria-label="${name}" ${key}`;
    let traces="",labels="";
    for(const e of edges){
      const [x,y]=coord(e.a),[u,v]=coord(e.b), vertical=x===u;
      const length=vertical?110:155, angle=vertical?(v>y?90:-90):(u>x?0:180);
      const offset = x>600 ? -52 : 52;
      const selected=e.i===picked&&!highlight,lit=highlight?.includes(e.i);
      const color=colors[e.kind], dim=highlight&&!lit?"0.32":"1", center=length/2;
      let shape="",gap=0;
      if(e.kind==="R"){
        gap=28;
        shape='<path d="M-28 0h4l4 -10 8 20 8 -20 8 20 8 -20 8 20 4 -10h4"/>';
      }else if(e.kind==="V"){
        gap=6;
        shape='<path d="M-6 -18V18 M6 -9V9 M-23 -16h10m-5 -5v10m31 -5h10"/>';
      }else if(e.kind==="S"){
        gap=21;
        shape=`<circle cx="-21" r="4" fill="${bg}"/><circle cx="21" r="4" fill="${bg}"/><path d="M-17 0L17 ${e.open?-22:0}"/>`;
      }
      const pointer=flow && e.current!=null && Math.abs(e.current)>1e-12 && !e.open ?
        `<path transform="translate(${e.kind==="W"?0:vertical?-34:-48} 0) scale(${e.current>0?1:-1} 1)" d="M-5 -5L5 0 -5 5Z" fill="#fff" stroke="#0c192a" stroke-width="1"/>`:"";
      traces+=`<g ${control('data-edge="'+e.i+'"',e.name+" "+kinds[e.kind]+" "+pair(e)+" "+desc(e))} opacity="${dim}" transform="translate(${(x+u)/2} ${(y+v)/2})">
        <title>${e.name} · ${desc(e)} · ${pair(e)} · ${I(e.current)}</title>
        <g transform="rotate(${angle})" fill="none" stroke-linecap="round" stroke-linejoin="round">
          <path d="M${-center+14} 0H${center-14}" stroke="${lit?"#45e9cc44":selected?"#ffd18629":"transparent"}" stroke-width="34" class="dcHit"/>
          <path d="M${-center} 0H${-gap}M${gap} 0H${center}" stroke="${wire}" stroke-width="3.5"/>
          <g stroke="${color}" stroke-width="3.4">${shape}</g>${pointer}
        </g>
        ${e.kind!=="W"?text(vertical?offset:0,vertical?-4:e.open?-30:-22,e.name,color,mini?19:15)+text(vertical?offset:0,vertical?15:29,desc(e),"#f0f5ff",mini?18:14):""}
      </g>`;
    }
    for(const pin of pins){
      const [x,y]=coord(pin), taken=edges.some(e=>e.a===pin||e.b===pin);
      if(mini&&!taken)continue;
      const volt=solution?.volts[pin];
      const ring=first===pin?"#ffdf7b":red===pin?"#ff8088":black===pin?"#a8bfff":marked.includes(pin)?"#8affde":null;
      labels+=`<g transform="translate(${x} ${y})" ${control('data-pin="'+pin+'"',"Pin "+pin+(volt!=null?" "+V(volt):""))}>
        <title>${pin}${volt==null?"":" · "+V(volt)}</title>
        <circle r="33" fill="transparent"/><circle r="${ring?17:14}" fill="${taken?"#153446":"#0f2135"}" stroke-width="${ring?3:1.6}" stroke="${ring|| (taken?"#6ecfc3":"#39516d")}" class="dcSocket"/>
        <text text-anchor="middle" y="5" font-size="14" font-weight="700" fill="${ring||(taken?"#dcfff7":"#98aecb")}">${pin}</text>
        ${showV&&volt!=null?text(-32,-20,V(volt),"#b6d9ff",13):""}
      </g>`;
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 756 434" aria-label="DC circuit board" role="group" font-family="Inter, Arial, sans-serif">
      <defs><pattern id="dots22" width="15.5" height="13.75" x="14.5" y="11.75" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="0.95" fill="#384f68"/></pattern></defs>
      <rect width="756" height="434" fill="${bg}" rx="11"/><rect width="756" height="434" fill="url(#dots22)" rx="11"/>${traces}${labels}</svg>`;
  }

  function variable(e){return "I("+e.name+")";}
  function equation(row,vars){
    const terms=[];
    vars.forEach((e,i)=>{
      const n=magnitude(row[i]);
      if(n)terms.push({n,label:(Math.abs(n)===1?"":num(Math.abs(n))+" × ")+variable(e)});
    });
    return signed(terms)+" = "+num(row.at(-1));
  }
  function sumValues(terms,key,factor){
    return signed(terms.map(({e,sign})=>{
      const n=magnitude(e[key]*sign*factor);
      return {n,label:num(Math.abs(n))};
    }));
  }
  const symbols=terms=>signed(terms.map(({e,sign})=>({n:sign,label:variable(e)})));
  function lawText(item,isLoop){
    if(isLoop){
      const drops=item.steps.filter(t=>!t.e.link);
      const names=signed(drops.map(({e,sign})=>({n:sign,label:e.kind==="V"?V(e.value):num(e.value)+" × "+variable(e)})));
      return `<b>${item.route.join(" → ")}</b>
        <p>Walk the marked loop. Add each drop in the direction of travel. Crossing a battery from − to + counts as a rise.</p>
        <div class="dcEquation">${names} = 0</div>
        <p>Use V = I × R, with current in amperes. Ideal wires and closed switches drop zero volts.</p>
        <div class="dcEquation">${sumValues(drops,"drop",1)} ≈ ${num(item.error)} V</div>`;
    }
    return `<b>One electrical node · ${item.members.join(", ")}</b>
      <p>Ideal wires and closed switches join these pins. Count outward reference currents as positive and inward ones as negative.</p>
      <div class="dcEquation">${symbols(item.terms)} = 0</div>
      <p>Substitute the signed currents. A negative current actually travels opposite to its reference arrow.</p>
      <div class="dcEquation">${sumValues(item.terms,"current",1000)} ≈ ${num(1000*item.error)} mA</div>`;
  }
  function rowStep(s){
    const row="Row "+(s.row+1),other="row "+(s.by+1);
    return s.op==="swap"?`Swap ${other} with ${row.toLowerCase()} for a pivot.`:
      s.op==="scale"?`Divide ${row.toLowerCase()} by ${num(s.factor)} to make the pivot 1.`:
      `${row} ← ${row.toLowerCase()} − (${num(s.factor)}) × ${other}. This removes a current from the equation.`;
  }
  const outputTable=d=>d.edges.map(e=>[e.name,desc(e),pair(e),V(e.drop),I(e.current),P(e.power)]);
  const headings=["Part","Setting","Reference","Drop","Current","Power"];
  function report(d,table){
    const nodes=d.groups.filter(g=>g.terms.length);
    return `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
      <title>MathVerse 24 · DC circuit report</title><style>body{max-width:850px;margin:auto;padding:24px;color:#152942;font:16px/1.5 system-ui}h2{color:#066760}svg{display:block;max-width:650px;margin:auto}table{width:100%;border-collapse:collapse}td,th{text-align:left;padding:6px;border-bottom:1px solid #ccd5de;font-size:13px}.dcEquation{color:#036760;font-weight:bold}section,tr{break-inside:avoid}.table20{overflow:auto}@media print{svg{width:75%}body{font-size:12px}}</style>
      <body><h1>DC circuit report</h1><p>MathVerse 24 · Ideal steady-state model · ${new Date().toLocaleDateString()}</p>
      ${board(d.edges,{mini:true})}
      <p>White arrows show conventional current. The table uses signed references. Positive power is absorbed. A dash indicates no common voltage reference.</p>
      ${table(headings,outputTable(d))}<h2>1. Kirchhoff’s current law</h2>
      ${nodes.map(g=>"<section>"+lawText(g,false)+"</section>").join("")||"No active junction equations."}
      <h2>2. Kirchhoff’s voltage law</h2>
      ${d.loops.map(l=>"<section>"+lawText(l,true)+"</section>").join("")||"No closed conducting loop."}
      <h2>3. Solve for branch currents</h2><p>Use amperes, ohms and volts. Omit one redundant node equation per connected network.</p>
      <ol>${d.matrix.map(row=>"<li>"+equation(row,d.vars)+"</li>").join("")}</ol>
      ${d.history.map((s,k)=>`<p>${k+1}. ${rowStep(s)}<br>${equation(s.eq,d.vars)}</p>`).join("")}
      <h2>4. Verify the power balance</h2><p>Resistor dissipation ${P(d.loss)}. Net signed power ${P(d.powerError)}.</p>
      <p>Displayed values are rounded. The solver uses unrounded values. These calculations describe ideal DC components.</p></body></html>`;
  }
  function feature(A){
    let closed=true;
    const container=$("featured22");
    function draw(){
      const rows=examples[0].rows.map(r=>r[0]==="S"?[...r.slice(0,3),+closed]:r);
      const d=solve(rows);
      container.innerHTML=`<div><div class="over20">Interactive experiment &nbsp; / &nbsp; 01</div>
        <h2>Follow the current</h2>
        <p>Predict the current through R1. Toggle the switch to test your prediction.</p>
        <div class="dcStats"><span>Battery current <strong>${I(-d.vars[0].current)}</strong></span><span>Switch S1 <strong>${closed?"Closed":"Open"}</strong></span></div>
        <div class="dcRow">${A.btn("go:circuit-lab?state="+encodeURIComponent(JSON.stringify({circuit:JSON.stringify(rows)})),"Open circuit lab","","primary")}
        <button class="mvb" type="button" id="toggleHero22">${closed?"Open":"Close"} switch</button></div></div>
        <div class="dcPreview"><div class="scope23"><b>DC</b> &nbsp; Mixed network &nbsp; / &nbsp; 12 V</div>${board(d.edges,{mini:true})}</div>`;
      $("toggleHero22").onclick=()=>{closed=!closed;draw();$("toggleHero22").focus({preventScroll:true});};
    }
    draw();
  }

  function open(A,table){
    const state=A.state().v;
    let rows=examples[0].rows, selected=1, tool="select", first=null, red="H",black="M";
    let active="kcl", step=0, groupIndex=0, loopIndex=0, zoom=false,showV=false,flow=true;
    let model, edges=[],error="",initialNote="",highlight=null,marked=[];
    const undo=[],redo=[];
    function decode(text){
      const list=JSON.parse(text);
      parts(list);
      return list;
    }
    if(typeof state.circuit==="string"){
      try{rows=decode(state.circuit);}catch{initialNote="Invalid circuit link. Loaded the mixed example.";}
    }
    selected=Math.max(0,rows.findIndex(e=>e[0]==="R"));
    if(!rows.length)selected=-1;
    const tools={select:"Select",W:"Wire",R:"Resistor",V:"Battery",S:"Switch",probe:"Probe"};
    const btn=(id,text,cls="")=>`<button type="button" id="${id}" class="mvb ${cls}">${text}</button>`;
    const pinOptions=pins.map(p=>"<option>"+p+"</option>").join("");
    const tabs={kcl:"1 · Junctions",kvl:"2 · Loops",solve:"3 · Solve",check:"4 · Verify"};
    const root=$("stage20");
    root.innerHTML=`<div id="dc22">
      <div class="dcTitle">
        <div><div class="over20">Electrical engineering &nbsp; / &nbsp; Direct current</div><h1>Circuit laboratory</h1></div>
        <div class="dcRow"><select id="examples22" aria-label="Load an example"><option value="">Load example</option>${examples.map((x,i)=>`<option value="${i}">${x.name}</option>`).join("")}</select>
        ${btn("blank22","New circuit")}${btn("report22","Lab report","primary")}</div>
      </div>
      <div class="dcLayout">
        <section class="dcCard dcMain">
          <div class="dcTools" role="group" aria-label="Circuit tools">${Object.entries(tools).map(([k,t])=>`<button type="button" data-tool22="${k}">${glyph(k)}${t}</button>`).join("")}</div>
          <div id="help22" role="status"></div>
          <details id="pinPad23"><summary>Large pin controls · A–T</summary><p>Choose a tool above, then pick the same pins here as on the diagram.</p><div class="pins23">${pins.map(pin=>`<button class="mvb" data-socket="${pin}" aria-label="Pin ${pin}">${pin}</button>`).join("")}</div></details>
          <div id="window22"><div id="board22"></div></div>
          <div class="dcFoot"><div class="dcRow">${btn("undo22","Undo")}${btn("redo22","Redo")}${btn("zoom22","Enlarge")}</div>
          <div class="dcRow"><label><input type="checkbox" id="flow22" checked> Flow arrows</label><label><input type="checkbox" id="volts22"> Pin volts</label></div></div>
          <div id="status22" role="status"></div>
        </section>
        <div class="dcAside">
          <section class="dcCard dcMeter">
            <div class="over20">Live multimeter</div>
            <div class="dcScreen" aria-live="polite"><span>DC voltage</span><strong id="meterV22"></strong><span id="meterIName22">Current</span><strong id="meterI22"></strong></div>
            <div class="dcProbes"><label>Red (+)<select id="red22">${pinOptions}</select></label>
              <button id="swap22" aria-label="Swap voltage probes" class="mvb">⇄</button>
              <label>Black (−)<select id="black22">${pinOptions}</select></label>
            </div>
            <div id="probeMsg22"></div>
          </section>
          <section class="dcCard dcInspect">
            <div class="over20">Branch inspector</div>
            <select id="branch22" aria-label="Select a branch for current"></select>
            <div id="edit22"></div>
          </section>
        </div>
      </div>
      <section class="dcCard dcLesson">
        <div class="dcTop"><h2>Kirchhoff’s laws</h2><span id="counts22"></span></div>
        <div class="dcTabs" role="group" aria-label="Solution steps">${Object.entries(tabs).map(([k,t])=>`<button data-law22="${k}">${t}</button>`).join("")}</div>
        <div id="lesson22"></div>
      </section>
      <section class="dcCard">
        <div class="dcTop"><h2>Branch readings</h2>${btn("csv22","Export CSV")}</div>
        <p>Current is positive from the first pin to the second. A negative value means it flows the other way. A negative power means the part supplies energy.</p>
        <div id="readings22"></div>
      </section>
      <section class="dcCard">
        <h2>Build your own circuit</h2>
        <ol><li>Choose <b>New circuit</b>. Select <b>Battery</b> and tap F, then K. The first pin is positive.</li>
        <li>Choose <b>Resistor</b> and connect A to B. Use the inspector to set 300 Ω.</li>
        <li>Choose <b>Wire</b>. Connect F to A, B to L, then L to K. Each crossed pin becomes a junction.</li>
        <li>Select the resistor. A 12 V battery gives 40 mA. Double the resistance and predict the new current. Tap <b>Probe</b> and pick two pins for the voltage difference.</li></ol>
        <p>These are ideal steady-state DC calculations. The voltmeter draws no current. The current display reads the selected branch without altering its resistance. Each separate network has its own zero reference. Use the bookmark in the top bar to save a circuit in this browser.</p>
        <div class="dcRow">${btn("export22","Save circuit file")}${btn("import22","Load circuit file")}<input type="file" accept=".json" hidden id="file22"></div>
        <div role="status" id="fileMsg22"></div>
      </section></div>`;
    const lab=$("dc22");
    function help(msg){
      const tips={select:"Select any part to edit it and read its current. Pick a tool to build.",
        W:"Pick two pins in one row or column. Wires connect every pin in between.",
        V:"Select the positive pin, then a neighboring negative pin. Starts at 12 V.",
        S:"Pick two neighboring pins. Select the switch to open or close it.",
        R:"Pick two neighboring pins. Change the resistance in the inspector.",
        probe:"Pick the red (+) pin first, then the black (−) pin."};
      $("help22").textContent=msg || (first?first+" selected. Pick the second pin or tap "+first+" to cancel.":tips[tool]);
    }
    function renderBoard(){
      $("board22").innerHTML=board(edges,{picked:selected,first,red,black,highlight,marked,flow,showV,solution:model});
    }
    function meter(){
      $("red22").value=red;$("black22").value=black;
      const reading=model?.voltage(red,black);
      $("meterV22").textContent=V(reading);
      const e=edges[selected];
      $("meterIName22").textContent=e?e.name+" · "+pair(e):"Branch current";
      $("meterI22").textContent=I(e?.current);
      $("probeMsg22").textContent=error?"Fix the circuit to read the meters.":reading==null?
        "Choose two connected pins on the same network.":`V(${red}) − V(${black}) = ${V(reading)}`;
    }
    function inspector(){
      const e=edges[selected],sel=$("branch22");
      sel.disabled=!edges.length;
      sel.innerHTML=edges.length?edges.map(t=>`<option value="${t.i}">${t.name} · ${kinds[t.kind]} · ${pair(t)}</option>`).join(""):"<option>No branches</option>";
      sel.value=selected;
      if(!e){$("edit22").innerHTML="<p>Choose a component above the board and pick two adjacent pins.</p>";return;}
      const adjustable=e.kind==="R"||e.kind==="V", isR=e.kind==="R";
      $("edit22").innerHTML=`${adjustable?`<label for="value22">${isR?"Resistance (Ω)":"Voltage (V)"}</label>
        <div class="dcRow"><input id="value22" type="text" inputmode="decimal" maxlength="24" value="${e.value}">${btn("apply22","Apply")}</div>
        <input type="range" id="range22" aria-label="${isR?"Resistance, logarithmic scale":"Battery voltage"}" min="${isR?0:0.1}" max="${isR?6:100}" step="${isR?0.001:0.1}" value="${isR?Math.log10(e.value):e.value}">
        <small>${isR?"1 Ω to 1 MΩ · logarithmic slider":"0.1 to 100 V · first pin is positive"}</small>`:
        e.kind==="S"?btn("switch22",e.open?"Close switch":"Open switch","primary"):"<p>Ideal wire · zero resistance</p>"}
        <div id="editMsg22" role="alert"></div>
        <div class="dcRow">${btn("flip22",e.kind==="V"?"Flip polarity":"Reverse reference")}${btn("remove22","Remove")}</div>`;
      $("flip22").onclick=()=>replace([e.kind,e.b,e.a,rows[selected][3]]);
      $("remove22").onclick=()=>commit(rows.filter((_,k)=>k!==selected),Math.min(selected,rows.length-2));
      if($("switch22"))$("switch22").onclick=()=>replace(["S",e.a,e.b,+e.open]);
      if(!adjustable)return;
      const field=$("value22");
      function apply(){
        const value=Experiments.parseNumber(field.value);
        if(!Number.isFinite(value)||(isR?(value<1||value>1e6):(value<.1||value>100))){
          $("editMsg22").textContent=isR?"Enter 1 to 1,000,000 in ohms.":"Enter 0.1 to 100 in volts.";
          return;
        }
        replace([e.kind,e.a,e.b,value]);
      }
      field.onkeydown=ev=>{if(ev.key==="Enter")apply();};
      $("apply22").onclick=apply;
      let started=false;
      $("range22").oninput=ev=>{
        if(!started){push();started=true;}
        const v=isR?+Math.pow(10,+ev.target.value).toPrecision(4):+ev.target.value;
        field.value=v;
        $("editMsg22").textContent="";
        rows=rows.map((r,k)=>k===selected?[e.kind,e.a,e.b,v]:r);
        resetLesson(); render(true);
      };
      $("range22").onchange=()=>{started=false;};
    }
    function resetLesson(){
      groupIndex=0;loopIndex=0;step=0;marked=[];highlight=null;
    }
    function lesson(){
      const host=$("lesson22");
      for(const b of lab.querySelectorAll("[data-law22]"))b.setAttribute("aria-pressed",String(b.dataset.law22===active));
      $("counts22").textContent="";
      if(!model||!model.vars.length){
        host.textContent=error||"Add a battery and a resistor. Close the path with wires to start a calculation.";
        return;
      }
      const d=model;
      const groups=d.groups.filter(g=>g.terms.length).sort((a,b)=>b.terms.length-a.terms.length);
      $("counts22").textContent=`${groups.length} electrical node${groups.length===1?"":"s"} · ${d.loops.length} independent loop${d.loops.length===1?"":"s"}`;
      const next=(key,name)=>`<button class="mvb primary" data-next22="${key}">${name}</button>`;
      if(active==="kcl"||active==="kvl"){
        const loop=active==="kvl", items=loop?d.loops:groups, index=loop?loopIndex:groupIndex, item=items[index];
        if(!item){
          host.innerHTML="<p>No closed conducting loop. Close a switch or complete the return path to the battery. Current through an open switch is zero.</p>"+next("solve","Solve the equations");
        }else{
          const options=items.map((o,k)=>`<option value="${k}" ${k===index?"selected":""}>${loop?"Loop "+(k+1)+" · "+o.route.join(" → "):"Node "+o.members.join(", ")}</option>`).join("");
          host.innerHTML=`<div class="dcLaw"><div>
            <h3>${loop?"KVL · Voltage around a loop":"KCL · Current at a junction"}</h3>
            <p>${loop?"A complete trip returns to the starting potential. The signed voltage drops add to zero.":"Charge does not accumulate at a junction. The total current entering equals the total leaving."}</p>
            <select id="pickLaw22" aria-label="${loop?"Choose loop":"Choose junction"}">${options}</select>
            <div class="dcRow">${btn("trace22","Trace on board")}${loop?next("solve","Solve the equations"):next("kvl","Explore voltage")}</div>
          </div><div>${lawText(item,loop)}</div></div>`;
          $("pickLaw22").onchange=e=>{
            if(loop)loopIndex=+e.target.value;else groupIndex=+e.target.value;
            highlight=null;marked=[];lesson();renderBoard();
          };
          $("trace22").onclick=()=>{
            marked=loop?item.route:item.members;
            highlight=loop?item.steps.map(t=>t.e.i):edges.filter(e=>!e.open&&(marked.includes(e.a)||marked.includes(e.b))).map(e=>e.i);
            renderBoard();help("Highlighted on the board. Select any tool or part to clear the trace.");
            $("window22").scrollIntoView({block:"center"});
          };
        }
      }else if(active==="solve"){
        const s=d.history[step], inputs=d.matrix.map((row,i)=>`<li>${equation(row,d.vars)}</li>`).join("");
        const junctionCount=d.matrix.length-d.loops.length;
        host.innerHTML=`<div class="dcLaw"><div><h3>Build the equations</h3>
          <p>Use one unknown current per battery and resistor. Combine joined pins and omit one redundant KCL equation per connected network.</p>
          <p>${junctionCount} junction equations followed by ${d.loops.length} loop equations. Read currents in A and resistance in Ω.</p>
          <ol class="dcMath">${inputs}</ol></div><div>
          ${s?`<h3>Eliminate a variable · ${step+1} of ${d.history.length}</h3><p>${rowStep(s)}</p>
          <div class="dcEquation">Row ${s.row+1} · ${equation(s.eq,d.vars)}</div>`:"<h3>Currents isolated</h3>"}
          <details><summary>Show the current system</summary><ol class="dcMath">${systemAt(d,step).map(row=>`<li>${equation(row,d.vars)}</li>`).join("")}</ol></details>
          <div class="dcRow">${btn("prev22","Previous")}${btn("next22","Next step","primary")}${btn("last22","Final values")}</div>
          ${s?"":`<p>${d.vars.map(e=>variable(e)+" = "+I(e.current)).join(" · ")}</p>${next("check","Check power and signs")}`}</div></div>`;
        $("prev22").disabled=step===0;
        $("last22").disabled=$("next22").disabled=!s;
        $("prev22").onclick=()=>{step--;lesson();};
        $("next22").onclick=()=>{step++;lesson();};
        $("last22").onclick=()=>{step=d.history.length;lesson();};
      }else{
        const residual=Math.max(0,...d.loops.map(l=>Math.abs(l.error)));
        const source=d.vars.filter(e=>e.kind==="V");
        const dissipated=d.vars.filter(e=>e.kind==="R");
        const power=source.reduce((s,e)=>s-e.power,0);
        host.innerHTML=`<div class="dcLaw"><div><h3>Ohm’s law · V = IR</h3>
          <p>For each resistor, multiply the signed current in amperes by resistance in ohms.</p>
          ${dissipated.map(e=>`<div class="dcEquation">${e.name} · ${num(e.current)} × ${e.value} ≈ ${V(e.drop)}</div>`).join("")||"Add a resistor to check Ohm’s law."}</div>
          <div><h3>Conservation of energy</h3><p>Power is voltage drop times current. Subtract any power absorbed by a charging battery.</p>
          <div class="dcEquation">Net source output · ${P(power)}<br>Resistors · ${P(d.loss)}</div>
          <p>Largest loop imbalance ${V(residual)}. Largest junction imbalance ${I(Math.max(0,...groups.map(g=>Math.abs(g.error))))}. Displayed numbers are rounded.</p>
          <p>Reference pins at 0 V · ${d.refs.join(", ")}</p>${next("kcl","Review junctions")}</div></div>`;
      }
      host.querySelectorAll("[data-next22]").forEach(b=>b.onclick=()=>chooseLaw(b.dataset.next22));
    }
    function systemAt(d,k){
      const m=d.matrix.slice();
      for(const s of d.history.slice(0,k+1)){
        if(s.op==="swap")m[s.by]=m[s.row];
        m[s.row]=s.eq;
      }
      return m;
    }
    function chooseLaw(k){active=k;highlight=null;marked=[];renderBoard();lesson();help();}


    function render(keepInspector=false){
      state.circuit=JSON.stringify(rows);
      error="";model=null;
      try{model=solve(rows);edges=model.edges;}
      catch(e){error=e.message;edges=parts(rows);}
      const source=edges.some(e=>e.kind==="V");
      const status=$("status22");
      status.classList.toggle("problem22",!!error);
      status.textContent=error||(!rows.length?"Blank board · Try the guided build below.":!source?"No battery connected. Add a source to drive current.":!model.loops.length?"Open circuit · No closed path. Branch currents are zero.":
        `${model.loops.length} independent loop${model.loops.length===1?"":"s"} · Resistors dissipate ${P(model.loss)} · Reference ${model.refs.join(", ")} at 0 V`);
      $("report22").disabled=$("csv22").disabled=!model||!edges.length;
      $("undo22").disabled=!undo.length;$("redo22").disabled=!redo.length;
      $("readings22").innerHTML=model&&edges.length?table(headings,outputTable(model)):"";
      if(!keepInspector)inspector();
      meter();renderBoard();lesson();
    }
    function choose(k){
      tool=k; first=null;highlight=null;marked=[];
      lab.querySelectorAll("[data-tool22]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.tool22===tool)));
      help();renderBoard();
    }
    function push(){
      undo.push({rows,selected}); if(undo.length>80)undo.shift(); redo.length=0;
    }
    function commit(next,sel,history=true){
      parts(next);
      if(history)push();
      rows=next;selected=sel;
      first=null;resetLesson();help();render();
    }
    function replace(row){commit(rows.map((r,k)=>k===selected?row:r),selected);}
    function load(next){
      choose("select");
      const pos=next.length?Math.max(0,next.findIndex(e=>e[0]==="R")):-1;
      red=next[pos]?.[1]||"A";black=next[pos]?.[2]||"B";
      commit(next,pos);
    }
    function travel(from,to){
      if(!from.length)return;
      to.push({rows,selected});
      const entry=from.pop();
      commit(entry.rows,entry.selected,false);
    }
    function select(index){
      selected=index;
      const e=edges[index];
      red=e.a;black=e.b;
      choose("select");inspector();meter();renderBoard();
    }
    function hit(pin){
      if(pin===first){first=null;help();renderBoard();return;}
      if(tool==="select"){choose("probe");}
      if(!first){
        first=pin;
        if(tool==="probe")red=pin;
        help();renderBoard();meter();return;
      }
      if(tool==="probe"){
        black=pin;first=null;meter();renderBoard();help();return;
      }
      try{
        const list=insert(rows,tool,first,pin,{R:100,V:12,S:1,W:0}[tool]);
        red=first;black=pin;
        commit(list,list.length-1);
      }catch(e){help(e.message+" Pick another pin or cancel the first.");}
    }
    function activate(ev){
      const el=ev.target.closest("[data-edge],[data-pin]");
      if(!el)return;
      if(el.dataset.pin)hit(el.dataset.pin);
      else select(+el.dataset.edge);
      if(ev.type==="keydown"){
        const q=el.dataset.pin?'[data-pin="'+el.dataset.pin+'"]':'[data-edge="'+el.dataset.edge+'"]';
        $("board22").querySelector(q)?.focus({preventScroll:true});
      }
    }
    $("pinPad23").onclick=e=>{const pin=e.target.closest("[data-socket]")?.dataset.socket;if(pin)hit(pin);};
    $("board22").onclick=activate;
    $("board22").onkeydown=e=>{
      if(e.key==="Enter"||e.key===" "){e.preventDefault();activate(e);}
      if(e.key==="Escape")choose("select");
    };
    lab.querySelectorAll("[data-tool22]").forEach(b=>b.onclick=()=>choose(b.dataset.tool22));
    lab.querySelectorAll("[data-law22]").forEach(b=>b.onclick=()=>chooseLaw(b.dataset.law22));
    $("branch22").onchange=e=>select(+e.target.value);
    $("undo22").onclick=()=>travel(undo,redo);
    $("redo22").onclick=()=>travel(redo,undo);
    $("blank22").onclick=()=>{load([]);choose("V");};
    $("examples22").onchange=e=>{
      if(e.target.value==="")return;
      const item=examples[+e.target.value];e.target.value="";
      load(item.rows);if(!item.rows.length)choose("V");
    };
    $("flow22").onchange=e=>{flow=e.target.checked;renderBoard();};
    $("volts22").onchange=e=>{showV=e.target.checked;renderBoard();};
    $("zoom22").onclick=()=>{
      zoom=!zoom;$("board22").classList.toggle("enlarge22",zoom);
      $("zoom22").textContent=zoom?"Fit board":"Enlarge";
    };
    function probes(a,b){red=a;black=b;first=null;meter();renderBoard();help();}
    $("swap22").onclick=()=>probes(black,red);
    $("red22").onchange=e=>probes(e.target.value,black);
    $("black22").onchange=e=>probes(red,e.target.value);
    function printReport(){if(model&&edges.length)A.download("MathVerse-DC-report.html",report(model,table),"text/html");}
    $("report22").onclick=printReport;
    $("csv22").onclick=()=>{
      if(!model)return;
      const fields=["Part","First pin","Second pin","Value","Unit","Voltage drop (V)","Current (A)","Power absorbed (W)"];
      const csv=model.edges.map(e=>[e.name,e.a,e.b,e.value,{R:"ohm",S:"1=closed",V:"V",W:"ohm"}[e.kind],e.drop,e.current,e.power].join(","));
      A.download("MathVerse-branches.csv",[fields.join(","),...csv].join("\r\n"),"text/csv");
    };
    $("export22").onclick=()=>A.download("MathVerse-circuit.json",JSON.stringify({format:"MathVerse DC 1",rows},null,2),"application/json");
    $("import22").onclick=()=>$("file22").click();
    $("file22").onchange=async e=>{
      const file=e.target.files[0];if(!file)return;
      e.target.value="";
      try{
        if(file.size>32000)throw Error();
        const data=JSON.parse(await file.text());
        if(data?.format!=="MathVerse DC 1")throw Error();
        const next=decode(JSON.stringify(data.rows));
        if(!lab.isConnected)return;
        load(next);
        $("fileMsg22").textContent="Circuit loaded.";
        lab.scrollIntoView({block:"start"});
      }catch{if(lab.isConnected)$("fileMsg22").textContent="Choose a valid MathVerse circuit JSON file under 32 KB.";}
    };
    if(rows.length){
      const e=rows[selected]; red=e[1];black=e[2];
    }
    render();choose("select");help(initialNote);
    return {printReport};
  }
  return {open,feature,board};
})();
