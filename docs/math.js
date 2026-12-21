"use strict";
const { PI, cos, sin, sqrt, abs, atan2, min, max, hypot, exp, round, floor, ceil, pow, log2 } = Math, TAU = 2 * PI;
const clamp = (v, a, b)=>max(a, min(b, v)), fmt = (v, d = 2)=>Number(v.toFixed(d)).toString();
const surfaces = [
    [
        'Wave Surface',
        'sin(x) * cos(y)'
    ],
    [
        'Radial Ripple',
        'cos(sqrt(x^2+y^2)*2) / (1+0.2*(x^2+y^2))'
    ],
    [
        'Saddle',
        '(x^2 - y^2) / 12'
    ],
    [
        'Gaussian Bell',
        '2*exp(-(x^2+y^2)/4)'
    ],
    [
        'Egg Crate',
        '(cos(2*x)+cos(2*y))/2'
    ],
    [
        'Paraboloid',
        '(x^2+y^2)/16 - 1'
    ]
];

// Parse expressions without evaluating JavaScript. Powers associate right to left.
function compile(source) {
    const str = source.toLowerCase().replaceAll('π', 'pi').replace(/[·×]/g, '*').replace(/−/g, '-').replace(/²/g, '^2').replace(/³/g, '^3').trim();
    if (!str || str.length > 100) throw Error('Enter an expression with up to 100 characters.');
    const tokens = str.match(/\d*\.\d+|\d+\.?|asin|acos|atan|sinh|cosh|tanh|sin|cos|tan|sqrt|cbrt|abs|exp|log10|log|ln|pi|[^\s]/g);
    if(tokens.some((t,j)=>j>0&&Number.isFinite(+t)&&Number.isFinite(+tokens[j-1])))throw Error('Check your decimal points or insert * between numbers.');
    const funcs = {
        sin,
        cos,
        tan: Math.tan, asin:Math.asin, acos:Math.acos, atan:Math.atan,
        sinh:Math.sinh, cosh:Math.cosh, tanh:Math.tanh, log10:Math.log10, cbrt:Math.cbrt,
        sqrt,
        abs,
        exp,
        log: Math.log,
        ln: Math.log
    };
    let i = 0;
    function atom() {
        const t = tokens[i++];
        let a;
        if (t === '-' || t === '+') {
            const u = atom();
            return t === '-' ? (x, y)=>-u(x, y) : u;
        }
        if (t === '(' || Object.hasOwn(funcs, t)) {
            if (t !== '(' && tokens[i++] !== '(') throw Error('Use parentheses, for example sin(x).');
            const u = sum();
            if (tokens[i++] !== ')') throw Error('Check your parentheses.');
            const fn = funcs[t];
            a = fn ? (x, y)=>fn(u(x, y)) : u;
        } else if (t === 'x') a = (x)=>x;
        else if (t === 'y') a = (x, y)=>y;
        else if (t === 'pi' || t === 'e' || Number.isFinite(+t)) {
            const n = t === 'pi' ? PI : t === 'e' ? Math.E : +t;
            a = ()=>n;
        } else throw Error('Use x, y, numbers and supported functions. See Examples.');
        if (tokens[i] === '^') {
            i++;
            const b = atom(), c = a;
            return (x, y)=>pow(c(x, y), b(x, y));
        }
        return a;
    }
    function term() {
        let a = atom();
        while(i < tokens.length && ![
            '+',
            '-',
            ')'
        ].includes(tokens[i])){
            const t = tokens[i];
            if (t === '*' || t === '/') i++;
            const b = atom(), c = a;
            a = t === '/' ? (x, y)=>c(x, y) / b(x, y) : (x, y)=>c(x, y) * b(x, y);
        }
        return a;
    }
    function sum() {
        let a = term();
        while(tokens[i] === '+' || tokens[i] === '-'){
            const t = tokens[i++], b = term(), c = a;
            a = t === '+' ? (x, y)=>c(x, y) + b(x, y) : (x, y)=>c(x, y) - b(x, y);
        }
        return a;
    }
    const result = sum();
    if (i !== tokens.length) throw Error('Check your expression.');
    for(let k = 0; k < 25; k++)if (Number.isFinite(result(k % 5 - 2, floor(k / 5) - 2))) return result;
    for(let k = 0; k < 50; k++)if (Number.isFinite(result(4.5 * sin(k), 4.5 * cos(3 * k)))) return result;
    for(let x=-100;x<=100;x++)if(Number.isFinite(result(x,0))||Number.isFinite(result(x,x)))return result;
    throw Error('No real values found. Check the domain and any division by zero.');
}
const calculus = [
    [
        'Sine Curve',
        'sin(x)',
        sin,
        cos,
        (x)=>-cos(x)
    ],
    [
        'Quadratic',
        'x² / 4',
        (x)=>x * x / 4,
        (x)=>x / 2,
        (x)=>x * x * x / 12
    ],
    [
        'Cubic',
        'x³ / 6 − x',
        (x)=>x ** 3 / 6 - x,
        (x)=>x * x / 2 - 1,
        (x)=>x ** 4 / 24 - x * x / 2
    ],
    [
        'Cosine Curve',
        'cos(x)',
        cos,
        (x)=>-sin(x),
        sin
    ]
];
const bowls = [
    [
        'Circular Bowl',
        '(x² + y²) / 2',
        1,
        0,
        1
    ],
    [
        'Elliptic Bowl',
        '0.2x² + 0.8y²',
        .4,
        0,
        1.6
    ],
    [
        'Tilted Valley',
        '0.5x² + 0.65xy + 0.5y²',
        1,
        .65,
        1
    ]
];

function bowl(i, x, y) {
    const [, , a, b, c] = bowls[i];
    return (a * x * x + 2 * b * x * y + c * y * y) / 2;
}

