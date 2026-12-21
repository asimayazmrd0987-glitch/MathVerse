"use strict";
const isAlgorithm = ()=>(tab >= 22 && tab <= 26)||tab===33||tab===34;
const fixedView = ()=>tab >= 12 && ![16,31,32].includes(tab);
let traceFrames = [];

function extendedPanel(pre) {
    const lab = (controls, metrics)=>section('', ...controls) + readings(...metrics);
    const r = range;
    const pct = ()=>r('t', 'Progress', 0, 100, .1, 1, '%');
    switch(tab){
        case 15:
            return lab([
                pre('Differential equation'),
                r('k', 'Rate k', .1, .85),
                r('y0', 'Initial value', .25, 2, .05),
                r('n', 'Euler steps', 2, 50, 1, 0),
                pct()
            ], [
                'Time',
                'Step size',
                'Exact solution',
                'Euler estimate',
                'Absolute error'
            ]);
        case 16:
            return lab([
                pre('Density model'),
                r('side', 'Cube side L', 1, 4, .1, 1),
                r('layers', 'Slices', 1, 28, 1, 0),
                r('t', 'Filled height', 0, 100, .1, 1, '%')
            ], [
                'Height z',
                'Volume filled',
                'Estimated mass',
                'Exact mass',
                'Absolute error'
            ]) + section('Display', palette(), axes());
        case 17:
            return lab([
                pre('Connection'),
                r('voltage', 'Supply', 1, 24, .5, 1, ' V'),
                r('r1', 'Resistance R₁', 5, 60, 1, 0, ' Ω'),
                r('r2', 'Resistance R₂', 5, 60, 1, 0, ' Ω')
            ], [
                'Equivalent R',
                'Source current',
                'Current I₁',
                'Current I₂',
                'Voltage V₁',
                'Voltage V₂',
                'Total power'
            ]);
        case 18:
            return lab([
                r('current', 'Signed current', -10, 10, .5, 1, ' A'),
                r('distance', 'Probe radius', 1, 8, .1, 1, ' cm')
            ], [
                'Magnetic field',
                'Current direction',
                'Circulation'
            ]);
        case 19:
            return lab([
                pre('Media'),
                r('n1', 'Upper index n₁', 1, 2.5, .01),
                r('n2', 'Lower index n₂', 1, 2.5, .01),
                r('theta', 'Incidence angle', 0, 89, .1, 1, '°')
            ], [
                'Reflected angle',
                'Refracted angle',
                'Critical angle',
                'Regime'
            ]);
        case 20:
            return lab([
                pre('Field'),
                r('gain', 'Strength k', .2, 2, .1, 1),
                r('time', 'Time', 0, 5, .01)
            ], [
                'Divergence',
                'Scalar curl',
                'Tracer x',
                'Tracer y'
            ]);
        case 21:
            return lab([
                pre('Matrix'),
                r('angle', 'Input angle', 0, 360, 1, 0, '°'),
                '<button class="aux" id="align">Find eigenvector</button>'
            ], [
                'Input vector v',
                'Output Av',
                'Determinant',
                'Eigenvalue at v'
            ]);
        case 27:
            return lab([
                pre('Lens type'),
                r('focal', 'Focal length |f|', 4, 20, .5, 1, ' cm'),
                r('object', 'Object distance', 2, 50, .5, 1, ' cm')
            ], [
                'Signed focal length',
                'Image distance',
                'Magnification',
                'Image type'
            ]);
        case 28:
            return lab([
                pre('Charge pair'),
                r('spacing', 'Separation', 1, 6, .1, 1, ' m'),
                r('probe', 'Probe height', -3, 3, .1, 1, ' m')
            ], [
                'Horizontal field',
                'Vertical field',
                'Field magnitude'
            ]);
        case 29:
            return lab([
                r('lenA', 'Length of a', .5, 4, .1, 1),
                r('lenB', 'Length of b', .5, 4, .1, 1),
                r('angle', 'Angle', 0, 180, 1, 0, '°')
            ], [
                'Dot product',
                'Scalar projection',
                'Angle type'
            ]);
    }
    traceFrames = traceFor(tab, s);
    s.frame = clamp(s.frame, 0, traceFrames.length - 1);
    const inputs = [
        pre([
            'Algorithm',
            'Search method',
            'Traversal',
            'Data structure',
            'Visit order'
        ][tab - 22])
    ];
    if (tab === 22) inputs.push('<form id="arrayForm"><label class="field"><span>Array values</span><input id="valuesInput" value="' + s.values.join(', ') + '" maxlength="60" aria-describedby="arrayHelp" autocomplete="off"></label>' + '<div id="arrayHelp" role="status">Enter 2–12 whole numbers from 1 to 99.</div>' + '<div class="steps"><button type="submit" class="aux">Apply</button><button type="button" class="aux" id="shuffle">Shuffle</button></div></form>');
    if (tab === 23) inputs.push(r('target', 'Target value', 1, 27, 1, 0));
    if (tab === 24) inputs.push(field('Start node', options('origin', 'ABCDEFGH'.split(''))));
    const metrics = [
        [
            'Comparisons',
            'Array writes',
            'Worst-case time'
        ],
        [
            'Inspections',
            'Search interval',
            'Worst-case time'
        ],
        [
            'Visited',
            'Frontier',
            'Time with adjacency lists'
        ],
        [
            'Current size',
            'Next out',
            'Removed'
        ],
        [
            'Visit order',
            'Visited',
            'Time'
        ]
    ][tab - 22];
    return section('', ...inputs) + section('Walkthrough', r('frame', 'Step', 0, traceFrames.length - 1, 1, 0), '<div class="steps"><button class="aux" id="prevStep">Previous</button><button class="aux" id="nextStep">Next step</button></div>', '<div id="stepText" role="status"></div>') + readings(...metrics);
}

