"use strict";
paths.nodes = 'M12 2a3 3 0 1 0 .01 0M5 16a3 3 0 1 0 .01 0M19 16a3 3 0 1 0 .01 0M12 8v4H5v4m7-4h7v4';
paths.atom = 'M12 12h.01M4 4c5-5 21 12 16 16S-1 9 4 4Zm16 0c-5-5-21 12-16 16S25 9 20 4Z';
paths.progress = 'M21 12a9 9 0 1 1-9-9m4 1 1 .5m3 3 .5 1M8 12l3 3 6-7';
paths.link = 'M9 15l6-6m-5-2 2-2a5 5 0 0 1 7 7l-2 2M7 10l-2 2a5 5 0 0 0 7 7l2-2';
const lessons = [
    [
        'z = A f(kx + φ, ky)',
        'The height z gives the value of a function at each point (x, y). Warmer colors mark higher values on the surface. The vertical scale adapts to keep the initial function in view.',
        'Double the frequency k. The peaks get closer together. Amplitude A changes their height. Play moves the phase φ along x. Tap the mesh to inspect a sample.'
    ],
    [
        'f′(x) = slope &nbsp; • &nbsp; ∫ₐᵇ f(x) dx = F(b) − F(a)',
        'The gold tangent touches the curve at the selected x. Its slope tells you how fast f changes there. When the curve is flat the slope is zero.',
        'Move the bounds. For a < b, mint area adds to the integral and purple area subtracts. Reversing the bounds reverses the sign. F is an antiderivative of f.'
    ],
    [
        'pₙ₊₁ = pₙ − η ∇f(pₙ)',
        'The gradient points uphill. Each step moves the ball in the opposite direction. The learning rate η determines how far it goes. Lower loss means a lower point on this surface.',
        'Choose the elliptic bowl and set η to 0.95. Watch the ball zigzag. The animation connects successive steps, stopping at a gradient magnitude below 0.002 or after 500 steps.'
    ],
    [
        '∫ ρ ds = ∫ ρ(r(t)) |r′(t)| dt',
        'Imagine bending a wire into this curve. Arc length measures how long the wire is. Integrating density gives its mass. Work measures how much a vector field pushes along the path, using F · r′ instead.',
        'Switch to Work and move Progress slowly. Motion against the field can reduce the total. Values are approximated with 1,000 midpoint samples.'
    ],
    [
        'p(t) ≈ Σ cₙ exp(2πint)',
        'Each term is a rotating vector. Its length comes from a Fourier coefficient and its frequency determines its speed and direction. The tip of the last vector draws the curve.',
        'Select the star. Start with one term and add more. The circles are ordered by size. The dashed outline is the target and the error is the distance at this particular moment.'
    ],
    [
        'zₙ₊₁ = zₙ² + c',
        'For the Mandelbrot set, each pixel selects c and the starting value is zero. In a Julia set each pixel selects the starting value and c is fixed. Burning Ship takes the absolute values of both components before squaring.',
        'Zoom near a colored edge. Color shows how quickly values escape. Dark pixels have not escaped by the iteration limit. Increase the limit to reveal finer detail. Zoom journey raises the iteration limit as you approach the Mandelbrot boundary. Manual zoom is capped at 10 billion times.'
    ],
    [
        'v′ = R · M · S · v',
        'The two columns of the transformation show where the unit x and y vectors end up. First scale the input, then apply the base matrix, then rotate. The area changes by the absolute determinant.',
        'Edit the four entries, or choose Projection. A zero determinant collapses the plane onto a line or a point. A negative determinant flips orientation.'
    ]
];

