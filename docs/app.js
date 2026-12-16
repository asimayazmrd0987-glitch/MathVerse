"use strict";
const $ = (id)=>document.getElementById(id), canvas = $('plot'), ctx = canvas.getContext('2d');
const paths = {
    cube: 'M12 2 3 7v10l9 5 9-5V7L12 2Zm0 10L3 7m9 5 9-5m-9 5v10m-4.5-17.5 9 5',
    calc: 'M17 4c-1-3-5-2.5-5.5 1.5l-2 13C9 22 5 23 4 20M7 9h9m0 5 5 6m0-6-5 6',
    descent: 'M3 4v16h18M6 7c2 0 2 8 7 8 4 0 5-5 8-6M6 5a2 2 0 1 0 .01 0',
    line: 'M6 18C-4 5 28 16 18 5M6 18a2.3 2.3 0 1 0 .01 0M18 5a2 2 0 1 0 .01 0',
    fourier: 'M2 12c4-15 6 15 10 0s6 15 10 0',
    frac: 'M12 2 1.5 21h21L12 2Zm0 19L6.8 11.5h10.4L12 21ZM9.3 6.8h5.4M4.3 16.3h5m5.4 0h5',
    matrix: 'M6 3H3v18h3m12 0h3V3h-3M8 9h1m6 0h1m-8 6h1m6 0h1',
    help: 'M22 12A10 10 0 1 1 2 12a10 10 0 0 1 20 0ZM9 9a3 3 0 1 1 4.8 2.4c-1.2.8-1.8 1.3-1.8 2.6m0 3h.01',
    sliders: 'M3 7h3m4 0h11M3 17h10m4 0h4M10 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0Zm7 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z',
    reset: 'M3 4v6h6M3.7 9a9 9 0 1 1 .5 7',
    book: 'M12 6v15c-2-2-7-3-10-2V4c3-1 8 0 10 2 2-2 7-3 10-2v15c-3-1-8 0-10 2',
    cam: 'M3 7h4l2-3h6l2 3h4q1 0 1 2v10q0 1-1 1H3q-1 0-1-1V9q0-2 1-2M16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0Z',
    expand: 'M3 9V4q0-1 1-1h5m6 0h5q1 0 1 1v5m0 6v5q0 1-1 1h-5m-6 0H4q-1 0-1-1v-5',
    shrink: 'M9 3v6H3M21 9h-6V3M3 15h6v6m6 0v-6h6',
    plus: 'M5 12h14M12 5v14',
    minus: 'M5 12h14',
    home: 'M3 10 12 3l9 7v10H15v-7H9v7H3Z',
    mouse: 'M5 9a7 7 0 1 1 14 0v6a7 7 0 1 1-14 0V9m7-2v4',
    orbit: 'M20 7a10 5 0 1 0 1 8m-6-8h5V2M12 12h.01',
    down: 'M6 9l6 6 6-6',
    close: 'M6 6l12 12M6 18 18 6',
    ok: 'M4 12l5 5L20 6',
    play: 'M6 4v16l13-8Z',
    pause: 'M6 4h4v16H6zm8 0h4v16h-4Z'
};
const icon = (k)=>'<svg viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" fill="' + ([
        'play',
        'pause'
    ].includes(k) ? 'currentColor' : 'none') + '"><path d="' + paths[k] + '"/></svg>';