function bindExtended() {
    if ($('origin')) $('origin').onchange = (e)=>{
        s.origin = +e.target.value;
        s.frame = 0;
        setRun(false);
        build();
    };
    if ($('arrayForm')) $('arrayForm').onsubmit = (event)=>{
        event.preventDefault();
        const a = parseArray($('valuesInput').value);
        if (!a) {
            $('arrayHelp').textContent = 'Use 2–12 numbers from 1 to 99, separated by commas or spaces.';
            $('arrayHelp').className = 'invalid';
            $('valuesInput').setAttribute('aria-invalid', 'true');
            $('valuesInput').focus();
            return;
        }
        s.values = a;
        s.frame = 0;
        setRun(false);
        build();
        $('valuesInput').focus();
    };
    if ($('shuffle')) $('shuffle').onclick = ()=>{
        const a = [
            ...s.values
        ];
        for(let i = a.length - 1; i > 0; i--){
            const j = floor(Math.random() * (i + 1));
            [a[i], a[j]] = [
                a[j],
                a[i]
            ];
        }
        s.values = a;
        s.frame = 0;
        setRun(false);
        build();
    };
    if ($('align')) $('align').onclick = ()=>{
        setRun(false);
        if (s.p === 3) {
            notify('No real eigenvectors');
            return;
        }
        const choices = [
            [
                45,
                135
            ],
            [
                0,
                90
            ],
            [
                0,
                180
            ]
        ][s.p];
        s.angle = s.angle === choices[0] ? choices[1] : choices[0];
        sync('angle');
        redraw();
    };
    if (isAlgorithm()) {
        for (const [id, delta] of [
            [
                'prevStep',
                -1
            ],
            [
                'nextStep',
                1
            ]
        ])$(id).onclick = ()=>{
            setRun(false);
            s.frame = clamp(s.frame + delta, 0, traceFrames.length - 1);
            sync('frame');
            redraw();
        };
    }
}

function changeExtended(key) {
    if (tab === 23 && key === 'target') {
        traceFrames = traceFor(tab, s);
        s.frame = 0;
        $('frame').max = traceFrames.length - 1;
        sync('frame');
    }
    if (tab === 19 && [
        'n1',
        'n2'
    ].includes(key)) {
        s.p = 3;
        $('p').value = '3';
        $('title').textContent = sets[tab][3][0];
    }
    if ([
        'target',
        'theta',
        'object',
        'frame'
    ].includes(key)) setRun(false);
}

function beginExtended() {
    elapsed = 0;
    if (isAlgorithm() && s.frame === traceFrames.length - 1) {
        s.frame = 0;
        sync('frame');
    }
    if ((tab === 15 || tab === 16) && s.t >= 100) s.t = 0;
    if (tab === 20 && s.time >= 5) s.time = 0;
}

function advanceExtended(dt) {
    if (isAlgorithm()) {
        elapsed += dt;
        const delay = tab === 22 ? .34 : .94;
        if (elapsed >= delay) {
            elapsed -= delay;
            s.frame = min(traceFrames.length - 1, s.frame + 1);
            sync('frame');
            if (s.frame === traceFrames.length - 1) setRun(false);
        }
        return;
    }
    if (tab === 15 || tab === 16) {
        s.t = min(100, s.t + dt * 10);
        sync('t');
        if (s.t === 100) setRun(false);
        return;
    }
    if (tab === 20) {
        s.time = min(5, s.time + dt * .6);
        sync('time');
        if (s.time === 5) setRun(false);
        return;
    }
    if (tab === 21 || tab === 29) {
        s.angle = (s.angle + dt * 22) % (tab === 21 ? 360 : 180);
        sync('angle');
        return;
    }
    s.time += dt;
}
// Fixed-size illustration frame inside the graph viewport, in CSS pixels.
function labBox() {
    const top = W < 540 ? 105 : 125, bottom = W < 540 ? 85 : 126;
    const w = W * .87, h = max(80, H - top - bottom), x = W / 2, y = top + h / 2;
    return {
        w,
        h,
        x,
        y,
        X: x - w / 2,
        Y: top,
        size: min(h, w)
    };
}

