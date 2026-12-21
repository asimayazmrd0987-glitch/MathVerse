"use strict";
// Lab IDs are persistent keys. Append new IDs so saved progress keeps its meaning.
const extension = [
    [
        'Differential equations',
        'ode',
        [
            'Exponential Growth',
            'Exponential Decay',
            'Logistic Growth'
        ],
        {
            y0: 1,
            k: .55,
            n: 8,
            t: 72
        }
    ],
    [
        'Triple integrals',
        'triple-integrals',
        [
            'Uniform Density',
            'Density Increases with z',
            'Quadratic Density'
        ],
        {
            side: 3,
            layers: 7,
            t: 66,
            az: .63,
            el: .49
        }
    ],
    [
        'DC circuits',
        'circuits',
        [
            'Series Circuit',
            'Parallel Circuit'
        ],
        {
            voltage: 9,
            r1: 15,
            r2: 30,
            time: 0
        }
    ],
    [
        'Magnetic field',
        'magnetism',
        [
            'Straight Wire'
        ],
        {
            current: 4,
            distance: 4,
            time: 0
        }
    ],
    [
        'Refraction',
        'refraction',
        [
            'Air to Glass',
            'Glass to Air',
            'Water to Air',
            'Custom Media'
        ],
        {
            n1: 1,
            n2: 1.5,
            theta: 45,
            time: 0
        }
    ],
    [
        'Vector fields',
        'vector-fields',
        [
            'Rotation',
            'Source',
            'Sink',
            'Spiral'
        ],
        {
            gain: 1,
            time: 0
        }
    ],
    [
        'Eigenvectors',
        'eigenvectors',
        [
            'Symmetric Map',
            'Diagonal Map',
            'Shear Map',
            'Quarter Turn'
        ],
        {
            angle: 18
        }
    ],
    [
        'Sorting',
        'sorting',
        [
            'Bubble Sort',
            'Insertion Sort',
            'Selection Sort',
            'Merge Sort', 'Quick Sort', 'Heap Sort'
        ],
        {
            values: [
                8,
                3,
                6,
                1,
                9,
                4,
                2,
                7,
                5
            ],
            frame: 0
        }
    ],
    [
        'Searching',
        'searching',
        [
            'Binary Search',
            'Linear Search'
        ],
        {
            target: 17,
            frame: 0
        }
    ],
    [
        'Graph traversal',
        'graphs',
        [
            'Breadth-first Search',
            'Depth-first Search'
        ],
        {
            origin: 0,
            frame: 0
        }
    ],
    [
        'Stacks and queues',
        'structures',
        [
            'Stack · LIFO',
            'Queue · FIFO'
        ],
        {
            frame: 3
        }
    ],
    [
        'Tree traversal',
        'trees',
        [
            'Inorder Traversal',
            'Preorder Traversal',
            'Postorder Traversal',
            'Level Order'
        ],
        {
            frame: 0
        }
    ],
    [
        'Thin lenses',
        'lenses',
        [
            'Converging Lens',
            'Diverging Lens'
        ],
        {
            focal: 10,
            object: 25,
            time: 0
        }
    ],
    [
        'Electric fields',
        'electric-fields',
        [
            'Electric Dipole',
            'Two Positive Charges',
            'Two Negative Charges'
        ],
        {
            spacing: 3,
            probe: 1.5,
            time: 0
        }
    ],
    [
        'Dot product',
        'dot-product',
        [
            'Vector Projection'
        ],
        {
            angle: 52,
            lenA: 3,
            lenB: 2.6
        }
    ]
];
for (const [name, route, titles, config] of extension){
    additionalLabs.push([
        name,
        titles.map((t)=>[
                t
            ]),
        config
    ]);
    routes.push(route);
}
courses.splice(0, courses.length, [
    'Calculus I',
    'calc',
    [
        7,
        1,
        8
    ]
], [
    'Calculus II',
    'fourier',
    [
        9,
        15,
        4
    ]
], [
    'Calculus III',
    'cube',
    [
        0,
        10,
        11,
        16,
        20,
        3,
        2
    ]
], [
    'Physics',
    'atom',
    [
        12,
        13,
        14,
        17,
        28,
        18,
        19,
        27
    ]
], [
    'Algebra & more',
    'matrix',
    [
        29,
        6,
        21,
        5
    ]
], [
    'DSA',
    'nodes',
    [
        22,
        23,
        24,
        25,
        26
    ]
]);
// Exact solution and explicit Euler samples over 0 <= t <= 3.
function odeModel(p, k, y0, n) {
    const rate = p === 1 ? -k : k;
    const rhs = (y)=>rate * y * (p === 2 ? 1 - y / 5 : 1);
    const exact = (t)=>p === 2 ? 5 / (1 + (5 / y0 - 1) * exp(-k * t)) : y0 * exp(rate * t);
    const h = 3 / n, samples = [
        y0
    ];
    for(let i = 0; i < n; i++)samples.push(samples[i] + h * rhs(samples[i]));
    const approx = (t)=>{
        const i = clamp(floor(t / h), 0, n - 1);
        return samples[i] + (t / h - i) * (samples[i + 1] - samples[i]);
    };
    return {
        rhs,
        exact,
        approx,
        h,
        samples
    };
}
// Horizontal slices of [0,L]^3. Mass below z is integrated exactly as well as numerically.
function tripleModel(mode, L, n, fraction) {
    const z = L * fraction, h = z / n;
    const density = (u)=>mode === 0 ? 1 : mode === 1 ? u : u * u;
    const slices = Array.from({
        length: n
    }, (_, i)=>density((i + .5) * h));
    const mass = L * L * h * slices.reduce((a, b)=>a + b, 0);
    const exact = L * L * z ** (mode + 1) / (mode + 1);
    return {
        z,
        h,
        slices,
        mass,
        exact
    };
}