for (const [id, k] of Object.entries({
    help: 'help',
    head: 'sliders',
    learn: 'book',
    capture: 'cam',
    expand: 'expand',
    reset: 'reset',
    plus: 'plus',
    minus: 'minus',
    home: 'home',
    close: 'close'
}))$(id).innerHTML = icon(k) + (({
    head: 'Controls',
    reset: 'Reset',
    learn: '<span>Learn · <b lang="ur">اردو</b></span>'
})[id] || '');
const names = [
    '3D Graphing',
    'Derivatives & integrals',
    'Gradient Descent',
    'Line Integrals',
    'Fourier Series',
    'Fractals',
    'Matrices'
], keys = [
    'cube',
    'calc',
    'descent',
    'line',
    'fourier',
    'frac',
    'matrix'
];
const sets = [
    surfaces,
    calculus,
    bowls,
    curves,
    fourierShapes,
    [
        [
            'Mandelbrot Set'
        ],
        [
            'Julia Set'
        ],
        [
            'Burning Ship'
        ]
    ],
    matrices
];
const palettes = [
    [
        'Aurora',
        '#5125bf',
        '#4043ea',
        '#1681fa',
        '#09bedf',
        '#16e6b7',
        '#97f985',
        '#fff69c'
    ],
    [
        'Plasma',
        '#34118d',
        '#7e29cf',
        '#c342bd',
        '#ed5a90',
        '#ff916d',
        '#ffcb66',
        '#fffeb9'
    ],
    [
        'Glacier',
        '#241387',
        '#2b47bc',
        '#2f7edd',
        '#31acef',
        '#50dfed',
        '#97faee',
        '#eeffff'
    ],
    [
        'Ember',
        '#59104c',
        '#9e2255',
        '#d5353a',
        '#f46531',
        '#ffa13b',
        '#ffda6a',
        '#fff4be'
    ]
];
const mint = '#5ce9ce', gold = '#ffc87c', lilac = '#b297ff', blue = '#5897ff';
const defaults = [
    {
        expr: surfaces[0][1],
        amp: 1,
        freq: 1,
        phase: 0,
        mesh: true
    },
    {
        x0: 1,
        a: 0,
        b: 3.14,
        tangent: true,
        area: true
    },
    {
        rate: .18,
        x: -3.5,
        y: 1.6,
        step: 0,
        mesh: true,
        trail: true
    },
    {
        field: 0,
        t: 38,
        shadow: true
    },
    {
        count: 10,
        t: 66,
        circles: true,
        guide: true
    },
    {
        axes: false,
        iterations: 100,
        jx: -.8,
        jy: .156,
        fx: -.58,
        fy: 0,
        pal: 1
    },
    {
        angle: 32,
        sx: 1.35,
        sy: .8,
        entries: [
            1,
            0,
            0,
            1
        ],
        original: true
    }
];
for (const [name, presets, config] of additionalLabs){
    names.push(name);
    sets.push(presets);
    defaults.push(config);
}

function fresh(i) {
    return {
        p: 0,
        pal: 0,
        axes: true,
        zoom: 1,
        az: .61,
        el: .49,
        dx: 0,
        dy: 0,
        ...defaults[i]
    };
}
const states = names.map((_, i)=>fresh(i));
let tab = 0, s = states[0], fn = compile(s.expr), running = false, dirty = true, elapsed = 0, previous = 0, raf = 0, probing = null;
const is3 = ()=>[
        0,
        2,
        3,
        10,
        11,
        16
    ].includes(tab), touch = ()=>matchMedia('(pointer:coarse)').matches;
const redraw = ()=>{
    dirty = true;
    if (!raf) raf = requestAnimationFrame(frame);
};
const attr = (v)=>String(v).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const options = (key, list)=>'<select id="' + key + '">' + list.map((x, j)=>'<option value="' + j + '" ' + (j === s[key] ? 'selected' : '') + '>' + (Array.isArray(x) ? x[0] : x) + '</option>').join('') + '</select>';
const field = (name, html)=>'<label class="field"><span>' + name + '</span>' + html + '</label>';
const section = (name, ...items)=>'<fieldset>' + (name ? '<div class="group">' + name + '</div>' : '') + items.join('') + '</fieldset>';
const row = (a, b)=>'<div class="row"><span>' + a + '</span>' + b + '</div>';
const sw = (k, t)=>row(t, '<button id="' + k + '" class="switch" role="switch" aria-checked="' + !!s[k] + '" aria-label="' + t + '"></button>');
const range = (k, t, a, b, h = .05, d = 2, unit = '')=>'<label><span class="row">' + t + '<output id="o' + k + '"></output></span><input aria-label="' + t + '" type="range" id="' + k + '" min="' + a + '" max="' + b + '" step="' + h + '" value="' + s[k] + '" data-d="' + d + '" data-u="' + unit + '"></label>';
const readings = (...items)=>section('Measurements', '<div class="readings">' + items.map((v, i)=>row(v, '<b id="read' + i + '"></b>')).join('') + '</div>');

