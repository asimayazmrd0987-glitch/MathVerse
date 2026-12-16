"use strict";

function labPanel(pre) {
    const display = ()=>section('Display', axes());
    switch(tab){
        case 7:
            return section('', pre('Limit example'), range('gap', 'Distance h', .001, 1.5, .001, 3)) + readings('Approach x', 'Value from left', 'Value from right', 'Function at point', 'Two-sided limit') + display();
        case 8:
            return section('', pre('Function'), field('Sample point', options('rule', [
                'Left endpoint',
                'Right endpoint',
                'Midpoint'
            ])), range('n', 'Rectangles', 1, 100, 1, 0), range('upper', 'Upper bound', .1, 4, .01)) + readings('Width Δx', 'Approximation', 'Exact integral', 'Absolute error') + display();
        case 9:
            return section('', pre('Function'), range('degree', 'Degree n', 0, 18, 1, 0), range('at', 'Compare at x', -4, 4, .05)) + readings('Function f(x)', 'Polynomial Pₙ(x)', 'Absolute error') + display();
        case 10:
            return section('', pre('Surface'), range('a', 'Point x', -3, 3), range('b', 'Point y', -3, 3)) + readings('Height z', 'Slope in x', 'Slope in y', 'Gradient length') + section('Display', sw('plane', 'Tangent plane'), mesh(), axes());
        case 11:
            return section('', pre('Height function'), range('side', 'Square side L', 1, 4, .1, 1), range('partition', 'Columns per side', 1, 28, 1, 0)) + readings('Number of boxes', 'Midpoint volume', 'Exact volume', 'Absolute error') + section('Display', palette(), axes());
        case 12:
            return section('', range('mass', 'Mass', .5, 4, .1, 1, ' kg'), range('k', 'Stiffness', 1, 25, 1, 0, ' N/m'), range('amplitude', 'Amplitude', .1, 1, .05, 2, ' m'), timeSlider()) + readings('Period', 'Position', 'Velocity', 'Kinetic energy', 'Potential energy', 'Total energy');
        case 13:
            return section('', pre('Wave type'), range('hz', 'Frequency', .1, 2, .05, 2, ' Hz'), range('lambda', 'Wavelength', 1, 8, .1, 1, ' m'), range('amplitude', 'Amplitude', .1, 1, .05, 2, ' m'), timeSlider()) + readings('Period', 'Wave speed', 'Peak amplitude') + (s.p === 0 ? section('Display', sw('components', 'Component waves')) : '');
        case 14:
            return section('', range('radius', 'Radius', .5, 3, .1, 1, ' m'), range('period', 'Period', 1, 12, .1, 1, ' s'), timeSlider()) + readings('Angular speed', 'Speed', 'Acceleration') + section('Display', sw('velocity', 'Velocity vector'), sw('accel', 'Acceleration vector'));
    }
}

function timeSlider() {
    return range('time', 'Time', 0, 30, .01, 2, ' s');
}

function tickLab(dt) {
    elapsed += dt;
    switch(tab){
        case 7:
            s.gap = max(.001, s.gap * exp(-.98 * dt));
            sync('gap');
            if (s.gap <= .001) setRun(false);
            break;
        case 8:
        case 9:
        case 11:
            {
                const [key, limit, speed] = tab === 8 ? [
                    'n',
                    100,
                    7
                ] : tab === 9 ? [
                    'degree',
                    18,
                    1.3
                ] : [
                    'partition',
                    28,
                    2
                ];
                if (elapsed >= 1 / speed) {
                    elapsed -= 1 / speed;
                    s[key] = min(limit, s[key] + 1);
                    sync(key);
                }
                if (s[key] === limit) setRun(false);
                break;
            }
        case 10:
            s.a = 2.5 * sin(elapsed * .55);
            s.b = 2 * cos(elapsed * .55);
            sync('a');
            sync('b');
            break;
        default:
            s.time = min(30, s.time + dt);
            sync('time');
            if (s.time >= 30) setRun(false);
    }
}

function startLab() {
    elapsed = 0;
    if (tab === 7 && s.gap <= .001) s.gap = 1.5;
    if (tab === 8 && s.n === 100) s.n = 1;
    if (tab === 9 && s.degree === 18) s.degree = 0;
    if (tab === 11 && s.partition === 28) s.partition = 1;
    if (tab >= 12 && s.time >= 30) s.time = 0;
    [
        'n',
        'degree',
        'partition'
    ].forEach((key)=>{
        if ($(key)) sync(key);
    });
}