function circuit(p, V, a, b) {
    const R = p ? a * b / (a + b) : a + b, I = V / R;
    return {
        R,
        I,
        i1: p ? V / a : I,
        i2: p ? V / b : I,
        v1: p ? V : I * a,
        v2: p ? V : I * b,
        power: I * V
    };
}
// Ideal long wire. r in centimetres, result in microtesla.
const wireB = (amps, r)=>20 * abs(amps) / r;

function refract(n1, n2, theta) {
    const r = n1 / n2 * sin(theta * PI / 180);
    return {
        critical: n1 > n2 ? Math.asin(n2 / n1) * 180 / PI : null,
        out: r > 1 + 1e-12 ? null : Math.asin(clamp(r, -1, 1)) * 180 / PI
    };
}
const fieldMaps = [
    [
        0,
        -1,
        1,
        0
    ],
    [
        1,
        0,
        0,
        1
    ],
    [
        -1,
        0,
        0,
        -1
    ],
    [
        .25,
        -1,
        1,
        .25
    ]
];
const linear = (m, x, y)=>[
        m[0] * x + m[1] * y,
        m[2] * x + m[3] * y
    ];

function flow(p, k, x, y, t) {
    const [a, , c] = fieldMaps[p], r = exp(a * k * t), u = c * k * t;
    return [
        r * (x * cos(u) - y * sin(u)),
        r * (x * sin(u) + y * cos(u))
    ];
}
const eigenMaps = [
    [
        2,
        1,
        1,
        2
    ],
    [
        2,
        0,
        0,
        .5
    ],
    [
        1,
        1,
        0,
        1
    ],
    [
        0,
        -1,
        1,
        0
    ]
];

function eigenState(p, angle) {
    const m = eigenMaps[p], x = cos(angle * PI / 180), y = sin(angle * PI / 180);
    const [u, v] = linear(m, x, y), cross = x * v - y * u;
    return {
        m,
        x,
        y,
        u,
        v,
        cross,
        eigenvalue: abs(cross) < 1e-7 ? x * u + y * v : null
    };
}

function lensState(p, f, d) {
    f = p ? -f : f;
    const i = d === f ? Infinity : f * d / (d - f);
    return {
        f,
        i,
        m: -i / d,
        kind: !isFinite(i) ? 'At infinity' : i < 0 ? 'Virtual · upright' : 'Real · inverted'
    };
}
// Positions in m. Charges are +/- 1 nC. Electric field in N/C.
function electric(p, spacing, x, y) {
    let ex = 0, ey = 0;
    for (const side of [
        -1,
        1
    ]){
        const q = p === 0 ? -side : p === 1 ? 1 : -1, dx = x - side * spacing / 2, r = hypot(dx, y);
        if (r < 1e-8) return null;
        ex += 8.98755 * q * dx / r ** 3;
        ey += 8.98755 * q * y / r ** 3;
    }
    return [
        ex,
        ey
    ];
}