function showRead(...vals) {
    vals.forEach((v, i)=>{
        let b = $('read' + i);
        if (b && b.textContent !== String(v)) b.textContent = v;
    });
}

function thumb(i) {
    const f = compile(surfaces[i < 0 ? 0 : i][1]);
    let a = '';
    for(let d = 0; d < 2; d++)for(let u = -4; u <= 4; u++){
        let l = '';
        for(let v = -4; v <= 4; v += .5){
            const x = d ? u : v, y = d ? v : u, z = f(x, y);
            l += (v === -4 ? 'M' : 'L') + fmt(17 + 2 * (x + y), 1) + ' ' + fmt(14 + .92 * (x - y) - 4.7 * z, 1) + ' ';
        }
        a += '<path d="' + l + '" stroke="' + [
            lilac,
            blue,
            '#38b7f8',
            mint,
            '#a1ffba'
        ][clamp(round((4 - u) / 2), 0, 4)] + '"/>';
    }
    return '<svg class="waveicon" fill="none" stroke-width=".9" viewBox="0 0 34 28">' + a + '</svg>';
}
const grad = (i)=>'<span class="grad" style="background:linear-gradient(90deg,' + palettes[i].slice(1).join(',') + ')"></span>';
const palette = ()=>row('Color map', '<button class="selectbutton" id="palette" aria-haspopup="true" aria-label="Color map, ' + palettes[s.pal][0] + '">' + grad(s.pal) + icon('down') + '</button>');
const axes = ()=>sw('axes', 'Axes & grid');
const mesh = ()=>sw('mesh', 'Wireframe');