function drawFunction(f, color, from = -Infinity, to = Infinity, thickness = 3) {
    const pts = [];
    const x1 = max(0, cx + from * unit), x2 = min(W, cx + to * unit);
    for(let pixel = x1; pixel <= x2; pixel += 1.5){
        const x = (pixel - cx) / unit;
        pts.push(proj(x, clamp(f(x), -200, 200)));
    }
    if (pts.length) poly(pts, color, thickness);
}

function limitView() {
    const [, expr, a, f, point, limit] = limitModels[s.p], left = a - s.gap, right = a + s.gap;
    formula('<span>f(x)</span> = ' + expr);
    if (s.p === 1) {
        drawFunction(()=>-1, mint, -Infinity, 0);
        drawFunction(()=>1, mint, 0);
    } else drawFunction((x)=>x === 0 && s.p === 2 ? 1 : f(x), mint);
    for (const [x, c] of [
        [
            left,
            gold
        ],
        [
            right,
            lilac
        ]
    ]){
        const p = proj(x, f(x));
        line(proj(x, 0), p, c, 1.6, [
            4,
            4
        ]);
        dot(p, 6, c, 8);
    }
    const hole = proj(a, [
        2,
        -1,
        1
    ][s.p]);
    dot(hole, 6, mint);
    dot(hole, 4, '#10141e');
    if (s.p === 1) dot(proj(0, 1), 6, mint);
    showRead(a, fmt(f(left), 6), fmt(f(right), 6), point, limit);
    legend([
        [
            gold,
            'From left'
        ],
        [
            lilac,
            'From right'
        ],
        [
            mint,
            'Function'
        ]
    ]);
}

function riemannView() {
    const [, expr, f] = areaModels[s.p], r = riemann(s.p, s.upper, s.n, [
        0,
        1,
        .5
    ][s.rule]);
    formula('<span>f(x)</span> = ' + expr + ' &nbsp; · &nbsp; [0, ' + fmt(s.upper) + ']');
    for (const { x, width, height } of r.rectangles){
        const [u, v] = proj(x, height);
        ctx.fillStyle = height >= 0 ? '#55eacb46' : '#a482f066';
        ctx.strokeStyle = height >= 0 ? '#5ce9ceae' : lilac;
        ctx.lineWidth = min(1.3, width * unit / 3);
        ctx.fillRect(u, v, width * unit, cy - v);
        ctx.strokeRect(u, v, width * unit, cy - v);
    }
    drawFunction(f, gold);
    showRead(fmt(s.upper / s.n, 4), fmt(r.sum, 6), fmt(r.exact, 6), fmt(abs(r.sum - r.exact), 7));
    legend([
        [
            mint,
            'Rectangles'
        ],
        [
            gold,
            'Curve'
        ]
    ]);
}

function seriesView() {
    const [, expr, f] = seriesModels[s.p], p = (x)=>taylor(s.p, x, s.degree);
    formula('<span>f(x)</span> = ' + expr + ' &nbsp; · &nbsp; n = ' + s.degree);
    drawFunction(f, mint, -Infinity, Infinity, 4);
    drawFunction(p, gold, -Infinity, Infinity, 2.5);
    const a = proj(s.at, f(s.at)), b = proj(s.at, p(s.at));
    line(proj(s.at, 0), a, '#dfe9ff88', 1, [
        4,
        4
    ]);
    line(a, b, lilac, 2, [
        4,
        4
    ]);
    dot(a, 7, mint);
    dot(b, 4, gold);
    showRead(fmt(f(s.at), 7), fmt(p(s.at), 7), fmt(abs(p(s.at) - f(s.at)), 9));
    legend([
        [
            mint,
            'Function'
        ],
        [
            gold,
            'Maclaurin polynomial'
        ]
    ]);
}

function tangentView() {
    const [a, b] = [
        s.a,
        s.b
    ], r = tangentAt(s.p, a, b);
    formula('<span>z</span> = ' + partialModels[s.p][1]);
    surface();
    const plane = (x, y)=>proj(x, y, r.plane(x, y));
    const d = 1.32;
    if (s.plane) {
        const corners = [
            [
                -d,
                -d
            ],
            [
                -d,
                d
            ],
            [
                d,
                d
            ],
            [
                d,
                -d
            ],
            [
                -d,
                -d
            ]
        ].map(([x, y])=>plane(x + a, y + b));
        poly(corners, '#fff9e4', 1.4, '#fff6cd47');
        for(let i = -.99; i <= 1; i += .33){
            line(plane(a + i, b - d), plane(a + i, b + d), '#fff9e477');
            line(plane(a - d, b + i), plane(a + d, b + i), '#fff9e477');
        }
        arrow(plane(a - d, b), plane(a + d, b), gold, 3);
        arrow(plane(a, b - d), plane(a, b + d), lilac, 3);
        legend([
            [
                gold,
                'x tangent'
            ],
            [
                lilac,
                'y tangent'
            ]
        ]);
    } else legend([]);
    ball(plane(a, b), 7);
    showRead(fmt(r.z, 4), fmt(r.u, 4), fmt(r.v, 4), fmt(hypot(r.u, r.v), 4));
}