function dotModel(a, b, angle) {
    const x = b * cos(angle * PI / 180), y = b * sin(angle * PI / 180);
    return {
        x,
        y,
        dot: a * x
    };
}
// Each algorithm produces immutable frames to support both stepping and reverse playback.
const searchValues = [
    1,
    3,
    4,
    7,
    9,
    12,
    14,
    17,
    20,
    23,
    26
];
const graphEdges = [
    [
        0,
        1
    ],
    [
        0,
        2
    ],
    [
        1,
        3
    ],
    [
        1,
        4
    ],
    [
        2,
        4
    ],
    [
        2,
        5
    ],
    [
        3,
        6
    ],
    [
        4,
        6
    ],
    [
        4,
        7
    ],
    [
        5,
        7
    ]
];
const treeNodes = [
    8,
    4,
    12,
    2,
    6,
    10,
    14
];
const letter = (i)=>String.fromCharCode(65 + i);

function parseArray(input) {
    const tokens = input.trim().split(/[,\s]+/);
    if (tokens.length < 2 || tokens.length > 12 || !tokens.every((t)=>/^[1-9][0-9]?$/.test(t))) return null;
    return tokens.map(Number);
}

function sortTrace(p, values) {
    const a = [
        ...values
    ], frames = [];
    let comparisons = 0, writes = 0;
    const snap = (msg, active = [], aux = [])=>frames.push({
            a: [
                ...a
            ],
            msg,
            active,
            comparisons,
            writes,
            aux: [
                ...aux
            ]
        });
    function compare(i, j) {
        comparisons++;
        snap('Compare ' + a[i] + ' and ' + a[j], [
            i,
            j
        ]);
        return a[i] > a[j];
    }
    function swap(i, j) {
        [a[i], a[j]] = [
            a[j],
            a[i]
        ];
        writes += 2;
        snap('Swap positions ' + i + ' and ' + j, [
            i,
            j
        ]);
    }
    snap('Start with the input array');
    if (p === 0) {
        for(let end = a.length - 1; end > 0; end--){
            let changed = false;
            for(let j = 0; j < end; j++)if (compare(j, j + 1)) {
                swap(j, j + 1);
                changed = true;
            }
            if (!changed) break;
        }
    } else if (p === 1) {
        for(let i = 1; i < a.length; i++)for(let j = i; j > 0 && compare(j - 1, j); j--)swap(j - 1, j);
    } else if (p === 2) {
        for(let i = 0; i < a.length - 1; i++){
            let small = i;
            for(let j = i + 1; j < a.length; j++)if (compare(small, j)) small = j;
            if (small !== i) swap(i, small);
        }
    } else if (p === 4) {
        function quick(lo, hi) {
            if (lo >= hi) return;
            snap('Choose pivot '+a[hi]+' at index '+hi,[hi]);
            let i=lo;
            for(let j=lo;j<hi;j++)if(!compare(j,hi)){
                if(i!==j)swap(i,j);
                i++;
            }
            if(i!==hi)swap(i,hi);
            snap('Pivot fixed at index '+i,[i]);
            quick(lo,i-1); quick(i+1,hi);
        }
        quick(0,a.length-1);
    } else if (p === 5) {
        function sink(i,n){
            while(2*i+1<n){
                let j=2*i+1;
                if(j+1<n && compare(j+1,j))j++;
                if(!compare(j,i))break;
                swap(i,j);i=j;
            }
        }
        for(let i=floor(a.length/2)-1;i>=0;i--)sink(i,a.length);
        snap('Max heap ready. The root is the largest value.',[0]);
        for(let i=a.length-1;i>0;i--){
            swap(0,i);snap('Maximum fixed at index '+i+'. Restore heap.',[i]);sink(0,i);
        }
    } else {
        function merge(l, r) {
            if (r - l < 2) return;
            const mid = floor((l + r) / 2);
            snap('Split indices ' + l + ' to ' + (r - 1), [
                l,
                r - 1
            ]);
            merge(l, mid);
            merge(mid, r);
            let i = l, j = mid;
            const tmp = [];
            while(i < mid || j < r){
                const left = j >= r || i < mid && !compare(i, j);
                const k = left ? i++ : j++;
                tmp.push(a[k]);
                snap('Append ' + a[k] + ' to the merge buffer', [
                    k
                ], tmp);
            }
            a.splice(l, r - l, ...tmp);
            writes += tmp.length;
            snap('Copy merged run back', [
                l,
                r - 1
            ]);
        }
        merge(0, a.length);
    }
    snap('Finished · sorted in ascending order');
    return frames;
}