// Construct the control panel for the current lab and bind its inputs.
function build() {
    closeMenu();
    const pre = (name)=>field(name, options('p', sets[tab]));
    let content = '';
    if (tab >= 15) {
        content = extendedPanel(pre);
    } else if (tab >= 7) {
        content = labPanel(pre);
    } else if (tab === 0) {
        content = section('', field('Surface preset', '<button id="preset" class="selectbutton" aria-haspopup="true">' + thumb(s.p) + (surfaces[s.p]?.[0] || 'Custom Surface') + icon('down') + '</button>'), '<form id="edit">' + field('Function', '<span class="input"><span class="math">z =</span><input id="expression" autocomplete="off" spellcheck="false" maxlength="100" value="' + attr(s.expr) + '" aria-label="Function of x and y"><button hidden id="apply" title="Apply function" aria-label="Apply function">' + icon('ok') + '</button></span>') + '<div id="err" role="alert" hidden></div></form>') + section('Parameters', range('amp', 'Amplitude', .1, 2.5), range('freq', 'Frequency', .2, 3)) + section('Display', palette(), mesh(), axes());
    } else if (tab === 1) {
        content = section('', pre('Function'), range('x0', 'Tangent at x', -4, 4, .01), range('a', 'Lower bound a', -4, 4, .01), range('b', 'Upper bound b', -4, 4, .01)) + readings('Slope f′(x)', 'Signed integral') + section('Display', sw('tangent', 'Tangent line'), sw('area', 'Shaded integral'), axes());
    } else if (tab === 2) {
        content = section('', pre('Loss surface'), range('rate', 'Learning rate', .02, 1, .01), range('x', 'Starting x', -4, 4, .1, 1), range('y', 'Starting y', -4, 4, .1, 1)) + readings('Iteration', 'Loss', 'Position') + section('Display', sw('trail', 'Path'), mesh(), axes());
    } else if (tab === 3) {
        content = section('', pre('Curve'), field('Line integral', options('field', integrands)), range('t', 'Progress', 0, 100, .1, 1, '%')) + readings('Parameter t', 'Point on curve', 'Integral so far', 'Full integral') + section('Display', sw('shadow', 'Projection on xy-plane'), axes());
    } else if (tab === 4) {
        content = section('', pre('Target shape'), range('count', 'Fourier terms', 1, fourier(s.p).length, 1, 0), range('t', 'Progress', 0, 100, .1, 1, '%')) + readings('Pen position', 'Trace error at point') + section('Display', sw('circles', 'Rotating circles'), sw('guide', 'Target outline'), axes());
    } else if (tab === 5) {
        content = section('', pre('Fractal'), range('iterations', 'Iteration limit', 40, 600, 10, 0), s.p === 1 ? range('jx', 'Real part of c', -1, 1, .001, 3) + range('jy', 'Imaginary part of c', -1, 1, .001, 3) : '') + section('Explore', field('Zoom destination', options('destination', [
            'Choose a location',
            ...targets[s.p].map((x)=>x[0])
        ])), palette()) + readings('Magnification', 'Center • real', 'Center • imaginary') + section('Display', sw('axes', 'Coordinate axes'));
    } else {
        content = section('', pre('Transformation'), '<div class="field"><span>Base matrix</span><div class="matrix">' + s.entries.map((x, i)=>'<input class="entry" aria-label="Row ' + (1 + floor(i / 2)) + ' column ' + (1 + i % 2) + '" type="number" min="-5" max="5" step="any" value="' + x + '">').join('') + '</div></div>', range('angle', 'Rotation', -180, 180, 1, 0, '°'), range('sx', 'Horizontal scale', .1, 3), range('sy', 'Vertical scale', .1, 3)) + readings('Determinant', 'Area scale') + section('Display', sw('original', 'Original shape'), axes());
    }
    $('panel').innerHTML = content;
    document.querySelectorAll('#panel input[type=range]').forEach((e)=>{
        sync(e.id);
        e.oninput = ()=>{
            s[e.id] = +e.value;
            sync(e.id);
            if (tab >= 15) changeExtended(e.id);
            if (tab === 2) {
                s.step = 0;
                setRun(false);
            }
            if ([
                'x0',
                'angle',
                't',
                'time',
                'gap',
                'degree',
                'partition',
                'a',
                'b',
                'n'
            ].includes(e.id)) setRun(false);
            probing = null;
            redraw();
        };
    });
    document.querySelectorAll('.switch').forEach((e)=>e.onclick = ()=>{
            s[e.id] = !s[e.id];
            e.setAttribute('aria-checked', s[e.id]);
            redraw();
        });
    if ($('p')) $('p').onchange = (e)=>choose(+e.target.value);
    if ($('rule')) $('rule').onchange = (e)=>{
        s.rule = +e.target.value;
        redraw();
    };
    if ($('field')) $('field').onchange = (e)=>{
        s.field = +e.target.value;
        redraw();
    };
    if ($('preset')) $('preset').onclick = ()=>openMenu('preset', surfaces.map(([n], i)=>thumb(i) + n), s.p, choose);
    if ($('palette')) $('palette').onclick = ()=>openMenu('palette', palettes.map(([n], i)=>grad(i) + n), s.pal, (i)=>{
            s.pal = i;
            $('palette').innerHTML = grad(i) + icon('down');
            $('palette').setAttribute('aria-label', 'Color map, ' + palettes[i][0]);
            redraw();
        });
    if ($('expression')) {
        $('expression').oninput = ()=>{
            $('apply').hidden = false;
            $('err').hidden = true;
        };
        $('edit').onsubmit = (e)=>{
            e.preventDefault();
            try {
                const val = $('expression').value.trim(), f = compile(val);
                s.p = surfaces.findIndex((a)=>a[1] === val);
                fn = f;
                elapsed = 0;
                s.expr = val;
                s.amp = s.freq = 1;
                s.phase = 0;
                setRun(false);
                build();
                redraw();
            } catch (err) {
                $('err').textContent = err.message;
                $('err').hidden = false;
            }
        };
    }
    document.querySelectorAll('.entry').forEach((e, i)=>{
        e.oninput = ()=>{
            if (e.value !== '' && e.validity.valid) {
                s.entries = [
                    ...s.entries
                ];
                s.entries[i] = +e.value;
                s.p = 4;
                $('p').value = '4';
                $('title').textContent = 'Custom Matrix';
                redraw();
            }
        };
        e.onblur = ()=>{
            e.value = s.entries[i];
        };
    });
    if ($('destination')) $('destination').onchange = (e)=>{
        let dest = targets[s.p][+e.target.value - 1];
        if (dest) {
            setRun(false);
            [, s.fx, s.fy, s.zoom] = dest;
            redraw();
        }
    };
    if (tab >= 15) bindExtended();
    const copy = touch() ? [
        'Drag to rotate',
        'Drag to pan',
        'Pinch to zoom'
    ] : [
        'Drag to rotate',
        'Drag to pan',
        'Scroll to zoom'
    ];
    $('hints').innerHTML = icon('orbit') + copy[is3() ? 0 : 1] + '<i></i>' + icon('mouse') + copy[2];
    canvas.setAttribute('aria-label', names[tab] + '. ' + copy[is3() ? 0 : 1] + '. Use arrow keys or plus and minus to change view.');
    $('viewtools').hidden = fixedView();
    if (fixedView()) $('hints').textContent = [
        'Ideal spring · No friction',
        'Displacement vs. distance',
        'Arrows show direction only',
        'Slope marks show dy/dt', '',
        'Ideal supply and resistors', 'Right-hand rule · Long wire',
        'Angles from the normal', 'Moving point follows the field',
        'Dashed curve shows the mapped unit circle',
        'Array indices start at zero', 'Array indices start at zero',
        'Neighbors in alphabetical order', 'Step through each operation',
        'Follow the visit order', 'Distances measured in cm',
        'Arrows show direction only', 'Projection onto the axis of a'
    ][tab - 12];
    canvas.style.touchAction = fixedView() ? 'pan-y' : 'none';
    canvas.style.cursor = fixedView() ? 'default' : 'grab';
    if (fixedView()) canvas.setAttribute('aria-label', names[tab] + '. Play or use the controls to explore.');
    $('legend').innerHTML = '';
    $('title').textContent = sets[tab][s.p]?.[0] || 'Custom Surface';
    updateRun();
    probing = null;
    redraw();
}
const targets = [
    [
        [
            'Seahorse Valley',
            -.743643887037151,
            .13182590420533,
            120
        ],
        [
            'Elephant Valley',
            .284,
            .012,
            75
        ],
        [
            'Satellite',
            -1.768,
            0,
            65
        ]
    ],
    [
        [
            'Upper spiral',
            -.18,
            .585,
            6
        ],
        [
            'Right branch',
            1.02,
            -.25,
            4
        ]
    ],
    [
        [
            'Shipwreck',
            -1.754,
            -.03,
            65
        ],
        [
            'Harbor',
            -.47,
            -.56,
            4
        ]
    ]
];