function axesBox(b, nx, ny, maxX, maxY) {
    const { X, Y, w, h } = b;
    const f = (x, y)=>[
            X + x * w / maxX,
            Y + h - y * h / maxY
        ];
    for(let i = 0; i <= nx; i++){
        const u = i * maxX / nx;
        line(f(u, 0), f(u, maxY), gridColor);
        label(fmt(u), ...f(u, -.05 * maxY), textColor, 12);
    }
    for(let i = 0; i <= ny; i++){
        const v = i * maxY / ny;
        line(f(0, v), f(maxX, v), gridColor);
        label(fmt(v), ...f(-.023 * maxX, v), textColor, 12, 'right');
    }
    line(f(0, 0), f(maxX, 0), axisColor);
    line(f(0, 0), f(0, maxY), axisColor);
    return f;
}

function odeView() {
    const model = odeModel(s.p, s.k, s.y0, s.n), T = 3 * s.t / 100;
    const b = labBox();
    b.X += 24;
    b.w -= 40;
    b.h -= 25;
    const height = max(1, ceil(max(s.y0, model.exact(3), model.approx(3)) * 1.13));
    const f = axesBox(b, 6, 5, 3, height);
    formula('<span>dy/dt</span> = ' + [
        'ky',
        '−ky',
        'ky (1 − y/5)'
    ][s.p]);
    for(let i = 0; i < 16; i++)for(let j = 0; j < 11; j++){
        const t = (i + .5) * 3 / 16, y = (j + .5) * height / 11;
        const p = f(t, y), d = atan2(-model.rhs(y) * b.h / height, b.w / 3), r = min(b.w / 44, b.h / 30);
        line([
            p[0] - r * cos(d),
            p[1] - r * sin(d)
        ], [
            p[0] + r * cos(d),
            p[1] + r * sin(d)
        ], '#607597', 1.5);
    }
    poly(Array.from({
        length: 181
    }, (_, i)=>f(i / 60, model.exact(i / 60))), mint, 3);
    const nodes = model.samples.map((y, i)=>f(i * model.h, y));
    poly(nodes, gold, 2);
    nodes.forEach((p)=>dot(p, s.n > 24 ? 2 : 3, gold));
    line(f(T, 0), f(T, height), textColor, 1, [
        4,
        4
    ]);
    dot(f(T, model.exact(T)), 6, mint, 8);
    dot(f(T, model.approx(T)), 4, gold);
    label('t', b.X + b.w + 16, b.Y + b.h, mint, 16);
    label('y', b.X, b.Y - 16, mint, 16);
    showRead(fmt(T, 3), fmt(model.h, 4), fmt(model.exact(T), 5), fmt(model.approx(T), 5), fmt(abs(model.exact(T) - model.approx(T)), 5));
    legend([
        [
            mint,
            'Exact'
        ],
        [
            gold,
            'Euler'
        ],
        [
            '#829bbd',
            'Slopes'
        ]
    ]);
}

function tripleView() {
    setup3();
    const a = s.side / 2, r = tripleModel(s.p, s.side, s.layers, s.t / 100);
    unit = min(W / 7.9, (H - 155) / 7.25) * s.zoom;
    centerZ = a;
    zScale = 1;
    const ring = (z)=>[
            [
                -a,
                -a
            ],
            [
                a,
                -a
            ],
            [
                a,
                a
            ],
            [
                -a,
                a
            ],
            [
                -a,
                -a
            ]
        ].map(([x, y])=>proj(x, y, z));
    const edge = '#97b1d890';
    const top = ring(s.side), base = ring(0);
    poly(base, edge, 1.3);
    for(let i = 0; i < 4; i++)line(base[i], top[i], edge, 1.2, [
        5,
        5
    ]);
    for(let j = 0; j < s.layers && r.z > 0; j++){
        const z = j * r.h, lo = ring(z), hi = ring(z + r.h);
        const color = ramps[s.pal][round((.1 + .82 * (j + .5) / s.layers) * 1023)];
        const rgb = (v)=>'rgb(' + color.map((n)=>round(n * v)).join(',') + ')';
        for (const i of [
            ca >= 0 ? 0 : 2,
            sa >= 0 ? 1 : 3
        ]){
            poly([
                lo[i],
                lo[i + 1],
                hi[i + 1],
                hi[i],
                lo[i]
            ], '#172c4655', 1.45, rgb(i % 2 ? .7 : .95));
        }
        if (j === s.layers - 1) poly(hi, mint, 1.6, rgb(1));
    }
    poly(top, edge, 1.3, null, [
        5,
        5
    ]);
    if (s.axes) {
        compass(W - (W < 520 ? 48 : 75), W < 520 ? 115 : 162);
    }
    formula('<span>∭ ρ dV</span> &nbsp; · &nbsp; ρ = ' + [
        '1',
        'z',
        'z²'
    ][s.p]);
    showRead(fmt(r.z, 3), fmt(s.side * s.side * r.z, 4), fmt(r.mass, 5), fmt(r.exact, 5), fmt(abs(r.mass - r.exact), 6));
    legend([
        [
            mint,
            'Cut at z = ' + fmt(r.z)
        ]
    ]);
}