lessons.push([
    'lim f(x) as x → a',
    'A limit describes the value approached by nearby outputs. The two sides must approach the same number. The point at x = a can even be missing. An open dot marks a missing value.',
    'Choose Jump Discontinuity. Shrink h. The values stay at −1 and 1, so no two-sided limit exists.'
], [
    'Sₙ = Σ f(xᵢ*) Δx',
    'Split the interval into n equal pieces. The approximation adds each rectangle’s signed area. The sample location determines its height. Compare the sum to F(b) − F(0), where F′ = f.',
    'Choose the increasing quadratic. Compare left and right endpoints with six rectangles, then increase the count. Watch the error.'
], [
    'Pₙ(x) = Σ f⁽ᵏ⁾(0) xᵏ / k!,  k = 0…n',
    'A Taylor polynomial centered at zero is called a Maclaurin polynomial. It matches a function and its first n derivatives there. The colored gap compares the polynomial to the original function.',
    'Try sine near zero, then at x = 3. Increase the degree. Even degrees add zero to the sine expansion.'
], [
    'L = f(a,b) + fₓ(a,b)(x−a) + fᵧ(a,b)(y−b)',
    'In each partial derivative you vary one coordinate and hold the other fixed. Together these two slopes determine the plane touching a smooth surface. The plane is a local linear approximation.',
    'Select the saddle. Set x and y to zero. Both slopes vanish there, yet the surface rises in one direction and falls in the other. Rotate to see both slices.'
], [
    'V ≈ Σ f(xᵢ*, yⱼ*) Δx Δy',
    'Each box has a square footprint and a height sampled at its center. Add the volumes to approximate the double integral. The exact result comes from integrating the height over the square.',
    'Select Parabolic Roof. Increase the column count while keeping the side fixed. The top becomes smoother and the estimate gets closer to the exact volume.'
], [
    'F = −kx  ·  T = 2π √(m/k)',
    'A spring pulls the mass toward equilibrium. This ideal model has no friction. The spring stores ½kx² of potential energy. The mass has ½mv² of kinetic energy. The sum stays fixed.',
    'Compare the period at 1 kg and 4 kg without changing the stiffness. Look at the energy bars as the mass crosses x = 0.'
], [
    'v = fλ  ·  k = 2π/λ  ·  ω = 2πf',
    'Here f is frequency in cycles per second. Each component travels one wavelength λ per period. Equal waves moving in opposite directions form a stationary pattern. The white nodes never move. Wave speed refers to the traveling components.',
    'Set the wavelength to 4 m. Nodes are 2 m apart. Change frequency and see which points remain still.'
], [
    'v = 2πr / T  ·  a = v² / r',
    'The speed stays constant, but velocity changes direction. The acceleration points inward and is perpendicular to the velocity. The two arrows show direction only. The controls report magnitudes.',
    'Double the period while keeping the radius fixed. Check the changes in speed and acceleration.'
]);
const practice = [
    [
        'On z = sin(x) cos(y), choose x = π/2 and y = 0. The height is 1 × 1 = 1.',
        'What is the height at the origin with default settings?',
        [
            '1',
            '0',
            '−1'
        ],
        1,
        'sin(0) is zero, so the product vanishes.'
    ],
    [
        'The derivative of sin(x) is cos(x). At zero the slope is cos(0) = 1.',
        'What is the slope of sin(x) at π/2?',
        [
            '0',
            '1',
            'π/2'
        ],
        0,
        'cos(π/2) = 0. The tangent at this peak is horizontal.'
    ],
    [
        'For f = (x² + y²)/2 the gradient is (x,y). Starting at (4,0) with rate 0.25, subtract (1,0) to get (3,0).',
        'From (3,0), where does the next step at the same rate land?',
        [
            '(2,0)',
            '(0.75,0)',
            '(2.25,0)'
        ],
        2,
        'The step length is 3 × 0.25 = 0.75, so x becomes 2.25.'
    ],
    [
        'For the helix, r′ = (−2 sin t, 2 cos t, 1/π). Its speed is √(4 + 1/π²). Multiply by 4π to get a length of about 25.4491.',
        'If you reverse the direction along the same wire, what happens to its arc length?',
        [
            'It changes sign',
            'It stays the same',
            'It doubles'
        ],
        1,
        'Arc length uses the magnitude of the derivative, so orientation cannot change it. The work integral does change sign.'
    ],
    [
        'A rotating vector of length 2 at frequency 1 has tip (2 cos t, 2 sin t). Its path is a circle of radius 2.',
        'If you double frequency while keeping length fixed, what changes?',
        [
            'Radius doubles',
            'Radius halves',
            'It makes twice as many turns'
        ],
        2,
        'Frequency sets the number of revolutions per unit time. Vector length sets the radius.'
    ],
    [
        'For c = 0 in the Mandelbrot recurrence, start with z = 0. Squaring and adding zero returns zero at every step.',
        'For c = 1 starting at zero, what are the first three outputs?',
        [
            '1, 2, 5',
            '1, 2, 3',
            '0, 1, 2'
        ],
        0,
        'Apply z² + 1 repeatedly. The third term is 2² + 1 = 5.'
    ],
    [
        'A horizontal stretch by 2 and a vertical stretch by 3 multiply each area by 6. A rotation preserves that area.',
        'What happens to a square under a matrix with determinant zero?',
        [
            'Its area stays the same',
            'Its area becomes zero',
            'Its area doubles'
        ],
        1,
        'The two transformed unit vectors are dependent, so they cannot span a region with positive area.'
    ],
    [
        'For x ≠ 1, factor x² − 1 as (x − 1)(x + 1) and cancel x − 1. The remaining expression x + 1 approaches 2 as x approaches 1.',
        'What is the value of the original fraction at x = 1?',
        [
            '2',
            '0',
            'Undefined'
        ],
        2,
        'The original denominator is zero at x = 1. Its limit still exists.'
    ],
    [
        'For x²/4 on [0,2], two left rectangles have width 1 and heights 0 and 1/4. The sum is 0.25.',
        'What is the right-endpoint sum using the same two pieces?',
        [
            '1.25',
            '0.75',
            '0.25'
        ],
        0,
        'The right endpoints are 1 and 2. Add 1/4 and 4/4, then multiply by the width 1.'
    ],
    [
        'Through degree 3, sin(x) ≈ x − x³/6. At x = 1 this gives 5/6, about 0.8333.',
        'What is the next nonzero term?',
        [
            '−x⁴/24',
            '+x⁵/120',
            '+x²/2'
        ],
        1,
        'The odd powers alternate in sign and 5! = 120.'
    ],
    [
        'On z = (x² − y²)/12, differentiate in x with y fixed to get x/6. At (3,1), the slope in x is 0.5.',
        'What is the slope in y at (3,1)?',
        [
            '1/6',
            '1/2',
            '−1/6'
        ],
        2,
        'The partial derivative with respect to y is −y/6.'
    ],
    [
        'With side L = 2 and two boxes per side, each base has area (2/2)² = 1. A height of 3 would contribute volume 3.',
        'With L = 4 and eight boxes per side, what is the area of each base?',
        [
            '0.5',
            '0.25',
            '2'
        ],
        1,
        'The side of one base is 4/8 = 0.5. Squaring gives 0.25.'
    ],
    [
        'At m = 1 kg and k = 9 N/m, the period is 2π√(1/9) = 2π/3 seconds.',
        'What happens to the period if mass is multiplied by four?',
        [
            'It doubles',
            'It quadruples',
            'It stays fixed'
        ],
        0,
        'Period is proportional to the square root of mass when stiffness is held fixed.'
    ],
    [
        'At frequency 0.5 Hz and wavelength 4 m, a traveling wave moves at 0.5 × 4 = 2 m/s.',
        'With wavelength 6 m, how far apart are neighboring nodes in a standing wave?',
        [
            '6 m',
            '1.5 m',
            '3 m'
        ],
        2,
        'Neighboring nodes are separated by half a wavelength.'
    ],
    [
        'A radius of 2 m gives circumference 4π m. At one turn per 5 seconds, speed is 4π/5 ≈ 2.51 m/s.',
        'What happens to acceleration if speed doubles at a fixed radius?',
        [
            'It doubles',
            'It quadruples',
            'It halves'
        ],
        1,
        'The speed is squared in v²/r, so doubling it multiplies acceleration by four.'
    ]
];
const recordKey = 'mathverse.completed.v1';
let completed = new Set(), persistent = true;
try {
    completed = new Set(JSON.parse(localStorage.getItem(recordKey) || '[]').filter((i)=>Number.isInteger(i) && i >= 0 && i < routes.length));
} catch  {
    persistent = false;
}