function volumeView() {
    const r = volume(s.p, s.side, s.partition);
    formula('<span>z</span> = ' + solids[s.p][1] + ' &nbsp; · &nbsp; [0, ' + fmt(s.side) + ']²');
    const p = (x, y, z)=>proj(x - s.side / 2, y - s.side / 2, z);
    const depth = (c)=>c.x * sa - c.y * ca;
    const face = (path, rgb, light)=>poly(path, '#0b182ea6', s.partition > 19 ? .5 : 1, 'rgb(' + rgb.map((x)=>round(x * light)).join(',') + ')');
    if (s.axes) {
        for(let i = 0; i <= 4; i++){
            line(p(i, 0, 0), p(i, 4, 0), axisColor);
            line(p(0, i, 0), p(4, i, 0), axisColor);
            label(i, ...p(i, -.14, 0));
            if (i) label(i, ...p(-.14, i, 0));
        }
        for (const [t, q] of [
            [
                'x',
                [
                    4.45,
                    0,
                    0
                ]
            ],
            [
                'y',
                [
                    0,
                    4.45,
                    0
                ]
            ],
            [
                'z',
                [
                    0,
                    0,
                    4.6
                ]
            ]
        ]){
            arrow(p(0, 0, 0), p(...q), axisColor);
            label(t, ...p(...q.map((n)=>n * 1.06)), mint, 17);
        }
    }
    for (const { x, y, z, step } of r.cells.sort((a, b)=>depth(a) - depth(b))){
        const x1 = x + step, y1 = y + step, X = sa > 0 ? x1 : x, Y = ca > 0 ? y : y1;
        const rgb = ramps[s.pal][clamp(round(1023 * z / 4), 0, 1023)];
        face([
            p(X, y, 0),
            p(X, y1, 0),
            p(X, y1, z),
            p(X, y, z),
            p(X, y, 0)
        ], rgb, .65);
        face([
            p(x, Y, 0),
            p(x1, Y, 0),
            p(x1, Y, z),
            p(x, Y, z),
            p(x, Y, 0)
        ], rgb, .82);
        face([
            p(x, y, z),
            p(x1, y, z),
            p(x1, y1, z),
            p(x, y1, z),
            p(x, y, z)
        ], rgb, 1);
    }
    showRead(s.partition ** 2, fmt(r.sum, 5), fmt(r.exact, 5), fmt(abs(r.sum - r.exact), 6));
}

function springView() {
    const o = oscillator(s.mass, s.k, s.amplitude, s.time);
    formula('<span>x(t)</span> = A cos(√(k/m) t)');
    const width = min(W * .79, H * 1.25), x0 = W / 2 - width / 2, x1 = W / 2 + width / 2, y = H * .395;
    const size = clamp(width * .105, 30, 72), x = W / 2 + o.x * width * .32;
    line([
        x0,
        y - size
    ], [
        x0,
        y + size * .5
    ], textColor, 4);
    line([
        x0,
        y + size * .5
    ], [
        x1,
        y + size * .5
    ], axisColor, 2);
    line([
        W / 2,
        y - size
    ], [
        W / 2,
        y + size * .68
    ], textColor, 1.2, [
        5,
        5
    ]);
    label('x = 0', W / 2, y + size * .68 + 13);
    const a = [];
    for(let i = 0; i <= 360; i++){
        const u = i / 360;
        a.push([
            x0 + (x - size / 2 - x0) * u + size * .078 * sin(TAU * 12 * u),
            y + size * .24 * sin(TAU * 12 * u)
        ]);
    }
    poly(a, mint, 2.5);
    ctx.beginPath();
    ctx.roundRect(x - size / 2, y - size / 2, size, size, 6);
    const g = ctx.createLinearGradient(x, y - size / 2, x, y + size / 2);
    g.addColorStop(0, '#ffdfaa');
    g.addColorStop(1, '#e0873d');
    ctx.fillStyle = g;
    ctx.fill();
    label(fmt(s.mass) + ' kg', x, y, '#21130a', size < 45 ? 10 : 14);
    const total = o.ke + o.pe;
    [
        [
            o.ke,
            'Kinetic',
            mint
        ],
        [
            o.pe,
            'Potential',
            gold
        ]
    ].forEach(([value, text, c], i)=>{
        const Y = H * .63 + i * min(66, H * .113);
        label(text, x0, Y, textColor, 14, 'left');
        label(value.toFixed(2) + ' J', x1, Y, c, 14, 'right');
        line([
            x0,
            Y + 19
        ], [
            x1,
            Y + 19
        ], '#283448', 9);
        if (value > .0001) line([
            x0,
            Y + 19
        ], [
            x0 + width * value / total,
            Y + 19
        ], c, 9);
    });
    showRead(fmt(o.period, 3) + ' s', fmt(o.x, 3) + ' m', fmt(o.v, 3) + ' m/s', fmt(o.ke, 3) + ' J', fmt(o.pe, 3) + ' J', fmt(total, 3) + ' J');
}