function packet(a, b, t, c) {
    const f = t - floor(t);
    dot([
        a[0] + (b[0] - a[0]) * f,
        a[1] + (b[1] - a[1]) * f
    ], 4, c, 9);
}

function circuitView() {
    const b = labBox(), u = b.w * .87, h = min(b.h * .82, u * .64);
    const P = (i, j)=>[
            b.x + u * i,
            b.y + h * j
        ];
    const m = circuit(s.p, s.voltage, s.r1, s.r2);
    formula('<span>V</span> = IR &nbsp; · &nbsp; P = VI');
    const wire = (a, z, i)=>{
        line(a, z, '#6b88aa', 2.6);
        if (i > 0) packet(a, z, s.time * min(2, .25 + i), mint);
    };
    function resistor(x, y, n, c) {
        const zig = Array.from({
            length: 13
        }, (_, j)=>P(x + (j - 6) * .018, y + (j === 0 || j === 12 ? 0 : j % 2 ? .038 : -.038)));
        poly(zig, c, 3);
        label('R' + n + ' · ' + s['r' + n] + ' Ω', ...P(x, y - .155), c, W < 500 ? 12 : 15);
    }
    wire(P(-.48, -.055), P(-.48, -.35), m.I);
    wire(P(-.48, .49), P(-.48, .055), m.I);
    line(P(-.55, -.055), P(-.41, -.055), mint, 4);
    line(P(-.52, .055), P(-.44, .055), textColor, 4);
    label(s.voltage + ' V', ...P(-.32, 0), mint, 14);
    label('+', ...P(-.55, -.14), mint, 15);
    label('−', ...P(-.55, .14), textColor, 15);
    if (s.p) {
        wire(P(-.48, -.35), P(-.17, -.35), m.I);
        wire(P(-.17, -.35), P(-.17, .20), m.i2);
        for(let j = 0; j < 2; j++){
            const y = j ? .20 : -.35, i = j ? m.i2 : m.i1;
            wire(P(-.17, y), P(.032, y), i);
            resistor(.14, y, j + 1, j ? lilac : gold);
            wire(P(.248, y), P(.48, y), i);
            dot(P(-.17, y), 4, mint);
            dot(P(.48, y), 4, mint);
        }
        wire(P(.48, -.35), P(.48, .20), m.i1);
        wire(P(.48, .20), P(.48, .49), m.I);
    } else {
        wire(P(-.48, -.35), P(-.338, -.35), m.I);
        resistor(-.23, -.35, 1, gold);
        wire(P(-.122, -.35), P(.122, -.35), m.I);
        resistor(.23, -.35, 2, lilac);
        wire(P(.338, -.35), P(.48, -.35), m.I);
        wire(P(.48, -.35), P(.48, .49), m.I);
    }
    wire(P(.48, .49), P(-.48, .49), m.I);
    showRead(fmt(m.R, 3) + ' Ω', fmt(m.I, 3) + ' A', fmt(m.i1, 3) + ' A', fmt(m.i2, 3) + ' A', fmt(m.v1, 3) + ' V', fmt(m.v2, 3) + ' V', fmt(m.power, 3) + ' W');
    legend([
        [
            mint,
            'Conventional current'
        ]
    ]);
}