function sync(k) {
    const e = $(k);
    if (!e) return;
    e.value = s[k];
    e.style.setProperty('--val', 100 * (s[k] - e.min) / max(1e-12,e.max - e.min) + '%');
    $('o' + k).textContent = s[k].toFixed(+e.dataset.d) + e.dataset.u;
}

function choose(i) {
    setRun(false);
    s.p = i;
    if (tab === 19 && i < 3) [s.n1, s.n2] = [[1,1.5],[1.5,1],[1.33,1]][i];
    if (isAlgorithm() && tab !== 25) s.frame = 0;
    elapsed = 0;
    if (tab === 0) {
        s.expr = surfaces[i][1];
        fn = compile(s.expr);
        s.phase = 0;
        s.amp = s.freq = 1;
    }
    if (tab === 2) s.step = 0;
    if (tab === 4) s.count = min(10, fourier(i).length);
    if (tab === 6) {
        s.entries = [
            ...matrices[i][1]
        ];
        s.angle = i ? 0 : 32;
        s.sx = i ? 1 : 1.35;
        s.sy = i ? 1 : .8;
    }
    resetView();
    build();
}

function closeMenu() {
    if ($('menu')) $('menu').remove();
    document.querySelectorAll('nav button').forEach((b)=>b.setAttribute('aria-expanded', 'false'));
}