function reportProgress() {
    $('progress').innerHTML = icon('progress') + completed.size + ' / ' + routes.length;
    $('progress').title = 'Practice progress on this device';
}

function courseMenu(i) {
    const trigger = $('nav').children[i], ids = courses[i][2];
    if ($('menu')?.dataset.course === String(i)) {
        closeMenu();
        return;
    }
    closeMenu();
    const menu = document.createElement('div');
    menu.id = 'menu';
    menu.className = 'courses';
    menu.dataset.course = i;
    menu.innerHTML = ids.map((j)=>'<button class="' + (j === tab ? 'current' : '') + '">' + names[j] + (completed.has(j) ? icon('ok') : '') + '</button>').join('');
    document.body.append(menu);
    trigger.setAttribute('aria-expanded', 'true');
    const rect = trigger.getBoundingClientRect();
    menu.style.top = rect.bottom + 5 + 'px';
    menu.style.left = clamp(rect.left - 10, 8, innerWidth - 259) + 'px';
    Array.from(menu.children).forEach((b, k)=>b.onclick = ()=>{
            go(ids[k]);
            trigger.focus({
                preventScroll: true
            });
        });
    menu.children[max(0, ids.indexOf(tab))].focus({
        preventScroll: true
    });
}

function go(i) {
    closeMenu();
    if (location.hash === '#' + routes[i]) switchTab(i);
    else location.hash = routes[i];
}

// Resolve only known URL fragments. Other fragments open the graphing lab.
function openRoute() {
    if ($('modal').open) $('modal').close();
    if(plotFromURL())return;
    switchTab(max(0, routes.indexOf(location.hash.slice(1))));
}