function magneticView() {
    const { size, x, y } = labBox(), u = size / 18, dir = Math.sign(s.current);
    formula('<span>B</span> = μ₀ |I| / (2πr)');
    for(let j = 1; j <= 8; j++){
        const circle = (t)=>[
                x + u * j * cos(t),
                y - u * j * sin(t)
            ];
        if (dir) {
            const c = j < 4 ? mint : blue;
            ctx.globalAlpha = .95 - .058 * j;
            poly(Array.from({
                length: 145
            }, (_, i)=>circle(TAU * i / 144)), c, 1.45);
            const angle = dir * s.time * (.35 + abs(s.current) / j * .22);
            for(let k = 0; k < 4; k++){
                const a = angle + k * PI / 2;
                arrow(circle(a - dir * .12), circle(a), c, 1, 6);
            }
            ctx.globalAlpha = 1;
        }
    }
    line([
        x,
        y
    ], [
        x + u * s.distance,
        y
    ], gold, 2.1, [
        5,
        4
    ]);
    dot([
        x,
        y
    ], min(16, u * .85), '#394964');
    label(dir > 0 ? '⊙' : dir < 0 ? '⊗' : '0', x, y, 'white', min(26, u * 1.3));
    ball([
        x + u * s.distance,
        y
    ], 6);
    showRead(fmt(wireB(s.current, s.distance), 3) + ' µT', dir > 0 ? 'Out of page' : dir < 0 ? 'Into page' : 'Off', dir > 0 ? 'Counterclockwise' : dir < 0 ? 'Clockwise' : 'None');
    legend([
        [
            gold,
            'Probe · ' + fmt(s.distance) + ' cm'
        ]
    ]);
}

function glassView() {
    const b = labBox(), { x, y } = b, l = b.size * .48;
    const m = refract(s.n1, s.n2, s.theta), a = s.theta * PI / 180;
    formula('<span>n₁ sin θ₁</span> = n₂ sin θ₂');
    ctx.fillStyle = '#3677c62e';
    ctx.fillRect(0, y, W, H - y);
    line([
        0,
        y
    ], [
        W,
        y
    ], blue, 1.8);
    line([
        x,
        y - l
    ], [
        x,
        y + l
    ], axisColor, 1.5, [
        5,
        5
    ]);
    label('n₁ = ' + s.n1, b.X, y - 25, textColor, 14, 'left');
    label('n₂ = ' + s.n2, b.X, y + 25, textColor, 14, 'left');
    const c = [
        x,
        y
    ], i = [
        x - l * sin(a),
        y - l * cos(a)
    ], r = [
        2 * x - i[0],
        i[1]
    ];
    arrow(i, c, gold, 3);
    packet(i, c, s.time, gold);
    arrow(c, r, lilac, m.out === null ? 3 : 1.6);
    packet(c, r, s.time, lilac);
    if (m.out !== null) {
        let beta = m.out * PI / 180;
        const z = [
            x + l * sin(beta),
            y + l * cos(beta)
        ];
        arrow(c, z, mint, 3.4);
        packet(c, z, s.time, mint);
    }
    dot(c, 4, 'white');
    showRead(fmt(s.theta) + '°', m.out === null ? 'None' : fmt(m.out, 2) + '°', m.critical === null ? 'None' : fmt(m.critical) + '°', m.out === null ? 'Total internal reflection' : 'Transmission');
    legend([
        [
            gold,
            'Incident'
        ],
        [
            lilac,
            'Reflected'
        ],
        ...m.out === null ? [] : [
            [
                mint,
                'Refracted'
            ]
        ]
    ]);
}
// Uniform coordinate scale keeps angles and projections geometrically correct.
function squarePlot(limit) {
    const { size, x, y } = labBox(), u = size / (2 * limit);
    const P = (a, b)=>[
            x + a * u,
            y - b * u
        ];
    for(let j = -floor(limit); j <= limit; j++){
        const color = j ? gridColor : axisColor;
        line(P(j, -limit), P(j, limit), color);
        line(P(-limit, j), P(limit, j), color);
    }
    label('x', x + size / 2 + 11, y);
    label('y', x, y - size / 2 - 10);
    return P;
}

function vectorView() {
    const { gain: k, time: t, p } = s;
    const [a, b, c, d] = fieldMaps[p];
    const start = p === 1 ? .45 : p === 3 ? .75 : 2.15;
    const at = (time)=>flow(p, k, start, 0, time);
    const point = at(t);
    // Zoom out smoothly to follow expanding flows.
    const edge = max(3.6, hypot(...point) * 1.18), u = labBox().size / (2 * edge);
    const { x, y } = labBox(), P = (i, j)=>[
            x + u * i,
            y - u * j
        ];
    formula('<span>F(x,y)</span> = k ' + [
        '(−y, x)',
        '(x, y)',
        '(−x, −y)',
        '(x/4 − y, x + y/4)'
    ][p]);
    for(let i = -6; i <= 6; i++)for(let j = -6; j <= 6; j++){
        if (i === 0 && j === 0) continue;
        const [dx, dy] = linear(fieldMaps[p], i, j), r = hypot(dx, dy);
        const f = edge / 6.6, L = .83 * Math.tanh(k * r / 4) / r;
        arrow(P(i * f, j * f), P(f * (i + dx * L), f * (j + dy * L)), r < 4 ? mint : blue, 1.6, min(6, 1 + r * k));
    }
    const trail = Array.from({
        length: 181
    }, (_, i)=>P(...at(i * t / 180)));
    poly(trail, gold, 2.5);
    ball(trail.at(-1), 7);
    showRead(fmt(k * (a + d)), fmt(k * (c - b)), fmt(point[0], 4), fmt(point[1], 4));
    legend([
        [
            blue,
            'Field'
        ],
        [
            gold,
            'Path'
        ],
        [
            textColor,
            '±' + fmt(edge) + ' units'
        ]
    ]);
}