function openMenu(id, items, current, action) {
    if ($('menu')) {
        closeMenu();
        return;
    }
    const menu = document.createElement('div'), r = $(id).getBoundingClientRect(), w = max(198, r.width);
    menu.id = 'menu';
    menu.innerHTML = items.map((v, i)=>'<button class="' + (i === current ? 'current' : '') + '">' + v + (i === current ? icon('ok') : '') + '</button>').join('');
    document.body.append(menu);
    const up = r.top > innerHeight - r.bottom && r.bottom + menu.offsetHeight > innerHeight - 10;
    menu.style.cssText = 'width:' + w + 'px;left:' + max(8, r.right - w) + 'px;max-height:' + max(90, (up ? r.top : innerHeight - r.bottom) - 14) + 'px;' + (up ? 'bottom:' + (innerHeight - r.top + 5) : 'top:' + (r.bottom + 5)) + 'px';
    Array.from(menu.children).forEach((b, i)=>b.onclick = ()=>{
            closeMenu();
            action(i);
            $(id)?.focus({
                preventScroll: true
            });
        });
    menu.children[max(0, current)].focus({
        preventScroll: true
    });
}
document.addEventListener('pointerdown', (e)=>{
    if (!e.target.closest('#menu,#palette,#preset,nav button')) closeMenu();
});
$('panel').addEventListener('scroll', closeMenu);
window.addEventListener('scroll', closeMenu);

function switchTab(i) {
    setRun(false);
    tab = i;
    s = states[i];
    build();
    const course = courses.findIndex(([, , ids])=>ids.includes(i));
    [
        ...$('nav').children
    ].forEach((el, k)=>k === course ? el.setAttribute('aria-current', 'page') : el.removeAttribute('aria-current'));
    $('nav').children[course].scrollIntoView({
        block: 'nearest',
        inline: 'nearest'
    });
    $('panel').scrollTop = 0;
    document.title = names[i] + ' · MathVerse';
    if (innerWidth <= 860) scrollTo(0, 0);
}

function updateRun() {
    const t = running ? 'Pause' : tab === 5 ? 'Zoom journey' : tab === 2 ? 'Start descent' : 'Play animation';
    $('start').innerHTML = icon(running ? 'pause' : 'play') + t;
    $('focusplay').innerHTML = icon(running ? 'pause' : 'play');
    $('focusplay').setAttribute('aria-label', t);
}

function setRun(on) {
    running = on;
    previous = 0;
    probing = null;
    updateRun();
    redraw();
}

function play() {
    if (!running) {
        if (tab >= 15) beginExtended();
        else if (tab >= 7) startLab();
        if (tab === 2 && s.step >= trajectory(s).length - 1) s.step = 0;
        if ((tab === 3 || tab === 4) && s.t >= 100) s.t = 0;
        if (tab === 5) {
            if (s.zoom <= 1.01 || s.zoom >= [
                250000,
                25,
                150
            ][s.p]) {
                const [, x, y] = targets[s.p][0];
                s.fx = x;
                s.fy = y;
                s.zoom = 1;
                $('destination').value = '1';
            }
        }
    }
    if (!running && tab === 1 && !s.tangent) {
        s.tangent = true;
        $('tangent').setAttribute('aria-checked', 'true');
    }
    setRun(!running);
}

// Use only one frame loop for all labs. Idle graphs redraw on demand.
function frame(time) {
    raf = 0;
    const dt = previous ? min(.09, (time - previous) * .001) * +$('speed').value : 0;
    previous = time;
    if (running) {
        switch(tab){
            case 0:
                elapsed += dt * .88;
                s.phase = s.p === 0 || s.p === 4 ? (s.phase + dt * .88) % TAU : 1.5 * sin(elapsed);
                break;
            case 1:
                s.x0 = (s.x0 + 4 + dt * .82) % 8 - 4;
                sync('x0');
                break;
            case 2:
                {
                    const n = trajectory(s).length - 1;
                    s.step = min(n, s.step + dt * min(26, max(2.5, n / 10)));
                    if (s.step >= n) setRun(false);
                    break;
                }
            case 3:
            case 4:
                s.t = min(100, s.t + dt * (tab === 3 ? 8 : 9));
                sync('t');
                if (s.t >= 100) setRun(false);
                break;
            case 5:
                {
                    const limit = s.p === 0 ? 250000 : s.p === 1 ? 25 : 150;
                    s.zoom = min(1e10, s.zoom * exp(.61 * dt));
                    if (s.zoom >= limit) {
                        setRun(false);
                        notify('Journey complete · Zoom manually for more detail');
                    } else if (s.p === 0 && s.iterations < min(600, 100 + floor(log2(s.zoom)) * 20)) {
                        s.iterations = min(600, 100 + floor(log2(s.zoom)) * 20);
                        sync('iterations');
                    }
                    break;
                }
            default:
                if (tab >= 15) advanceExtended(dt);
                else tickLab(dt);
                break;
            case 6:
                s.angle = (s.angle + 180 + dt * 24) % 360 - 180;
                sync('angle');
        }
    }
    if (dirty || running) {
        dirty = false;
        render();
    }
    if (running && !raf) raf = requestAnimationFrame(frame);
}