function waveView() {
    formula(s.p === 0 ? '<span>y</span> = 2A sin(kx) cos(ωt)' : '<span>y</span> = A sin(kx − ωt)');
    const unitX = .85 * W / 8, unitY = max(19, (H - 215) / 5.05);
    const p = (x, y)=>[
            W * .075 + x * unitX,
            H * .495 - y * unitY
        ];
    for(let i = 0; i <= 8; i++){
        line(p(i, -2), p(i, 2), gridColor);
        label(i, ...p(i, -2.23), textColor, 12);
    }
    for(let i = -2; i <= 2; i++){
        line(p(0, i), p(8, i), i === 0 ? axisColor : gridColor);
        label(i, ...p(-.29, i), textColor, 12);
    }
    label('x (m)', ...p(7.6, -2.49), textColor, 12);
    label('y (m)', ...p(.25, 2.36), textColor, 12);
    const points = Array.from({
        length: 721
    }, (_, i)=>wave(s.amplitude, s.lambda, s.hz, i / 90, s.time));
    const draw = (name, c, w)=>poly(points.map((m, i)=>p(i / 90, m[name])), c, w);
    if (s.p === 0 && s.components) {
        draw('right', lilac, 1.6);
        draw('left', gold, 1.6);
    }
    draw(s.p === 0 ? 'sum' : 'right', mint, 3.5);
    if (s.p === 0) for(let x = 0; x <= 8; x += s.lambda / 2)dot(p(x, 0), 3.6, 'white');
    showRead(fmt(1 / s.hz, 3) + ' s', fmt(s.hz * s.lambda, 3) + ' m/s', fmt(s.amplitude * (s.p === 0 ? 2 : 1)) + ' m');
    legend(s.p === 1 ? [
        [
            mint,
            'Traveling wave'
        ]
    ] : [
        ...s.components ? [
            [
                lilac,
                'Right'
            ],
            [
                gold,
                'Left'
            ]
        ] : [],
        [
            mint,
            'Sum'
        ],
        [
            '#fff',
            'Nodes'
        ]
    ]);
}

function circularView() {
    formula('<span>v</span> = 2πr / T  &nbsp; · &nbsp; a = v² / r');
    const m = circleMotion(s.radius, s.period, s.time);
    const step = min(W * .115, (H - 170) / 8.3), r = s.radius * step;
    const point = (x, y)=>[
            W / 2 + x * step,
            H * .51 - y * step
        ], a = point(0, 0), b = point(m.x, m.y);
    ctx.beginPath();
    ctx.arc(...a, r, 0, TAU);
    ctx.strokeStyle = '#6c89ae';
    ctx.lineWidth = 2;
    ctx.stroke();
    line(a, b, textColor, 1.4, [
        6,
        5
    ]);
    dot(a, 4, textColor);
    label(fmt(s.radius) + ' m', a[0], a[1] + 20);
    if (s.velocity) arrow(b, point(m.x + 1.45 * m.vx / m.speed, m.y + 1.45 * m.vy / m.speed), mint, 3.6, 12);
    if (s.accel) arrow(b, point(.28 * m.x, .28 * m.y), lilac, 3.6, 12);
    ball(b, 10);
    showRead(fmt(TAU / s.period, 3) + ' rad/s', fmt(m.speed, 3) + ' m/s', fmt(m.acc, 3) + ' m/s²');
    legend([
        ...s.velocity ? [
            [
                mint,
                'Velocity'
            ]
        ] : [],
        ...s.accel ? [
            [
                lilac,
                'Acceleration'
            ]
        ] : []
    ]);
}

function drawLab() {
    if (tab < 10) planar();
    if (is3()) {
        setup3();
        if (tab === 10) base3();
        else {
            unit = min(W / 7.65, (H - 138) / 7.4) * s.zoom;
            centerZ = 1.8;
            zScale = 1;
        }
    }
    [
        limitView,
        riemannView,
        seriesView,
        tangentView,
        volumeView,
        springView,
        waveView,
        circularView
    ][tab - 7]();
    if (is3()) compass();
}