function eigenView() {
    const { m, x, y, u, v, eigenvalue: e } = eigenState(s.p, s.angle), P = squarePlot(3.5);
    const [a, b, c, d] = m;
    formula('<span>A</span> = <b class="matrixRows"><i>' + a + '</i> <i>' + b + '</i> <i>' + c + '</i> <i>' + d + '</i></b>');
    poly(Array.from({
        length: 181
    }, (_, i)=>P(...linear(m, cos(i * PI / 90), sin(i * PI / 90)))), lilac, 1.5, null, [
        4,
        5
    ]);
    line(P(-3.4 * x, -3.4 * y), P(3.4 * x, 3.4 * y), axisColor, 1.4, [
        5,
        6
    ]);
    arrow(P(0, 0), P(u, v), gold, 5, 13);
    arrow(P(0, 0), P(x, y), mint, 3, 10);
    dot(P(u, v), 4, gold);
    dot(P(0, 0), 4, 'white');
    const pair = (a, b)=>'(' + fmt(a) + ', ' + fmt(b) + ')';
    showRead(pair(x, y), pair(u, v), fmt(a * d - b * c), e === null ? s.p === 3 ? 'No real λ' : 'Not aligned' : fmt(e));
    legend([
        [
            mint,
            'v'
        ],
        [
            gold,
            'Av'
        ],
        [
            lilac,
            'Mapped circle'
        ]
    ]);
}