function resetView() {
    s.zoom = 1;
    s.dx = s.dy = 0;
    s.az = tab === 2 ? .4 : .61;
    s.el = tab === 2 ? .75 : tab === 3 ? .38 : .49;
    if (tab === 11) {
        s.az = .62;
        s.el = .52;
    }
    if (tab === 5) {
        s.fx = [
            -.58,
            0,
            -.43
        ][s.p];
        s.fy = [
            0,
            0,
            -.45
        ][s.p];
        if ($('destination')) $('destination').value = 0;
        setRun(false);
    }
    probing = null;
    redraw();
}
$('reset').onclick = ()=>{
    setRun(false);
    elapsed = 0;
    s = states[tab] = fresh(tab);
    if (tab === 0) fn = compile(s.expr);
    resetView();
    build();
    $('speed').value = '1';
    $('panel').scrollTop = 0;
};
$('home').onclick = resetView;
$('start').onclick = $('focusplay').onclick = play;
$('plus').onclick = ()=>zoom(1.26);
$('minus').onclick = ()=>zoom(1 / 1.26);

function toggleFocus() {
    let f = document.body.classList.toggle('focus');
    $('expand').innerHTML = icon(f ? 'shrink' : 'expand');
    $('expand').title = f ? 'Exit focus mode (F)' : 'Focus mode (F)';
    $('expand').setAttribute('aria-label', $('expand').title);
    window.scrollTo(0, 0);
    redraw();
}
$('expand').onclick = toggleFocus;
let timer;

function notify(msg) {
    $('toast').textContent = msg;
    $('toast').style.display = 'block';
    clearTimeout(timer);
    timer = setTimeout(()=>$('toast').style.display = '', 2600);
}
$('capture').onclick = ()=>{
    let c = document.createElement('canvas');
    c.width = canvas.width;
    c.height = canvas.height;
    const cc = c.getContext('2d');
    cc.fillStyle = '#0b101c';
    cc.fillRect(0, 0, c.width, c.height);
    cc.drawImage(canvas, 0, 0);
    cc.scale(c.width / canvas.clientWidth, c.height / canvas.clientHeight);
    cc.fillStyle = '#fff';
    cc.font = '700 24px Space';
    cc.fillText($('title').textContent, 20, 40);
    cc.fillStyle = mint;
    cc.font = 'italic 18px Georgia';
    cc.fillText($('formula').textContent, 20, 68, canvas.clientWidth - 40);
    const a = document.createElement('a');
    a.download = 'MathVerse-' + names[tab].replaceAll(' ', '-') + '.png';
    a.href = c.toDataURL('image/png');
    a.click();
    notify('Graph exported as PNG');
};
function info() {
    if (running) setRun(false);
    $('dtitle').setAttribute('lang','en');
    $('dtitle').textContent = 'Using MathVerse';
    $('article').innerHTML = '<p>Choose a course and a lab. On a phone, swipe the course bar. Open <strong>Learn</strong> to choose English or Urdu for theory, a worked example and practice. The controls use English. The progress counter opens all lessons. Copy the address to share the current lesson. Slider settings are kept until you reload.</p><p>On graphs with zoom controls, drag to rotate or pan. In DSA, use Previous and Next step to inspect the algorithm. In physics labs, adjust the inputs to compare predictions. Use the wheel, pinch, or press + and − to zoom. The home icon restores the view. The camera saves a PNG.</p><p><strong>Keyboard</strong> &nbsp; F opens focus mode. Esc exits it. Space plays or pauses. Use the arrow keys on the graph to move it.</p><p><strong>Custom functions</strong> &nbsp; In 3D Graphing, enter an expression and press Enter or the check mark. Use x, y, pi, e, +, −, *, /, ^, sin, cos, tan, exp, log, ln, abs and sqrt. Angles are in radians. Try cos(x) + sin(y). Undefined and extreme values are omitted.</p>';
    $('modal').showModal();
}
$('learn').onclick = ()=>study();
$('help').onclick = ()=>info();
$('close').onclick = ()=>$('modal').close();
$('modal').onclick = (e)=>{
    if (e.target === $('modal') && !$('modal').matches(':hover')) $('modal').close();
};
let touches = new Map(), moved = false, dist = 0;

