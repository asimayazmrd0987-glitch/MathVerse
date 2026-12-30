"use strict";
globalThis.Courses24=(()=>{
  const {courses,topics,ids,valid,correct,parse}=Curriculum24;
  const $=id=>document.getElementById(id);
  const group=t=>courses.find(c=>c.key===t.unit);
  const byGroup=g=>courses.find(c=>c.group===g);
  const home=c=>'course-'+c.key;
  const title=t=>t.ms?'MS':'Undergraduate';
  const pad=n=>String(n).padStart(2,'0');
  const fmt=v=>String(+v.toFixed(6));
  const task=(t,n)=>t.task.replaceAll('{n}',n);
  const workings={
    'topic-continuity':'2·{n}',
    'topic-chain':'6·{n}·({n}² + 1)²',
    'topic-implicit':'−{n}/2',
    'topic-extrema':'{n}²/4',
    'topic-epsilon':'min(1, {n}/5)',
    'topic-contraction':'2·(1/2)^{n}',
    'topic-parts':'−1/({n} + 1)²',
    'topic-partial':'ln[2({n} + 1)/({n} + 2)]',
    'topic-tail':'10/{n}',
    'topic-series':'(1/2)^{n} ÷ (1/2)',
    'topic-uniform':'[{n}/({n} + 1)]^{n} ÷ ({n} + 1)',
    'topic-parseval':'4 + ({n}² + 9)/2',
    'topic-direction':'(6·{n} + 12)/5',
    'topic-polar':'π·{n}⁴/2',
    'topic-arc':'2π√(9 + {n}²)',
    'topic-flux':'4π·{n}³',
    'topic-lagrange':'2·{n}²/3',
    'topic-hessian':'2/{n}',
    'topic-work':'6·{n}²',
    'topic-inertia':'3·{n}²',
    'topic-thermal':'500 ln({n} + 1)',
    'topic-capacitor':'10(1 − exp(−{n}/3))',
    'topic-modes':'√(3·{n}/2)',
    'topic-well':'({n} + 1)² − {n}²',
    'topic-quadratic':'3 + √{n}',
    'topic-gauss':'({n} + 3)/3',
    'topic-nullity':'{n} + 5 − 4',
    'topic-projection':'2(2·{n} + 2)/5',
    'topic-svd':'√({n}² + 1)',
    'topic-ridge':'6/(2 + {n})',
    'topic-recurrence':'({n} + 1)·2^{n}',
    'topic-amortized':'2^{n} − 1',
    'topic-dag':'2 + max({n}, 4) + 3',
    'topic-flow':'min({n}, 5) + min(4, 3)',
    'topic-approx':'2·{n}',
    'topic-random':'2({n} + 1)·H({n}) − 4·{n}',
    'topic-expectation':'4 + 9 + 2·{n}/2',
    'topic-poisson':'1 − e^(−0.2·{n})',
    'topic-interval':'1.96·5/{n}',
    'topic-bayesian':'(2 + {n})/(9 + {n})',
    'topic-mle':'4/{n}',
    'topic-markov':'3/({n} + 3)',
    'topic-fscore':'2·{n}/(2·{n} + 2 + 3)',
    'topic-loss':'−ln({n}/10)',
    'topic-scaling':'({n} − 5)/2',
    'topic-pca':'12/(12 + {n} + 1)',
    'topic-attention':'1/(1 + e^(−{n}/2))',
    'topic-ensemble':'1 + 3/{n}',
    'topic-cache':'2 + 80·{n}/100',
    'topic-cpu':'{n}/({n} + 0.5)',
    'topic-joins':'3·{n} + 2·4',
    'topic-network':'10000000·{n}/1000/8',
    'topic-quorum':'max(0, 7 + {n} − 10)',
    'topic-queue':'1/(10 − {n})'
  };
  const substitution=(t,n)=>workings[t.id].replaceAll('{n}',String(n))+' ≈ '+fmt(t.run(n));
  function install(A,register){
    register('courses','Course library','Search topics, change parameters and practice a new case.');
    A.labs.courses.tags='university courses undergraduate graduate masters MS';
    for(const c of courses){
      register(home(c),c.name+' · Study guide',c.aim);
      Object.assign(A.labs[home(c)],{group:c.group,tags:c.need+' '+c.aim,study24:true});
      for(const t of c.items){
        register(t.id,t.title,t.concept);
        Object.assign(A.labs[t.id],{group:c.group,tags:[c.name,title(t),t.formula,t.concept,t.why].join(' '),study24:true});
      }
    }
    A.labs.courses.study24=true;
  }
  function chart(t,n,color){
    const vals=Array.from({length:9},(_,i)=>t.run(i+1));
    const lo=Math.min(...vals),hi=Math.max(...vals);
    const x=i=>45+34*i,y=v=>98-79*(v-lo)/(hi-lo||1);
    const pts=vals.map((v,i)=>x(i)+','+y(v)).join(' ');
    return '<svg viewBox="0 0 338 128" role="img" aria-label="Nine samples. Use the slider to read a value. Selected input '+n+' gives '+fmt(vals[n-1])+'" style="color:'+color+'">'+
      '<g stroke="currentColor" opacity=".17">'+[19,59,98].map(y=>'<path d="M45 '+y+'H317"/>').join('')+'</g>'+
      '<g fill="#c3d0df" font-size="9" text-anchor="end"><text x="39" y="22">'+(+hi.toPrecision(3))+'</text><text x="39" y="101">'+(+lo.toPrecision(3))+'</text></g>'+
      '<polyline points="'+pts+'" stroke="currentColor" fill="none" stroke-width="2.2"/>'+
      vals.map((v,i)=>'<circle cx="'+x(i)+'" cy="'+y(v)+'" r="'+(i+1===n?6:3)+'" stroke="'+(i+1===n?'white':color)+'" fill="currentColor"/><text x="'+x(i)+'" y="118" font-size="11" fill="#c3d0df" text-anchor="middle">'+(i+1)+'</text>').join('')+'</svg>';
  }
  // Capstones are open-response problems. Their rubric is kept separate from automatic grades.
  const cases={
    calc1:['Certify a temperature estimate','A calibrated sensor obeys T(v) = 100 ln(v) in °C for positive dimensionless v. A reading of 2 has absolute uncertainty at most 0.02.',
      'Estimate the largest change using a tangent line.','Prove a bound over the entire uncertainty interval.','Does the linear estimate alone certify an error of at most 1 °C?',
      'T′(2) = 50, giving a first-order estimate of 1 °C. The mean value theorem with maximum slope 100/1.98 gives an upper bound of 1.010102 °C. At v = 1.98 the actual magnitude is −100 ln(0.99) ≈ 1.005034 °C. The claim therefore fails. A loose upper bound alone would not disprove it.'],
    calc2:['Design a decaying signal filter','A causal impulse response h(t) = exp(−2t) for t ≥ 0 is truncated at time T. Assume all inputs satisfy |u(t)| ≤ 3.',
      'Find the worst absolute convolution error as a function of T.','Choose the smallest nonnegative T guaranteeing error at most 0.01.','Identify an input for which the bound is attained.',
      'The missing tail contributes at most 3∫ from T to infinity of exp(−2s) ds = 1.5 exp(−2T). Thus T ≥ ln(150)/2 ≈ 2.50532 seconds. A constant input 3 extending into the infinite past attains the bound. For a system starting at rest, that value is approached as observation time grows.'],
    calc3:['Optimize a cylindrical tank','A closed right circular cylinder holds 16π m³. Its two caps cost twice as much per square metre as the wall. Measure cost in wall-area units.',
      'Write the volume constraint and cost.','Find the dimensions minimizing cost.','Justify global optimality and predict the effect of doubling volume.',
      'The constraint gives h = 16/r². Cost is 2πrh + 4πr² = 32π/r + 4πr². The derivative vanishes at r³ = 4, so r = ∛4 m and h = 4r. The second derivative is positive for r > 0 and cost diverges at both ends. Doubling volume multiplies both dimensions by ∛2.'],
    physics:['Estimate damping from two peaks','Successive positive displacement peaks of an underdamped oscillator occur 2 s apart. Their heights are 10 mm and 8 mm. Assume x(t) = A exp(−γt) cos(ωd t + φ).',
      'Estimate γ and the damped angular frequency.','Recover the undamped angular frequency using ωd² = ω₀² − γ².','Predict the fourth positive peak and propose a check of the damping model.',
      'The ratio gives exp(−2γ) = 0.8, so γ = ln(1.25)/2 ≈ 0.11157 per second. The period gives ωd = π rad/s and ω₀ ≈ 3.14357 rad/s. The fourth peak is 10(0.8)³ = 5.12 mm. Plot log peak height against time and check for a straight line and systematic residuals.'],
    algebra:['Diagnose an unstable inverse','A sensor has matrix A = diag(1, 0.01). The ideal output b = (1,0.01) is measured instead as (1,0.02). Use Euclidean norms.',
      'Recover both solutions and calculate κ₂(A).','Compare relative input and solution errors.','Evaluate the ridge solution with λ = 0.0001. Explain the trade-off.',
      'The ideal and measured inverse solutions are (1,1) and (1,2). The condition number is 100. Relative data error is 0.01/√1.0001 ≈ 1%, but solution error is 1/√2 ≈ 70.7%. Ridge gives (1/1.0001, 0.0002/0.0002) ≈ (0.9999,1). It reduces sensitivity by shrinking the second direction, which also biases clean observations.'],
    algo:['Prove a routing bottleneck','A directed network has capacities s→A 4, s→B 3, A→B 2, A→t 2 and B→t 4. No other edges exist.',
      'Construct a feasible flow of value 6.','Give a matching upper-bound certificate.','If one capacity may increase by one, which edges can lift the optimum to 7?',
      'Send two units on s→A→t, one on s→A→B→t and three on s→B→t. The cut immediately before t has capacity six. Only increasing A→t or B→t can change this bound. Either works by sending one more unit from s through A, directly or via B. The source cut then proves optimality.'],
    stats:['Interpret a screening result','A condition has prevalence 1%. A screening test has sensitivity 90% and specificity 95%. Imagine 10,000 independent people.',
      'Build an expected confusion table.','Find the probability of the condition given a positive result.','Recalculate for two positive tests and state the additional assumption.',
      'Expect 90 true positives, 10 false negatives, 495 false positives and 9,405 true negatives. The first posterior is 90/585 ≈ 15.38%. With identical, conditionally independent repeats, the second is 0.01·0.9²/(0.01·0.9² + 0.99·0.05²) ≈ 76.60%. Shared systematic errors make this assumption questionable.'],
    ml:['Select a deployment threshold','On the same validation set, model setting A gives TP 80, FP 40, FN 20. Setting B gives TP 65, FP 10, FN 35. A missed positive costs five times as much as a false alarm.',
      'Calculate precision, recall and F1 for both.','Choose a setting under the stated costs.','Describe a test strategy that avoids tuning on the final evaluation set.',
      'A yields 0.667 precision, 0.80 recall and 0.727 F1. B yields 0.867, 0.65 and 0.743. Costs are 140 for A and 185 for B, so prefer A despite its lower F1. Fix preprocessing and threshold on training and validation data. Evaluate once on a representative held-out set and report uncertainty.'],
    cs:['Budget a service latency target','A request takes a fixed 20 ms for networking plus time at one M/M/1 server with μ = 100 requests per second. Mean end-to-end latency must be at most 70 ms.',
      'Find the largest permitted mean arrival rate.','Use Little’s law to estimate the mean number at the server at this limit.','Is the 95th percentile also guaranteed to be at most 70 ms? Use P(T > t) = exp(−(μ − λ)t) for server time.',
      'The server gets 0.05 s. Solve 1/(100 − λ) ≤ 0.05 to get λ ≤ 80 per second. At the limit L = 80 × 0.05 = 4 requests. The 95th percentile is 20 ms + ln(20)/20 seconds ≈ 170 ms. A mean target does not control the tail.']
  };
  function capstone(c,E){
    const [name,brief,a,b,d,answer]=cases[c.key];
    return '<article class="case24"><div class="over20">MS · Applied seminar</div><details><summary>'+E(name)+'</summary><p>'+E(brief)+'</p><ol>'+[a,b,d].map(x=>'<li>'+E(x)+'</li>').join('')+'</ol><details><summary>Compare your argument</summary><p>'+E(answer)+'</p></details></details></article>';
  }
  function worksheet(c,A,answers){
    const E=A.esc,[name,brief,a,b,d,solution]=cases[c.key];
    const title=c.name+' · '+(answers?'Worked solutions':'Problem set');
    const body=c.items.map((t,i)=>{
      const n=[3,7,4,8,6,9][i];
      return '<section><h2>'+(i+1)+'. '+E(t.title)+'</h2><p>'+E(task(t,n))+'</p>'+
        (answers?'<p>'+E(t.method)+'</p><b>'+E(substitution(t,n))+'</b>':'')+
        '<p>'+E(t.why)+'</p>'+(answers?'<p>'+E(t.reason)+'</p>':'<div></div>')+'</section>';
    }).join('');
    A.download(c.key+(answers?'-solutions':'-problems')+'.html','<!doctype html><html lang="en"><meta charset="utf-8"><title>'+E(title)+'</title><style>body{margin:4% auto;padding:0 6%;max-width:740px;font:16px/1.5 system-ui;color:#122a3a}section{break-inside:avoid;border-top:1px solid #aaa}h2{font-size:19px;color:#08645d}div{height:6em}li{margin:8px 0}</style><body><small>MATHVERSE 24 · UNIVERSITY COURSES</small><h1>'+E(title)+'</h1><p>Show your work and justify assumptions. Round numerical results to three decimal places.</p>'+body+'<section><h2>7. '+E(name)+'</h2><p>'+E(brief)+'</p><ol>'+[a,b,d].map(x=>'<li>'+E(x)+'</li>').join('')+'</ol>'+(answers?'<p>'+E(solution)+'</p>':'')+'</section></body></html>','text/html');
  }
  function show(A){
    const {key}=A.state(), E=A.esc;
    const stored=A.read('course24',{});
    const data=valid(stored)?stored:{};
    const record=t=>data[t.id]||{};
    const count=list=>list.filter(t=>record(t).status==='passed').length;
    const status=t=>record(t).status==='passed'?'✓ Passed':record(t).status==='review'?'Review':'Start';
    const nav=(id,label,cl='')=>A.btn('go:'+id,label,'',cl);
    const bar=list=>'<progress aria-label="Practice checks passed" value="'+count(list)+'" max="'+list.length+'"></progress><small>'+count(list)+' / '+list.length+' passed</small>';
    const target=$('stage20');
    target.innerHTML='<section id="courses24" lang="en" dir="ltr"></section>';
    const root=$('courses24');
    function save(t,patch){
      data[t.id]={...record(t),...patch};
      // Preserve work written for other topics in a second tab.
      const latest=A.read('course24',{});
      if(valid(latest))Object.assign(data,{...latest,[t.id]:data[t.id]});
      return A.write('course24',data);
    }
    const topicRow=t=>nav(t.id,'<span class="idx24">'+pad(t.i+1)+'</span><span><strong>'+E(t.title)+'</strong><small>'+E(group(t).name)+' · '+title(t)+'</small></span><b>'+(record(t).star?'★ ':'')+status(t)+' ›</b>','row24');
    const grid=cs=>'<div class="grid24">'+cs.map(c=>nav(home(c),
      '<div class="cardArt24" style="--ink:'+c.color+'"><small>COURSE '+pad(courses.indexOf(c)+1)+'</small>'+art(courses.indexOf(c))+'</div><strong>'+E(c.name)+'</strong><p>'+E(c.aim)+'</p><div class="track24">'+bar(c.items)+'</div>','courseCard24')).join('')+'</div>';
    function find(c){
      const list=c?c.items:topics;
      const seen=list.filter(t=>record(t).status==='review').length;
      root.innerHTML=(c?nav('courses','‹ All courses'):'')+
        '<div class="cvTitle"><div><div class="over20">'+(c?'Study guide':'9 subjects · 54 topics · 18 MS extensions')+'</div><h1>'+E(c?c.name:'Course library')+'</h1><p>'+(c?'Prerequisites · '+E(c.need):'Explore a worked example, check your answer and defend your reasoning.')+'</p></div><div class="track24">'+bar(list)+'</div></div>'+
        '<div class="filters24"><input id="search24" type="search" aria-label="Search course topics" placeholder="Search topics, formulas or concepts"><select id="level24" aria-label="Level"><option value="">All levels</option><option>Undergraduate</option><option>MS</option></select><select id="mode24" aria-label="Study status"><option value="">All topics</option><option value="review">Review ('+seen+')</option><option value="star">Bookmarks</option><option value="new">Unattempted</option><option value="passed">Passed</option></select></div>'+
        (c?'<div class="controls24"><button class="mvb" id="sheet24">Download problem set</button><button class="mvb" id="key24">Worked solutions</button></div>':'')+'<div id="hits24"></div>'+(c?capstone(c,E):'');
      if(c){
        $('sheet24').onclick=()=>worksheet(c,A,false);
        $('key24').onclick=()=>worksheet(c,A,true);
      }
      function filter(){
        const words=$('search24').value.trim().toLowerCase().split(/\s+/),level=$('level24').value,mode=$('mode24').value;
        if(!c&&!level&&!mode&&!words[0]){$('hits24').innerHTML=grid(courses);return;}
        const items=list.filter(t=>{
          const r=record(t),text=[group(t).name,group(t).group,t.title,t.concept,t.formula,t.why,t.task,t.method,t.reason].join(' ').toLowerCase();
          return (!level||level===title(t))&&(!mode||(mode==='star'?r.star:mode==='new'?!r.status:r.status===mode))&&words.every(w=>text.includes(w));
        });
        $('hits24').innerHTML='<p role="status">'+(items.length?items.length+' matching topics':'No matching topics. Change your search or filters.')+'</p>'+items.map(topicRow).join('');
      }
      for(const id of ['search24','level24','mode24'])$(id).oninput=filter;
      $('search24').onkeydown=e=>{if(e.key==='Enter')$('hits24').querySelector('button')?.click()};
      filter();
    }
    function lesson(t){
      const c=group(t),r=record(t),next=c.items[t.i+1],prev=c.items[t.i-1];
      let n=r.variant||5,probe=n===2?3:2,guided=!!r.guided,checked=false;
      root.innerHTML='<div class="crumb24">'+nav('courses','Courses')+' / '+nav(home(c),E(c.name))+'</div>'+
        '<div class="cvTitle"><div><div class="over20">'+title(t)+' · Lesson '+pad(t.i+1)+' / 06</div><h1>'+E(t.title)+'</h1></div><button class="mvb" id="star24"></button></div>'+
        '<div class="cols24"><div><article><div class="over20">01 · Understand</div><p>'+E(t.concept)+'</p><div class="formula24">'+E(t.formula)+'</div><p>'+E(t.method)+'</p>'+nav(t.lab,'Related lab · '+E(A.labs[t.lab].title)+' ↗')+'</article>'+
        '<article><div class="over20">02 · Worked example</div><div id="example24"></div><label for="slider24">'+E(t.input)+' <output id="input24"></output></label><input type="range" min="1" max="9" step="1" id="slider24" value="'+probe+'"><div id="chart24"></div><small>Output at nine sample inputs. Lines connect samples only.</small></article></div>'+
        '<div><article class="quiz24"><div class="over20">03 · Practice</div><h2 id="question24"></h2><form id="answer24"><label for="value24">Your answer</label><input id="value24" autocomplete="off" maxlength="64" placeholder="Decimal or fraction" required><small>Round to three decimal places or give more precision.</small><div class="controls24"><button class="mvb primary" id="check24">Check answer</button><button type="button" class="mvb" id="fresh24">New case</button></div></form><div id="result24" role="status"></div><details id="steps24"><summary>Show solution</summary><p>'+E(t.method)+'</p><div id="solution24" class="formula24"></div></details><small>Revealing the solution or matching the example to the question makes this a guided attempt.</small></article>'+
        '<article><div class="over20">04 · Explain</div><h2>'+E(t.why)+'</h2><label for="note24">Your reasoning</label><textarea rows="4" id="note24" maxlength="1200" placeholder="State assumptions and justify each step.">'+E(r.note||'')+'</textarea><small id="noteStatus24" role="status">Personal note · included in backups</small><details><summary>Compare with a model answer</summary><p>'+E(t.reason)+'</p></details></article></div></div>'+
        '<div class="controls24">'+(prev?nav(prev.id,'‹ Previous'):'')+nav(home(c),'Study guide')+(next?nav(next.id,'Next lesson ›','primary'):nav('courses','All courses ›','primary'))+'</div>';
      function star(){
        $('star24').textContent=record(t).star?'★ Bookmarked':'☆ Bookmark';
        $('star24').setAttribute('aria-pressed',!!record(t).star);
      }
      $('star24').onclick=()=>{save(t,{star:!record(t).star});star()};star();
      $('note24').oninput=e=>{$('noteStatus24').textContent=save(t,{note:e.target.value})?'Saved on this device':'Storage unavailable · copy your note before leaving'};
      function assist(){
        if(checked||guided)return;
        guided=true;save(t,{status:'review',variant:n,guided:true});
        $('result24').textContent='Guided practice · Try a new case for an independent pass.';
      }
      function example(){
        probe=+$('slider24').value;
        $('slider24').style.setProperty('--val',((probe-1)*12.5)+'%');
        $('input24').textContent=' = '+probe;
        $('example24').innerHTML='<p>'+E(task(t,probe))+'</p><div class="formula24">'+E(substitution(t,probe))+'</div>';
        $('chart24').innerHTML=chart(t,probe,c.color);
        if(probe===n)assist();
      }
      $('slider24').oninput=example;
      function ask(){
        checked=false;guided=!!record(t).guided;
        $('steps24').open=false;
        $('question24').textContent=task(t,n);
        $('value24').value='';$('value24').disabled=false;$('check24').disabled=false;
        $('result24').textContent=guided?'Guided practice · Try a new case for an independent pass.':record(t).status==='passed'?'Previous check passed.':'';
        $('solution24').textContent=substitution(t,n);
      }
      $('steps24').ontoggle=()=>{if($('steps24').open)assist()};
      $('fresh24').onclick=()=>{
        for(let j=0;j<9;j++){
          const x=(n+3+j)%9+1;
          if(x!==probe&&x!==n&&!correct(t.run(x),t.run(n))){n=x;break;}
        }
        save(t,{variant:n,guided:false});ask();$('value24').focus();
      };
      $('answer24').onsubmit=e=>{
        e.preventDefault();if(checked)return;
        const answer=parse($('value24').value),msg=$('result24');
        if(!Number.isFinite(answer)){msg.textContent='Use a finite number or a fraction with a nonzero denominator.';return}
        if(!correct(answer,t.run(n))){
          save(t,{status:'review',variant:n});
          msg.textContent='Try again. Your answer is '+(answer>t.run(n)?'too high. ':'too low. ')+'Check the substitution and rounding.';return;
        }
        checked=true;
        const help=guided||$('steps24').open;
        save(t,{status:help?'review':'passed',variant:n,guided:help});
        msg.textContent=help?'Correct with guidance. Try a new case for a pass.':'✓ Passed · '+substitution(t,n);
        $('value24').disabled=true;$('check24').disabled=true;
      };
      ask();example();
    }
    if(ids[key])lesson(ids[key]);else find(courses.find(c=>home(c)===key));
  }
  function art(i){
    const paths=[
      'M8 70 Q65 75 97 26 Q130 0 154 16 M46 79L125 4',
      'M4 55Q40 -34 80 40T156 26 M20 30V64H40V16M60 22V64H80V39M100 62V50M120 65V54',
      'M8 50L70 12L151 39L89 77Z M29 37Q79 18 109 65M50 24Q79 56 130 52M28 57Q74 48 90 19M49 64Q102 68 111 26M69 70Q109 42 131 32',
      'M1 40Q15 -18 29 40T57 40T85 40T113 40T141 40T169 40M1 40H158',
      'M25 71L45 27L122 8L102 52Z M64 61L84 18M35 49L112 30M25 71L125 35L112 32M125 35L119 46',
      'M80 9L40 37L18 68M40 37L63 68M80 9L120 37L99 68M120 37L144 68',
      'M6 70C52 70 49 8 80 8S108 70 154 70M6 70H154M80 8V70M60 24V70M100 24V70',
      'M17 20L80 10L143 40L80 40L17 20L80 70L143 40L80 10L17 60L80 40M17 60L80 70',
      'M20 12H135V68H20ZM35 28L48 40L35 52M57 52H86M20 20H135'
    ];
    const dots=i===5?[[80,9],[40,37],[120,37],[18,68],[63,68],[99,68],[144,68]]:i===7?[[17,20],[17,60],[80,10],[80,40],[80,70],[143,40]]:[];
    return '<svg viewBox="0 0 160 80" aria-hidden="true"><path d="'+paths[i]+'" fill="none" stroke="currentColor" stroke-width="2"/>'+dots.map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="5" fill="currentColor"/>').join('')+'</svg>';
  }
  return {show,install,byGroup,home,substitution,worksheet,cases};
})();