function searchTrace(p, target) {
    let lo = 0, hi = searchValues.length - 1, steps = [], count = 0;
    steps.push({
        lo,
        hi,
        i: -1,
        count,
        found: false,
        msg: 'Start with all indices · find ' + target
    });
    while(lo <= hi){
        const i = p ? lo : floor((lo + hi) / 2), value = searchValues[i], found = value === target;
        steps.push({
            lo,
            hi,
            i,
            count: ++count,
            found,
            msg: found ? 'Found at index ' + i : p ? 'Compare with ' + value : value < target ? value + ' is smaller · search right' : value + ' is larger · search left'
        });
        if (found) return steps;
        if (p || value < target) lo = i + 1;
        else hi = i - 1;
    }
    steps.push({
        lo,
        hi,
        i: -1,
        count,
        found: false,
        msg: 'No candidates left · target absent'
    });
    return steps;
}

function graphTrace(p, start) {
    const adj = Array.from({
        length: 8
    }, ()=>[]);
    for (const [a, b] of graphEdges){
        adj[a].push(b);
        adj[b].push(a);
    }
    const order = [], frames = [], pending = [
        start
    ], seen = new Set([
        start
    ]), tree = [];
    const snap = (i, msg)=>frames.push({
            order: [
                ...order
            ],
            pending: [
                ...pending
            ],
            tree: [
                ...tree
            ],
            i,
            msg
        });
    snap(-1, 'Start at ' + letter(start));
    if (!p) {
        while(pending.length){
            const i = pending.shift();
            order.push(i);
            for (const v of adj[i])if (!seen.has(v)) {
                seen.add(v);
                pending.push(v);
                tree.push([
                    i,
                    v
                ]);
            }
            snap(i, 'Visit ' + letter(i) + ' · enqueue unseen neighbors');
        }
    } else {
        function visit(i) {
            order.push(i);
            snap(i, 'Enter ' + letter(i));
            for (const v of adj[i])if (!seen.has(v)) {
                seen.add(v);
                pending.push(v);
                tree.push([
                    i,
                    v
                ]);
                visit(v);
            }
            pending.pop();
            snap(pending.at(-1) ?? -1, 'Return from ' + letter(i));
        }
        visit(start);
    }
    snap(-1, 'Traversal complete');
    return frames;
}

function structureTrace(p) {
    const a = [], out = [], frames = [];
    const snap = (msg)=>frames.push({
            a: [
                ...a
            ],
            out: [
                ...out
            ],
            msg
        });
    snap('Start empty');
    for (const value of [
        12,
        25,
        34,
        null,
        15,
        42,
        null,
        null,
        null,
        null
    ]){
        if (value !== null) {
            a.push(value);
            snap((p ? 'Enqueue ' : 'Push ') + value);
        } else {
            const v = p ? a.shift() : a.pop();
            out.push(v);
            snap((p ? 'Dequeue ' : 'Pop ') + v);
        }
    }
    return frames;
}

function treeTrace(p) {
    const frames = [], order = [];
    const snap = (i, msg)=>frames.push({
            i,
            msg,
            order: [
                ...order
            ]
        });
    function record(i) {
        order.push(treeNodes[i]);
        snap(i, 'Visit ' + treeNodes[i]);
    }
    function visit(i) {
        if (i >= treeNodes.length) return;
        if (p === 1) record(i);
        visit(i * 2 + 1);
        if (p === 0) record(i);
        visit(i * 2 + 2);
        if (p === 2) record(i);
    }
    snap(-1, 'Start at the root');
    if (p === 3) treeNodes.forEach((_, i)=>record(i));
    else visit(0);
    snap(-1, 'Traversal complete');
    return frames;
}

function traceFor(id, state) {
    return [
        sortTrace,
        searchTrace,
        graphTrace,
        structureTrace,
        treeTrace
    ][id - 22](state.p, id === 22 ? state.values : id === 23 ? state.target : state.origin);
}