function zoom(factor, x = W / 2, y = H / 2) {
    if (fixedView()) return;
    const start = s.zoom;
    s.zoom = clamp(s.zoom * factor, tab === 5 ? .55 : .35, tab === 5 ? 1e10 : 10);
    const f = s.zoom / start;
    if (tab === 5) {
        setRun(false);
        const size = fractalScale();
        s.fx += (x - W / 2) * (f - 1) / size;
        s.fy -= (y - H / 2) * (f - 1) / size;
    } else if (!is3()) {
        s.dx = (s.dx + W / 2 - x) * f + x - W / 2;
        s.dy = (s.dy + H / 2 - y) * f + y - H / 2;
    }
    probing = null;
    redraw();
}

function move(dx, dy) {
    if (fixedView()) return;
    if (is3()) {
        s.az += dx * .008;
        s.el = clamp(s.el + dy * .007, (tab === 11 || tab === 16) ? .06 : -1.46, 1.52);
    } else if (tab === 5) {
        setRun(false);
        s.fx -= dx / fractalScale();
        s.fy += dy / fractalScale();
    } else {
        s.dx += dx;
        s.dy += dy;
    }
    probing = null;
    redraw();
}

function separation() {
    const [a, b] = touches.values();
    return hypot(a[0] - b[0], a[1] - b[1]);
}
canvas.onpointerdown = (e)=>{
    if (fixedView()) return;
    canvas.setPointerCapture(e.pointerId);
    touches.set(e.pointerId, [
        e.clientX,
        e.clientY
    ]);
    moved = touches.size > 1;
    if (moved) dist = separation();
};
canvas.onpointermove = (e)=>{
    const p = touches.get(e.pointerId);
    if (!p) return;
    let dx = e.clientX - p[0], dy = e.clientY - p[1];
    if (!moved && hypot(dx, dy) < 3) return;
    moved = true;
    touches.set(e.pointerId, [
        e.clientX,
        e.clientY
    ]);
    if (touches.size === 1) move(dx, dy);
    else {
        let d = separation();
        if (dist && d) zoom(d / dist);
        dist = d;
    }
};
canvas.onpointerup = (e)=>{
    touches.delete(e.pointerId);
    if (!moved && tab === 0) {
        setRun(false);
        probing = [
            e.offsetX,
            e.offsetY
        ];
        redraw();
    } else if (!moved && tab === 5) zoom(1.8, e.offsetX, e.offsetY);
    redraw();
};
canvas.onpointercancel = (e)=>{
    touches.delete(e.pointerId);
    redraw();
};
canvas.onwheel = (e)=>{
    if (fixedView()) return;
    e.preventDefault();
    zoom(exp(clamp(-e.deltaY * .00155, -.6, .6)), e.offsetX, e.offsetY);
};
document.addEventListener('keydown', (e)=>{
    if ($('modal').open) return;
    if (e.key === 'Escape') {
        if ($('menu')) closeMenu();
        else if (document.body.classList.contains('focus')) toggleFocus();
        return;
    }
    if (e.ctrlKey || e.metaKey || e.altKey || [
        'INPUT',
        'SELECT'
    ].includes(e.target.tagName)) return;
    if (e.key.toLowerCase() === 'f') {
        closeMenu();
        toggleFocus();
    }
    if (e.code === 'Space' && !e.target.closest('button')) {
        e.preventDefault();
        play();
    }
    if (e.key === '+' || e.key === '=') zoom(1.25);
    if (e.key === '-') zoom(.8);
    if (e.target === canvas && e.key.startsWith('Arrow')) {
        e.preventDefault();
        move(e.key === 'ArrowRight' ? 14 : e.key === 'ArrowLeft' ? -14 : 0, e.key === 'ArrowDown' ? 14 : e.key === 'ArrowUp' ? -14 : 0);
    }
});
window.addEventListener('resize', ()=>{
    closeMenu();
    redraw();
});