function startNavigation() {
    courses.forEach(([label, k], i)=>{
        const b = document.createElement('button');
        b.innerHTML = icon(k) + label + icon('down');
        b.setAttribute('aria-expanded', 'false');
        b.onclick = ()=>courseMenu(i);
        $('nav').append(b);
    });
    reportProgress();
    $('progress').onclick = showIndex;
    if (typeof document.querySelector==='function')return;
    openRoute();
}

function showIndex() {
    setRun(false);
    closeMenu();
    $('dtitle').setAttribute('lang','en');
    $('dtitle').textContent = 'Study progress';
    $('article').innerHTML = '<p>' + completed.size + ' of ' + routes.length + ' practice questions solved. ' + (persistent ? 'Progress is stored in this browser.' : 'Progress lasts for this session.') + '</p>' + courses.map(([name, , ids])=>'<div class="group">' + name + '</div>' + ids.map((i)=>'<button class="topic" data-tab="' + i + '">' + names[i] + '<span>' + (completed.has(i) ? 'Solved' : 'Open') + '</span></button>').join('')).join('');
    document.querySelectorAll('.topic').forEach((b)=>b.onclick = ()=>{
            $('modal').close();
            go(+b.dataset.tab);
        });
    $('modal').showModal();
    $('modal').scrollTop = 0;
}

const languageKey = 'mathverse.language.v1';
let language = 'en';
try {
    if (localStorage.getItem(languageKey) === 'ur') language = 'ur';
} catch {}
function study() {
    setRun(false);
    const ur = language === 'ur';
    const equation = ur && urduCaptions[tab] || lessons[tab][0];
    const [theory, experiment, example, q, choices, key, why] = ur
        ? urdu[tab] : [...lessons[tab].slice(1), ...practice[tab]];
    const options = ur ? choices.split('|') : choices;
    $('dtitle').textContent = ur ? urduTitles[tab] : names[tab];
    $('dtitle').setAttribute('lang',language);
    $('article').innerHTML =
        '<div class="languages" role="group" aria-label="Lesson language">' +
        '<button id="en" aria-pressed="'+!ur+'">English</button>' +
        '<button id="ur" lang="ur" dir="rtl" aria-pressed="'+ur+'">اردو</button></div>' +
        (ur && urduCaptions[tab] && tab !== 24
          ? '<div class="math" lang="ur" dir="rtl">' + equation + '</div>'
          : '<div class="math" dir="ltr">' + equation + '</div>') +
        '<div lang="'+language+'" dir="'+(ur?'rtl':'ltr')+'">' +
        '<p>' + theory + '</p><p><strong>' + (ur?'آزما کر دیکھیں۔':'Try it.') + '</strong> ' + experiment + '</p>' +
        '<p class="worked"><strong>'+(ur?'حل شدہ مثال':'Worked example')+'</strong><br>' + example + '</p>' +
        '<div class="group">'+(ur?'اپنی سمجھ جانچیں':'Quick check')+'</div><p>' + q + '</p>' +
        '<div class="answers">' + options.map((t)=>'<button>' + t + '</button>').join('') + '</div>' +
        '<p id="feedback" role="status"></p>' +
        '<div class="studyActions"><button id="backLab">'+(ur?'واپس جائیں':'Back to lab')+'</button>' +
        '<button id="nextTopic">'+(ur?'تمام اسباق':'All lessons')+'</button></div></div>';
    for (const code of ['ur', 'en']) {
        $(code).onclick = () => {
            if (code === language) return;
            language = code;
            try {localStorage.setItem(languageKey, code)} catch {}
            study();
            $(code).focus();
        };
    }
    const buttons = document.querySelectorAll('.answers button');
    buttons.forEach((button, j)=>button.onclick = ()=>{
        if (j === key) {
            completed.add(tab);
            try {
                localStorage.setItem(recordKey, JSON.stringify([...completed]));
            } catch {
                persistent = false;
            }
            reportProgress();
            button.className = 'correct';
            buttons.forEach((b)=>b.disabled = true);
            $('feedback').textContent = (ur?'بالکل درست۔ ':'Correct. ') + why;
        } else {
            button.className = 'wrong';
            button.disabled = true;
            $('feedback').textContent = (ur?'دوبارہ کوشش کریں۔ ':'Try again. ') + why;
        }
        $('feedback').scrollIntoView({block: 'nearest'});
    });
    $('backLab').onclick = ()=>$('modal').close();
    $('nextTopic').onclick = ()=>{
        $('modal').close();
        showIndex();
    };
    if (!$('modal').open) $('modal').showModal();
    $('modal').scrollTop = 0;
}