function algorithmView() {
    const f = traceFrames[s.frame], last = s.frame === traceFrames.length - 1;
    $('prevStep').disabled = s.frame === 0;
    $('nextStep').disabled = last;
    if ($('stepText').textContent !== f.msg) $('stepText').textContent = f.msg;
    const b = labBox(), { x, y, w, h } = b, fs = min(17, w / 22);
    const block = (x, y, w, h, c)=>{
        ctx.beginPath();
        ctx.roundRect(x, y, w, h, min(8, w * .18));
        ctx.fillStyle = c;
        ctx.fill();
    };
    if (tab === 22 || tab === 23) {
        const sort = tab === 22, arr = sort ? f.a : searchValues, step = w / arr.length;
        const base = y + h * .33, tallest = max(...arr);
        formula(sort ? '<span>n</span> = ' + arr.length + ' &nbsp; · &nbsp; Ascending order' : '<span>Target</span> = ' + s.target);
        arr.forEach((v, i)=>{
            const current = sort ? f.active.includes(i) : i === f.i;
            const inactive = !sort && (i < f.lo || i > f.hi);
            const c = inactive ? '#35445f' : sort && last || current && f.found ? mint : current ? gold : blue;
            const height = (.06 + .67 * v / tallest) * h, X = b.X + (i + .5) * step;
            const bar = min(110, step * .78);
            block(X - bar / 2, base - height, bar, height, c);
            label(v, X, base - height - 14, inactive ? axisColor : 'white', fs);
            label(i, X, base + 18, current ? gold : textColor, 12);
        });
        if (sort) {
            if (f.aux.length) {
                const msg = 'Buffer  [ ' + f.aux.join(', ') + ' ]';
                label(msg, x, base + 36, gold, min(fs * .87, w / (.54 * msg.length)));
            }
            showRead(f.comparisons, f.writes, (s.p === 3||s.p===5) ? 'O(n log n)' : 'O(n²)');
        } else showRead(f.count, f.lo > f.hi ? 'Empty' : f.lo + ' … ' + f.hi, s.p ? 'O(n)' : 'O(log n)');
        legend([
            [
                blue,
                sort ? 'Value' : 'Candidate'
            ],
            [
                gold,
                sort ? 'Active' : 'Inspect'
            ],
            [
                mint,
                sort ? 'Sorted' : 'Found'
            ]
        ]);
    } else if (tab === 25) {
        const queue = s.p === 1, next = queue ? 0 : f.a.length - 1;
        formula(queue ? 'First in · first out' : 'Last in · first out');
        const width = min(w / 5, h / 5, 78), height = width * .8;
        const size = f.a.length;
        if (!size) label(s.frame === 0 ? 'Empty · play to insert 12' : 'All five items removed', x, y, textColor, 17);
        f.a.forEach((v, i)=>{
            const X = queue ? x + width * (i - (size - 1) / 2) : x, Y = queue ? y : y + height * ((size - 1) / 2 - i);
            block(X - width * .44, Y - height * .45, width * .88, height * .90, i === next ? gold : blue);
            label(v, X, Y, '#081420', 16);
            if (i === next) label(queue ? 'Front' : 'Top', X, Y - height * .45 - 15, gold, 13);
        });
        label('Removed   ' + (f.out.join('  →  ') || '—'), x, y + h * .47, mint, fs * .91);
        showRead(size, f.a[next] ?? '—', f.out.join(', ') || '—');
        legend([
            [
                gold,
                'Next out'
            ],
            [
                blue,
                'Stored'
            ]
        ]);
    } else {
        const tree = tab === 26, values = tree ? treeNodes : Array.from({
            length: 8
        }, (_, i)=>letter(i));
        const places = tree ? [
            [
                0,
                0
            ],
            [
                -.26,
                .4
            ],
            [
                .26,
                .4
            ],
            [
                -.4,
                .8
            ],
            [
                -.13,
                .8
            ],
            [
                .13,
                .8
            ],
            [
                .4,
                .8
            ]
        ] : [
            [
                0,
                0
            ],
            [
                -.25,
                .28
            ],
            [
                .25,
                .28
            ],
            [
                -.4,
                .56
            ],
            [
                0,
                .56
            ],
            [
                .4,
                .56
            ],
            [
                -.22,
                .84
            ],
            [
                .22,
                .84
            ]
        ];
        const nodes = places.map(([i, j])=>[
                x + i * w,
                y + (j - .43) * h * .91
            ]);
        const edges = tree ? Array.from({
            length: 6
        }, (_, i)=>[
                floor(i / 2),
                i + 1
            ]) : graphEdges;
        const order = tree ? f.order : f.order.map(letter);
        formula(tree ? 'Binary search tree' : '<span>Start</span> = ' + letter(s.origin) + ' &nbsp; · &nbsp; Undirected graph');
        for (const [i, j] of edges)line(nodes[i], nodes[j], axisColor, 2);
        if (!tree) for (const [i, j] of f.tree)line(nodes[i], nodes[j], mint, 3);
        nodes.forEach(([X, Y], i)=>{
            const r = min(23, h * .092, w * .061);
            const c = i === f.i ? gold : order.includes(values[i]) ? mint : !tree && f.pending.includes(i) ? lilac : blue;
            dot([
                X,
                Y
            ], r, c, i === f.i ? 11 : 0);
            dot([
                X,
                Y
            ], r - 2, '#121d34');
            label(values[i], X, Y, c, min(18, r));
        });
        const trace = order.join(' → ') || '—';
        label(trace, x, y + .507 * h, mint, min(16, w / max(1, trace.length * .64)));
        if (tree) showRead(order.join(', ') || '—', order.length + ' / 7', 'O(n)');
        else showRead(order.length + ' / 8', f.pending.map(letter).join(' · ') || '—', 'O(V + E)');
        legend([
            [
                gold,
                'Current'
            ],
            [
                mint,
                'Visited'
            ],
            [
                blue,
                'Unvisited'
            ]
        ]);
    }
}

function lensView() {
    const b = labBox(), d = s.object, { f, i, m, kind } = lensState(s.p, s.focal, d), finite = isFinite(i);
    formula('<span>1/f</span> = 1/dₒ + 1/dᵢ');
    const extent = max(d, abs(f), finite ? abs(i) : 0) * 1.18;
    const u = b.w / (2 * extent), P = (a, h)=>[
            b.x + a * u,
            b.y - h
        ];
    const H0 = min(b.h * .31, b.h * .38 / (finite ? abs(m) : 1)), r = b.h * .45;
    line(P(-extent, 0), P(extent, 0), axisColor, 1.6);
    for (const side of [
        -1,
        1
    ]){
        const F = side * abs(f);
        dot(P(F, 0), 3, textColor);
        label(side > 0 ? 'F₂' : 'F₁', ...P(F, -17), textColor, 12);
        arrow(P(0, s.p ? side * r : 0), P(0, s.p ? 0 : side * r), blue, 3, 10);
    }
    ctx.save();
    ctx.beginPath();
    ctx.rect(b.X, b.Y, b.w, b.h);
    ctx.clip();
    for (const [h, slope, color] of [
        [
            H0,
            -H0 / f,
            gold
        ],
        [
            0,
            -H0 / d,
            lilac
        ]
    ]){
        const A = P(-d, H0), B = P(0, h), C = P(extent, h + extent * slope);
        poly([
            A,
            B,
            C
        ], color, 1.8);
        packet(A, B, s.time * .52, color);
        packet(B, C, s.time * .52, color);
        if (i < 0) line(B, P(i, m * H0), color, 1.6, [
            5,
            5
        ]);
    }
    ctx.restore();
    arrow(P(-d, 0), P(-d, H0), mint, 4, min(11, H0 * .45));
    if (finite) arrow(P(i, 0), P(i, H0 * m), '#ff839d', 4, min(11, abs(H0 * m) * .45));
    showRead(f + ' cm', finite ? fmt(i) + ' cm' : '∞', finite ? fmt(m, 3) : 'Undefined', kind);
    legend([
        [
            mint,
            'Object'
        ],
        [
            blue,
            'Lens'
        ],
        ...finite ? [
            [
                '#ff839d',
                'Image'
            ]
        ] : []
    ]);
}

