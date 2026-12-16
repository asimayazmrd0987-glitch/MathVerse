"use strict";
const limitModels = [
    [
        'Removable Hole',
        '(x² − 1) / (x − 1)',
        1,
        (x)=>x + 1,
        'undefined',
        '2'
    ],
    [
        'Jump Discontinuity',
        '−1 if x < 0,   1 if x ≥ 0',
        0,
        (x)=>x < 0 ? -1 : 1,
        '1',
        'Does not exist'
    ],
    [
        'Sine Limit',
        'sin(x) / x',
        0,
        (x)=>Math.sin(x) / x,
        'undefined',
        '1'
    ]
];
const areaModels = [
    [
        'Quadratic Area',
        'x² / 4',
        (x)=>x * x / 4,
        (x)=>x ** 3 / 12
    ],
    [
        'Sine Area',
        'sin(x)',
        Math.sin,
        (x)=>-Math.cos(x)
    ],
    [
        'Exponential Area',
        'e^(x/2)',
        (x)=>Math.exp(x / 2),
        (x)=>2 * Math.exp(x / 2)
    ]
];

function riemann(index, upper, count, sample) {
    const [, , f, F] = areaModels[index], width = upper / count;
    const rectangles = Array.from({
        length: count
    }, (_, i)=>({
            x: i * width,
            width,
            height: f((i + sample) * width)
        }));
    const sum = rectangles.reduce((a, r)=>a + r.width * r.height, 0);
    return {
        rectangles,
        sum,
        exact: F(upper) - F(0)
    };
}
const seriesModels = [
    [
        'Sine Series',
        'sin(x)',
        Math.sin,
        [
            0,
            1,
            0,
            -1
        ]
    ],
    [
        'Cosine Series',
        'cos(x)',
        Math.cos,
        [
            1,
            0,
            -1,
            0
        ]
    ],
    [
        'Exponential Series',
        'eˣ',
        Math.exp,
        [
            1
        ]
    ]
];

function taylor(index, x, degree) {
    const pattern = seriesModels[index][3];
    let total = 0, term = 1;
    for(let n = 0; n <= degree; n++){
        total += pattern[n % pattern.length] * term;
        term *= x / (n + 1);
    }
    return total;
}
const partialModels = [
    [
        'Wave Tangent',
        'sin(x) cos(y)',
        (x, y)=>sin(x) * cos(y),
        (x, y)=>cos(x) * cos(y),
        (x, y)=>-sin(x) * sin(y)
    ],
    [
        'Saddle Tangent',
        '(x² − y²) / 12',
        (x, y)=>(x * x - y * y) / 12,
        (x)=>x / 6,
        (x, y)=>-y / 6
    ],
    [
        'Bowl Tangent',
        '(x² + y²) / 16 − 1',
        (x, y)=>(x * x + y * y) / 16 - 1,
        (x)=>x / 8,
        (x, y)=>y / 8
    ]
];

function tangentAt(index, a, b) {
    const [, , f, fx, fy] = partialModels[index];
    const z = f(a, b), u = fx(a, b), v = fy(a, b);
    return {
        z,
        u,
        v,
        plane: (x, y)=>z + u * (x - a) + v * (y - b)
    };
}
const solids = [
    [
        'Parabolic Roof',
        '(x² + y²) / 8',
        (x, y)=>(x * x + y * y) / 8,
        (L)=>L ** 4 / 12
    ],
    [
        'Sloping Roof',
        '(x + y) / 2',
        (x, y)=>(x + y) / 2,
        (L)=>L ** 3 / 2
    ],
    [
        'Product Surface',
        'xy / 4',
        (x, y)=>x * y / 4,
        (L)=>L ** 4 / 16
    ]
];

// Sum midpoint boxes over [0, side] squared.
function volume(index, side, count) {
    const [, , f, exact] = solids[index], step = side / count, cells = [];
    let sum = 0;
    for(let i = 0; i < count; i++)for(let j = 0; j < count; j++){
        const x = i * step, y = j * step, z = f(x + step / 2, y + step / 2);
        cells.push({
            x,
            y,
            z,
            step
        });
        sum += step * step * z;
    }
    return {
        cells,
        sum,
        exact: exact(side)
    };
}

// Horizontal, undamped spring released from rest. All quantities use SI units.
function oscillator(m, k, A, t) {
    const omega = sqrt(k / m), x = A * cos(omega * t), v = -A * omega * sin(omega * t);
    return {
        x,
        v,
        acc: -omega * omega * x,
        period: TAU / omega,
        ke: m * v * v / 2,
        pe: k * x * x / 2
    };
}

// Superpose equal-amplitude sinusoidal waves traveling in opposite directions.
function wave(A, lambda, hz, x, t) {
    const a = TAU * x / lambda, b = TAU * hz * t;
    const right = A * sin(a - b), left = A * sin(a + b);
    return {
        right,
        left,
        sum: right + left
    };
}

function circleMotion(radius, period, t) {
    const omega = TAU / period, angle = omega * t;
    const x = radius * cos(angle), y = radius * sin(angle);
    return {
        x,
        y,
        vx: -omega * y,
        vy: omega * x,
        ax: -omega * omega * x,
        ay: -omega * omega * y,
        speed: omega * radius,
        acc: radius * omega ** 2
    };
}
const additionalLabs = [
    [
        'Limits',
        limitModels,
        {
            gap: .55
        }
    ],
    [
        'Riemann sums',
        areaModels,
        {
            upper: 3,
            n: 6,
            rule: 2
        }
    ],
    [
        'Taylor series',
        seriesModels,
        {
            degree: 3,
            at: 2
        }
    ],
    [
        'Tangent planes',
        partialModels,
        {
            a: .7,
            b: .7,
            plane: true,
            mesh: true,
            amp: 1,
            phase: 0,
            freq: 1
        }
    ],
    [
        'Double integrals',
        solids,
        {
            side: 4,
            partition: 6,
            el: .52,
            az: .62
        }
    ],
    [
        'Mass and spring',
        [
            [
                'Spring Oscillator'
            ]
        ],
        {
            mass: 1,
            k: 9,
            amplitude: .7,
            time: 0
        }
    ],
    [
        'Waves',
        [
            [
                'Standing Waves'
            ],
            [
                'Traveling Wave'
            ]
        ],
        {
            hz: .5,
            lambda: 4,
            amplitude: .8,
            time: .15,
            components: true
        }
    ],
    [
        'Circular motion',
        [
            [
                'Uniform Circular Motion'
            ]
        ],
        {
            radius: 2,
            period: 5,
            time: .45,
            velocity: true,
            accel: true
        }
    ]
];
const routes = [
    'graphing',
    'derivatives',
    'descent',
    'line-integrals',
    'fourier',
    'fractals',
    'matrices',
    'limits',
    'riemann',
    'taylor',
    'tangent-planes',
    'double-integrals',
    'spring',
    'waves',
    'circular-motion'
];
const courses = [
    [
        'Calculus I',
        'calc',
        [
            7,
            1,
            8
        ]
    ],
    [
        'Calculus II',
        'fourier',
        [
            9,
            4
        ]
    ],
    [
        'Calculus III',
        'cube',
        [
            0,
            10,
            11,
            3,
            2
        ]
    ],
    [
        'Physics',
        'atom',
        [
            12,
            13,
            14
        ]
    ],
    [
        'More math',
        'matrix',
        [
            6,
            5
        ]
    ]
];