// Follow the negative gradient of a quadratic until the gradient is small.
function trajectory(s) {
    const [, , a, b, c] = bowls[s.p], path = [];
    let x = s.x, y = s.y;
    for(let k = 0; k <= 500; k++){
        path.push([
            x,
            y,
            bowl(s.p, x, y)
        ]);
        const u = a * x + b * y, v = b * x + c * y;
        if (hypot(u, v) < .002) break;
        x -= s.rate * u;
        y -= s.rate * v;
    }
    return path;
}
const curves = [
    [
        'Helix',
        '(2 cos t, 2 sin t, t/π)',
        (t)=>[
                2 * cos(t),
                2 * sin(t),
                t / PI
            ],
        (t)=>[
                -2 * sin(t),
                2 * cos(t),
                1 / PI
            ],
        4 * PI
    ],
    [
        'Wavy Circle',
        '(2 cos t, 2 sin t, sin 3t)',
        (t)=>[
                2 * cos(t),
                2 * sin(t),
                sin(3 * t)
            ],
        (t)=>[
                -2 * sin(t),
                2 * cos(t),
                3 * cos(3 * t)
            ],
        TAU
    ],
    [
        'Trefoil Knot',
        '(sin t + 2sin 2t, cos t − 2cos 2t, −sin 3t)',
        (t)=>[
                sin(t) + 2 * sin(2 * t),
                cos(t) - 2 * cos(2 * t),
                -sin(3 * t)
            ],
        (t)=>[
                cos(t) + 4 * cos(2 * t),
                -sin(t) + 4 * sin(2 * t),
                -3 * cos(3 * t)
            ],
        TAU
    ]
];
const integrands = [
    'Arc length   ∫ ds',
    'Density   ∫ (1 + z/4) ds',
    'Work   ∫ (−y, x, 0) · dr'
];

// Midpoint quadrature over the parameter interval, using the correct scalar or vector integrand.
function integral(s) {
    const [, , r, d, T] = curves[s.p], n = 1000, h = s.t * .01 * T / n;
    let val = 0;
    for(let i = 0; i < n; i++){
        const t = (i + .5) * h, [x, y, z] = r(t), [a, b, c] = d(t);
        val += h * (s.field === 2 ? x * b - y * a : hypot(a, b, c) * (s.field === 1 ? 1 + z / 4 : 1));
    }
    return val;
}
const fourierShapes = [
    [
        'Five-point Star',
        (t)=>{
            let i = floor(t * 10 / TAU), f = t * 10 / TAU - i;
            let p = (j)=>[
                    (j % 2 ? .43 : 1) * cos(PI / 2 + j * PI / 5),
                    (j % 2 ? .43 : 1) * sin(PI / 2 + j * PI / 5)
                ];
            return p(i).map((x, k)=>x * (1 - f) + f * p(i + 1)[k]);
        }
    ],
    [
        'Heart',
        (t)=>[
                sin(t) ** 3,
                (13 * cos(t) - 5 * cos(2 * t) - 2 * cos(3 * t) - cos(4 * t)) / 16
            ]
    ],
    [
        'Butterfly',
        (t)=>{
            let r = (exp(cos(t)) - 2 * cos(4 * t) + sin(t / 12) ** 5) / 4.2;
            return [
                r * sin(t),
                r * cos(t)
            ];
        },
        12 * PI
    ],
    [
        'Square',
        (t)=>{
            const m = max(abs(cos(t)), abs(sin(t)));
            return [
                .78 * cos(t) / m,
                .78 * sin(t) / m
            ];
        }
    ],
    [
        'Flower',
        (t)=>[
                cos(t) * cos(3 * t),
                sin(t) * cos(3 * t)
            ]
    ]
];
const coeffs = {};

// Sample a closed path, keep frequencies from −100 through 100, and sort by magnitude.
function fourier(i) {
    if (coeffs[i]) return coeffs[i];
    const [, fn, period = TAU] = fourierShapes[i], n = 1200, a = Array.from({
        length: n
    }, (_, k)=>fn(k * period / n)), z = [];
    for(let j = -100; j <= 100; j++){
        let u = 0, v = 0;
        for(let k = 0; k < n; k++){
            let [x, y] = a[k], t = j * k * TAU / n;
            u += x * cos(t) + y * sin(t);
            v += y * cos(t) - x * sin(t);
        }
        const r = hypot(u, v) / n;
        if (r > 1e-7) z.push([
            r,
            atan2(v, u),
            j
        ]);
    }
    return coeffs[i] = z.sort((a, b)=>b[0] - a[0]);
}

function endpoint(list, t, visit) {
    let x = 0, y = 0;
    for (const [r, angle, f] of list){
        const q = angle + TAU * t * f, u = x + r * cos(q), v = y + r * sin(q);
        if (visit) visit(x, y, u, v, r);
        x = u;
        y = v;
    }
    return [
        x,
        y
    ];
}
const matrices = [
    [
        'Rotate & Stretch',
        [
            1,
            0,
            0,
            1
        ]
    ],
    [
        'Shear',
        [
            1,
            .85,
            0,
            1
        ]
    ],
    [
        'Reflection',
        [
            -1,
            0,
            0,
            1
        ]
    ],
    [
        'Projection',
        [
            1,
            0,
            0,
            0
        ]
    ],
    [
        'Custom',
        [
            1,
            0,
            0,
            1
        ]
    ]
];

function transform(s) {
    let [a, b, c, d] = s.entries, k = s.angle * PI / 180, u = cos(k), v = sin(k);
    return [
        (a * u - c * v) * s.sx,
        (b * u - d * v) * s.sy,
        (a * v + c * u) * s.sx,
        (b * v + d * u) * s.sy
    ];
}