function chargeView() {
    const { p, spacing, probe } = s, { x, y, size } = labBox(), unit1 = size / 8.6;
    const P = (i, j)=>[
            x + i * unit1,
            y - j * unit1
        ];
    formula('<span>E</span> = Σ k q r̂ / r² &nbsp; · &nbsp; |q| = 1 nC');
    for(let i = -7; i <= 7; i++)for(let j = -7; j <= 7; j++){
        const a = i * .56, b = j * .56, e = electric(p, spacing, a, b);
        if (!e || hypot(abs(a) - spacing / 2, b) < .42) continue;
        const v = hypot(...e);
        if (v < 1e-8) continue;
        const L = .44 / v, A = P(a, b), B = P(a + e[0] * L, b + e[1] * L);
        const c = v > 3 ? mint : blue;
        arrow(A, B, c, 1.35, unit1 * .11);
        const t = (s.time * .6 + .03 * (i + j) + 1) % 1;
        dot([
            A[0] + t * (B[0] - A[0]),
            A[1] + t * (B[1] - A[1])
        ], 1.6, c);
    }
    for (const side of [
        -1,
        1
    ]){
        const pos = p === 0 ? side < 0 : p === 1, pt = P(side * spacing / 2, 0);
        dot(pt, min(17, unit1 * .42), pos ? '#ff8191' : blue, 15);
        label(pos ? '+' : '−', ...pt, '#0b1625', 18);
    }
    const e = electric(p, spacing, 0, probe), v = hypot(...e);
    if (v > 1e-9) arrow(P(0, probe), P(.94 * e[0] / v, probe + .94 * e[1] / v), gold, 3, 8);
    ball(P(0, probe), 7);
    showRead(...[
        ...e,
        v
    ].map((n)=>fmt(n, 4) + ' N/C'));
    legend([
        [
            gold,
            'Probe'
        ],
        [
            blue,
            'Direction'
        ],
        [
            mint,
            'Above 3 N/C'
        ]
    ]);
}

function dotView() {
    const { lenA: a, lenB: b, angle } = s, { x, y, dot: value } = dotModel(a, b, angle);
    const box = labBox(), u = min(box.w / 8.8, box.h / 5.3);
    const P = (x, y)=>[
            box.x + x * u,
            box.y + (1.6 - y) * u
        ];
    formula('<span>a · b</span> = |a| |b| cos θ');
    for(let j = -4; j <= 4; j++)line(P(j, -.5), P(j, 4.25), gridColor);
    for(let j = 0; j <= 4; j++)line(P(-4.25, j), P(4.25, j), j ? gridColor : axisColor);
    arrow(P(0, 0), P(a, 0), mint, 4, 11);
    arrow(P(0, 0), P(x, y), lilac, 3.5, 10);
    line(P(x, y), P(x, -.29), gold, 1.7, [
        5,
        5
    ]);
    if (abs(x) > .001) arrow(P(0, -.29), P(x, -.29), gold, 3, min(8, u * abs(x) / 2));
    dot(P(0, 0), 4, 'white');
    label(fmt(angle, 1) + '°', ...P(0, -.72), textColor, 14);
    showRead(fmt(value, 4), fmt(x, 4), angle === 90 ? 'Right' : angle > 90 ? angle === 180 ? 'Straight' : 'Obtuse' : angle === 0 ? 'Zero' : 'Acute');
    legend([
        [
            mint,
            'Vector a'
        ],
        [
            lilac,
            'Vector b'
        ],
        [
            gold,
            'Projection'
        ]
    ]);
}

function drawExtended() {
    [
        odeView,
        tripleView,
        circuitView,
        magneticView,
        glassView,
        vectorView,
        eigenView,
        algorithmView,
        algorithmView,
        algorithmView,
        algorithmView,
        algorithmView,
        lensView,
        chargeView,
        dotView
    ][tab - 15]();
}
