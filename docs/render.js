"use strict";
let W = 0, H = 0, dpr = 1, cx, cy, unit, proj, ca, sa, ce, se, centerZ, zScale, pixels, depth, bufferWidth, bufferHeight;
const gridColor = '#263449', axisColor = '#7489a9', textColor = '#b6c3d9';

function line(a, b, color, width = 1, dash = []) {
    ctx.beginPath();
    ctx.moveTo(...a);
    ctx.lineTo(...b);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.setLineDash(dash);
    ctx.stroke();
    ctx.setLineDash([]);
}

function label(t, x, y, color = textColor, size = 13, align = 'center', math = false) {
    ctx.font = math ? 'italic ' + size + 'px Georgia' : size + 'px Inter, sans-serif';
    ctx.textAlign = align;
    ctx.textBaseline = 'middle';
    ctx.fillStyle = color;
    ctx.fillText(t, x, y);
}

function dot(p, r, c, shadow = 0) {
    ctx.save();
    ctx.fillStyle = c;
    ctx.shadowColor = c;
    ctx.shadowBlur = shadow * dpr;
    ctx.beginPath();
    ctx.arc(...p, r, 0, TAU);
    ctx.fill();
    ctx.restore();
}

function poly(a, c, width = 2, fill = null, dashes = []) {
    ctx.beginPath();
    a.forEach(([x, y], i)=>i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
    if (fill) {
        ctx.fillStyle = fill;
        ctx.fill();
    }
    if (width) {
        ctx.lineWidth = width;
        ctx.strokeStyle = c;
        ctx.setLineDash(dashes);
        ctx.stroke();
        ctx.setLineDash([]);
    }
}

function arrow(a, b, c, w = 1.3, length = 8) {
    const angle = atan2(b[1] - a[1], b[0] - a[0]);
    const wing = (d)=>[
            b[0] - length * cos(angle + d),
            b[1] - length * sin(angle + d)
        ];
    line(a, b, c, w);
    poly([
        wing(-.4),
        b,
        wing(.4)
    ], c, 1, c);
}

function ball(pt, r = 10) {
    let [x, y] = pt, g = ctx.createRadialGradient(x - r * .35, y - r * .4, 0, x, y, r);
    g.addColorStop(0, '#fffde8');
    g.addColorStop(.3, '#ffe69a');
    g.addColorStop(.74, '#ff9d53');
    g.addColorStop(1, '#ff5b4a');
    dot(pt, r + 1.8, '#26193288');
    dot(pt, r, g);
}

function legend(a) {
    const text = a.map(([c, t])=>'<span style="--c:' + c + '">' + t + '</span>').join('');
    if ($('legend').innerHTML !== text) $('legend').innerHTML = text;
}
const ramps = palettes.map((p)=>{
    const rgb = p.slice(1).map((c)=>[
            1,
            3,
            5
        ].map((k)=>parseInt(c.slice(k, k + 2), 16)));
    return Array.from({
        length: 1024
    }, (_, k)=>{
        let v = k * 6 / 1023, i = min(5, floor(v));
        return rgb[i].map((c, j)=>round(c + (rgb[i + 1][j] - c) * (v - i)));
    });
});

function formula(txt) {
    if ($('formula').dataset.last !== txt) {
        $('formula').innerHTML = txt;
        $('formula').dataset.last = txt;
    }
}

function graphFormula() {
    let x = s.expr.replaceAll('**', '^').replace(/\^2(?![.0-9])/g, '²').replace(/\^3(?![.0-9])/g, '³').replaceAll('pi', 'π').replace(/\s*\*\s*/g, ' · ');
    let k = s.freq === 1 ? '' : fmt(s.freq), ph = abs(s.phase) < .005 ? '' : (s.phase < 0 ? ' − ' : ' + ') + fmt(abs(s.phase));
    if (k || ph) x = x.replace(/exp|x|y/g, (m)=>m === 'exp' ? m : '(' + k + m + (m === 'x' ? ph : '') + ')');
    if (s.amp !== 1) x = fmt(s.amp) + ' (' + x + ')';
    x = attr(x).replace(/(sin|cos|sqrt|exp|log|abs|tan)/g, '<b>$1</b>');
    return '<span>z</span> = ' + x;
}

function setup3() {
    const mobile = W < 550, descent = tab === 2, curve = tab === 3;
    ca = cos(s.az);
    sa = sin(s.az);
    ce = cos(s.el);
    se = sin(s.el);
    cx = W / 2;
    cy = H * (descent ? .545 : .51) + (mobile ? 13 : 4);
    unit = min(W / (curve ? 8.6 : descent ? 13.6 : 14.35), (H - (mobile ? 88 : 110)) / (curve ? 7.8 : descent ? 11.9 : 9.85)) * s.zoom;
    centerZ = curve ? s.p === 0 ? 2 : 0 : descent ? 9 : 0;
    zScale = curve ? 1 : descent ? s.p === 2 ? .10 : .16 : 1.67;
    if (tab===0 && (s.p<0 || s.span!==4.5)) {
        let m = 0;
        for(let i = -4; i <= 4; i++)for(let j = -4; j <= 4; j++){
            let v = abs(fn(i*s.span*s.freq/4,j*s.span*s.freq/4));
            if (isFinite(v)) m = max(m, v);
        }
        zScale = 1.69 / max(.12, min(1e70, m));
    }
    if (tab === 0) {
        zScale*=s.height;
        if (s.span===4.5 && (s.p === 2 || s.p === 5)) zScale /= max(1, s.freq ** 2);
        zScale /= sqrt(max(1, s.amp / 1.45));
    }
    const ratio=tab===0?4.5/s.span:1;
    proj = (x, y, z)=>[
            cx + unit * ratio * (x * ca + y * sa),
            cy + unit * (ratio*(x * sa - y * ca) * se - (z - centerZ) * zScale * ce)
        ];
}

function base3() {
    if (!s.axes) return;
    const ratio=tab===0?s.span/4.5:1, curve = tab === 3, descent = tab === 2, n = curve ? 6 : 10, z = descent ? 0 : curve ? 0 : -2.22 / zScale;
    ctx.save();
    const fade = ctx.createRadialGradient(cx, cy, unit * 2, cx, cy, unit * (curve ? 5.5 : 9.8));
    fade.addColorStop(0, '#455c804f');
    fade.addColorStop(.6, '#3b4f7060');
    fade.addColorStop(1, '#30415c00');
    for(let i = -n; i <= n; i++){
        line(proj(i*ratio, -n*ratio, z), proj(i*ratio, n*ratio, z), fade, .85);
        line(proj(-n*ratio, i*ratio, z), proj(n*ratio, i*ratio, z), fade, .85);
    }
    const end = curve ? 3.55 : W < 500 ? 5.62 : W < 700 ? 6.2 : 6.65;
    const top = descent ? 20 : curve ? s.p === 0 ? 5.1 : 3.05 : 3.95 / zScale;
    const bot = descent ? -2 : curve ? -1.8 : -3.2 / zScale;
    const lc = '#9aacc6', dark = '#7e92b29c';
    arrow(proj(0, 0, bot), proj(0, 0, top), lc, 1.05, 7);
    label('z', ...proj(0, 0, top + .26 / zScale), lc, 19, 'center', true);
    const tickZ = descent ? 4 : curve ? 1 : pow(2, ceil(log2(1.1 / zScale)));
    for(let i = tickZ; i < top; i += tickZ){
        const [x, y] = proj(0, 0, i);
        line([
            x - 3,
            y
        ], [
            x + 3,
            y
        ], lc);
        label(fmt(i, 4), x + 9, y, lc, 12, 'left');
    }
    for(let a = 0; a < 2; a++){
        let p = (i)=>a === 0 ? proj(i*ratio, 0, z) : proj(0, i*ratio, z);
        arrow(p(-end), p(end), dark, 1.15, 7);
        const [x, y] = p(end + .31);
        label(a === 0 ? 'x' : 'y', x, y, '#bdcce4', 20, 'center', true);
        for(let i = 1 - ceil(end); i < end; i++)if (i && (!(W < 570) || !(i % 2))) {
            const pt = p(i), x = pt[0], y = pt[1];
            const vx = a === 0 ? sa * se : ca * se, vy = a === 0 ? -ca : sa;
            const l = hypot(vx, vy) || 1;
            line([
                x - 3 * vx / l,
                y - 3 * vy / l
            ], [
                x + 3 * vx / l,
                y + 3 * vy / l
            ], dark, .9);
            if (curve || !(i % 2)) label(tab===0?fmt(i*s.span/4.5,2):i, x - 14 * vx / l, y - 14 * vy / l, '#8d9eb9', 12);
        }
    }
    ctx.restore();
}

function compass(left, top) {
    if (!s.axes) return;
    let r = W < 520 ? 19 : 29, x = left ?? (W < 520 ? 39 : 62), y = top ?? (H - (W < 520 ? 41 : 59));
    const v = [
        [
            ca,
            sa * se,
            sa,
            '#ff7e88',
            'x'
        ],
        [
            sa,
            -ca * se,
            -ca,
            '#68e5ac',
            'y'
        ],
        [
            0,
            -ce,
            se,
            '#75a2ff',
            'z'
        ]
    ];
    for (const [dx, dy, , c, t] of v.sort((a, b)=>a[2] - b[2])){
        line([
            x,
            y
        ], [
            x + dx * r,
            y + dy * r
        ], c, 1.9);
        dot([
            x + dx * r,
            y + dy * r
        ], 2.8, c);
        label(t, x + dx * (r + 11), y + dy * (r + 11), c, 12);
    }
    dot([
        x,
        y
    ], 3.2, '#dde8f8');
}

// Project one triangle, interpolate depth, and draw the mesh in screen space.
function triangle(a, b, c, pal, light) {
    const x0 = a[0], y0 = a[1], ax = b[0] - x0, ay = b[1] - y0, bx = c[0] - x0, by = c[1] - y0, D = ax * by - ay * bx;
    if (!Number.isFinite(D) || abs(D) < .001) return;
    const u0 = a[2], v0 = a[3], u1 = b[2] - u0, v1 = b[3] - v0, u2 = c[2] - u0, v2 = c[3] - v0, ux = (u1 * by - u2 * ay) / D, uy = (u2 * ax - u1 * bx) / D, vx = (v1 * by - v2 * ay) / D, vy = (v2 * ax - v1 * bx) / D, fu = 1 / hypot(ux, uy), fv = 1 / hypot(vx, vy), mesh = s.mesh;
    const xL = max(0, ceil(min(x0, b[0], c[0]))), xR = min(bufferWidth - 1, floor(max(x0, b[0], c[0]))), yT = max(0, ceil(min(y0, b[1], c[1]))), yB = min(bufferHeight - 1, floor(max(y0, b[1], c[1])));
    const z = a[4], za = b[4] - z, zb = c[4] - z, d = a[5], da = b[5] - d, db = c[5] - d;
    const lineScale = .52 * min(2, dpr) + .5;
    for(let y = yT; y <= yB; y++){
        let i = y * bufferWidth + xL;
        for(let x = xL; x <= xR; x++, i++){
            const l = ((x - x0) * by - (y - y0) * bx) / D, m = ((y - y0) * ax - (x - x0) * ay) / D;
            if (l < -.00001 || m < -.00001 || l + m > 1.00001) continue;
            const dz = d + l * da + m * db;
            if (dz < depth[i]) continue;
            depth[i] = dz;
            let u = u0 + l * u1 + m * u2, v = v0 + l * v1 + m * v2;
            const z0 = z + l * za + m * zb, C = pal[clamp(round(1023 * z0), 0, 1023)];
            const outer = min(min(u, 1 - u) * fu, min(v, 1 - v) * fv);
            let grid = outer < lineScale ? 1 : 0;
            if (mesh) {
                const ticks = 60, dd = min(abs(u * ticks - round(u * ticks)) * fu, abs(v * ticks - round(v * ticks)) * fv) / ticks;
                grid = max(grid, clamp(lineScale - dd, 0, 1) * min(1, min(fu, fv) / (ticks * 2.4) + .23));
            }
            let brightness = light * (mesh ? .72 : .94) + grid * .39;
            const spec = grid * (25 + z0 * 19);
            const j = i * 4;
            pixels[j] = C[0] * brightness + spec;
            pixels[j + 1] = C[1] * brightness + spec;
            pixels[j + 2] = C[2] * brightness + spec;
            pixels[j + 3] = 255;
        }
    }
}
let off = document.createElement('canvas'), oc = off.getContext('2d'), img;
let savedBowl;

// Build the height field. A stationary bowl can be reused across descent frames.
function surface() {
    const descent = tab === 2, n = 120, extent = tab===0?s.span:4.5;
    const density = min(dpr, Math.sqrt((running || touches.size ? 920000 : 2400000) / (W * H)));
    bufferWidth = round(W * density);
    bufferHeight = round(H * density);
    const bowlKey = descent ? [
        s.p,
        s.az,
        s.el,
        unit,
        W,
        H,
        bufferWidth,
        bufferHeight,
        s.pal,
        s.mesh
    ].join('|') : null;
    if (descent && savedBowl === bowlKey) {
        ctx.drawImage(off, 0, 0, W, H);
        return;
    }
    savedBowl = bowlKey;
    if (off.width !== bufferWidth || off.height !== bufferHeight || !img) {
        off.width = bufferWidth;
        off.height = bufferHeight;
        img = oc.createImageData(bufferWidth, bufferHeight);
        pixels = img.data;
        depth = new Float32Array(bufferWidth * bufferHeight);
    }
    pixels.fill(0);
    depth.fill(-Infinity);
    let last = [], probe, facets=0;
    const pal = ramps[s.pal];
    for(let j = 0; j <= n; j++){
        const y = (2 * j / n - 1) * extent, cur = [];
        for(let i = 0; i <= n; i++){
            let x = (2 * i / n - 1) * extent;
            const z = descent ? bowl(s.p, x, y) : tab === 10 ? partialModels[s.p][2](x, y) : s.amp * fn(x * s.freq + s.phase, y * s.freq);
            let zz = (z - centerZ) * zScale;
            if (!Number.isFinite(zz) || abs(zz) > 6.2) continue;
            const [px, py] = proj(x, y, z);
            const val = descent ? min(1, z / 17) : .5 + zz / (3.4 * clamp(s.amp, 1, 1.45)), d = (x * sa - y * ca) * ce * (4.5/extent) + zz * se;
            const p = cur[i] = [
                px * density,
                py * density,
                i / n,
                j / n,
                val,
                d,
                zz
            ];
            const a = last[i - 1], b = last[i], c = cur[i - 1];
            if (!(a && b && c)) continue;
            const dzx = (b[6] - a[6] + zz - c[6]) * n / (4 * extent), dzy = (c[6] - a[6] + zz - b[6]) * n / (4 * extent);
            if (abs(dzx) + abs(dzy) > 72) continue;
            const normal = 1 / sqrt(1 + dzx * dzx + dzy * dzy);
            const light = clamp(.86 + .23 * (.85 + dzx * .42 - dzy * .32) * normal + .09 * abs((se - dzx * sa * ce + dzy * ca * ce) * normal), .62, 1.18);
            facets++;
            triangle(a, b, p, pal, light);
            triangle(a, c, p, pal, light);
        }
        last = cur;
    }
    oc.putImageData(img, 0, 0);
    ctx.drawImage(off, 0, 0, W, H);
    if(tab===0&&!facets)label("No surface here. Adjust domain or scale.",W/2,H*.4,gold,min(14,W/23));
    if (probing) {
        const ix = round(probing[0] * density), iy = round(probing[1] * density), d = depth[ix + iy * bufferWidth];
        if (Number.isFinite(d)) {
            const tx = (ix / density - cx) / unit, ty = (iy / density - cy) / unit, td = ty * se + d * ce;
            const x = (tx * ca + td * sa)*extent/4.5, y = (tx * sa - td * ca)*extent/4.5, z = tab === 10 ? partialModels[s.p][2](x, y) : s.amp * fn(x * s.freq + s.phase, y * s.freq);
            if (Number.isFinite(z)) probe = [
                x,
                y,
                z,
                ...proj(x, y, z)
            ];
        }
    }
    if (probe) {
        const [x, y, z, px, py] = probe;
        dot([
            px,
            py
        ], 6, 'white', 8);
        dot([
            px,
            py
        ], 3, '#182638');
        const msg = 'x ' + fmt(x) + '    y ' + fmt(y) + '    z ' + fmt(z, 3);
        const tx = clamp(px, 113, W - 113), ty = max(25, py - 36);
        ctx.fillStyle = '#0b1120f5';
        ctx.beginPath();
        ctx.roundRect(tx - 109, ty - 17, 218, 34, 9);
        ctx.fill();
        label(msg, tx, ty, '#e9f6ff', 14);
    }
}

function descentView() {
    const a = trajectory(s), i = min(a.length - 1, floor(s.step)), b = a[i], c = a[min(a.length - 1, i + 1)];
    const x = b[0] + (c[0] - b[0]) * (s.step - i), y = b[1] + (c[1] - b[1]) * (s.step - i), z = bowl(s.p, x, y);
    const pt = proj(x, y, z);
    if (s.trail) {
        const list = a.slice(0, i + 1).map((v)=>proj(...v));
        list.push(pt);
        poly(list, '#161123b3', 5);
        poly(list, gold, 2.7);
        list.slice(0, -1).forEach((p)=>dot(p, 3, gold));
    }
    ball(pt, 11);
    showRead(i, z.toFixed(5), '(' + fmt(x, 3) + ', ' + fmt(y, 3) + ')');
}

function lineView() {
    const [, , r, , T] = curves[s.p], t = s.t / 100 * T, point = r(t), full = [], part = [], shadow = [];
    for(let i = 0; i <= 500; i++){
        const u = T * i / 500, v = r(u), pt = proj(...v);
        full.push(pt);
        if (u <= t) part.push(pt);
        shadow.push(proj(v[0], v[1], 0));
    }
    const p = proj(...point);
    part.push(p);
    if (s.shadow) {
        poly(shadow, '#ac96fa99', 1.6, null, [
            5,
            5
        ]);
        line(p, proj(point[0], point[1], 0), lilac, 1.6, [
            4,
            4
        ]);
    }
    poly(full, '#536999', 3.5);
    poly(part, '#0fffb426', 12);
    poly(part, mint, 4);
    ball(p, 9);
    showRead(fmt(t, 3), '(' + point.map((v)=>fmt(v, 2)).join(', ') + ')', integral(s).toFixed(4), integral({
        ...s,
        t: 100
    }).toFixed(4));
}

function planar() {
    cx = W / 2 + s.dx;
    cy = H * .51 + s.dy;
    unit = (tab === 1 ? min(W / 10, (H - 110) / 6.7) : tab === 4 ? min(W / 2.88, (H - 157) / 2.5) : min(W / 5.6, (H - 170) / 4.45)) * s.zoom;
    if(tab===1 && s.p===customIndex)cy+=unit*(s.curveCenter||0);
    if (tab === 7) {
        unit = min(W / 7, (H - 145) / 6) * s.zoom;
        cx -= limitModels[s.p][2] * unit;
        cy += s.p === 0 ? unit * 1.35 : 0;
    }
    if (tab === 8) {
        unit = min(W / 6, (H - 158) / (s.p === 2 ? 10 : 6)) * s.zoom;
        cx -= unit * 1.8;
        cy += unit * (s.p === 2 ? 3.55 : 1.65);
    }
    if (tab === 9 && s.p === 2) {
        unit = min(W / 10, (H - 185) / 10) * s.zoom;
        cx -= unit * .7;
        cy += unit * 3;
    }
    proj = (x, y)=>[
            cx + unit * x,
            cy - unit * y
        ];
    if (!s.axes) return;
    const gap = pow(2, ceil(log2(43 / unit)));
    for(let i = ceil(-cx / unit / gap); i <= (W - cx) / unit / gap; i++){
        const x = cx + i * gap * unit;
        line([
            x,
            0
        ], [
            x,
            H
        ], gridColor, .75);
        if (i) label(fmt(i * gap, 4), x, clamp(cy + 17, 16, H - 16), '#8496b1', 12);
    }
    for(let i = ceil((cy - H) / unit / gap); i <= cy / unit / gap; i++){
        const y = cy - i * gap * unit;
        line([
            0,
            y
        ], [
            W,
            y
        ], gridColor, .75);
        if (i) label(fmt(i * gap, 4), clamp(cx - 10, 44, W - 12), y, '#8496b1', 12, 'right');
    }
    arrow([
        0,
        cy
    ], [
        W - 12,
        cy
    ], axisColor, 1.2);
    arrow([
        cx,
        H
    ], [
        cx,
        16
    ], axisColor, 1.2);
    label('x', W - 20, cy - 18, textColor, 18, 'center', true);
    label('y', cx + 17, 24, textColor, 18, 'center', true);
}

function calculusView() {
    if(s.p===customIndex)return curvePlot(calculus[s.p][2]);
    const [, name, f, d, F] = calculus[s.p], x = s.x0, y = f(x), m = d(x);
    formula('<span>f(x)</span> = ' + name);
    if (s.area) {
        let l = min(s.a, s.b), u = max(s.a, s.b);
        for(let i = 0; i < 2; i++){
            const points = [
                proj(l, 0)
            ], c = i ? lilac : mint;
            for(let k = 0; k <= 400; k++){
                let t = l + k / 400 * (u - l);
                points.push(proj(t, i ? min(0, f(t)) : max(0, f(t))));
            }
            points.push(proj(u, 0));
            poly(points, c, 0, c + '50');
        }
        for (const [v, t] of [
            [
                s.a,
                'a'
            ],
            [
                s.b,
                'b'
            ]
        ]){
            const p = proj(v, 0);
            line(p, proj(v, f(v)), mint, 1.6, [
                4,
                4
            ]);
            dot(p, 4, mint);
            label(t, p[0], p[1] + 36, mint, 17, 'center', true);
        }
    }
    const curve = [];
    for(let i = 0; i <= W; i++){
        let v = (i - cx) / unit;
        curve.push(proj(v, f(v)));
    }
    poly(curve, '#52e5fe20', 9);
    poly(curve, '#6ee9ff', 3);
    if (s.tangent) {
        const a = -cx / unit, b = (W - cx) / unit;
        line(proj(a, y + (a - x) * m), proj(b, y + (b - x) * m), gold, 2.3);
        dot(proj(x, y), 7, gold, 9);
        dot(proj(x, y), 3, '#151227');
    }
    showRead(fmt(m, 4), fmt(F(s.b) - F(s.a), 5));
    legend([
        [
            '#6ee9ff',
            'Function'
        ],
        ...s.tangent ? [
            [
                gold,
                'Tangent'
            ]
        ] : [],
        ...s.area ? [
            [
                mint,
                'Area +'
            ],
            [
                lilac,
                'Area −'
            ]
        ] : []
    ]);
}

function fourierView() {
    const terms = fourier(s.p).slice(0, s.count), t = s.t / 100, [, target, period = TAU] = fourierShapes[s.p];
    formula('<span>p(t)</span> ≈ Σ cₙ e<sup>2πint</sup>');
    if (s.guide) {
        const a = [];
        for(let k = 0; k <= 1200; k++)a.push(proj(...target(period * k / 1200)));
        poly(a, '#9ca9d9aa', 1.6, null, [
            4,
            5
        ]);
    }
    const a = [];
    for(let k = 0; k <= 900; k++)a.push(proj(...endpoint(terms, t * k / 900)));
    poly(a, '#28ffda20', 11);
    poly(a, mint, 3.3);
    const end = endpoint(terms, t, (x, y, u, v, r)=>{
        if (!s.circles) return;
        let from = proj(x, y), to = proj(u, v);
        ctx.beginPath();
        ctx.arc(...from, r * unit, 0, TAU);
        ctx.strokeStyle = '#8a9effb5';
        ctx.lineWidth = 1.35;
        ctx.stroke();
        line(from, to, lilac, 1.7);
        dot(from, 3.3, '#dfd8ff');
    });
    const [x, y] = target(period * t);
    dot(proj(...end), 5.5, gold, 12);
    showRead('(' + end.map((v)=>fmt(v, 3)).join(', ') + ')', hypot(end[0] - x, end[1] - y).toFixed(5));
    legend([
        [
            mint,
            'Trace'
        ],
        [
            gold,
            'Pen'
        ],
        ...s.circles ? [
            [
                lilac,
                'Circles'
            ]
        ] : []
    ]);
}

function matrixView() {
    const [a, b, c, d] = transform(s), det = a * d - b * c;
    formula('<span>T(x, y)</span> = (' + fmt(a) + 'x ' + (b < 0 ? '−' : '+') + ' ' + fmt(abs(b)) + 'y, ' + fmt(c) + 'x ' + (d < 0 ? '−' : '+') + ' ' + fmt(abs(d)) + 'y)');
    const tr = (x, y)=>proj(a * x + b * y, c * x + d * y);
    const pts = [
        [
            0,
            0
        ],
        [
            1,
            0
        ],
        [
            1,
            1
        ],
        [
            0,
            1
        ],
        [
            0,
            0
        ]
    ];
    if (s.original) poly(pts.map((v)=>proj(...v)), lilac, 2, '#ae8fff20', [
        5,
        6
    ]);
    for(let i = -6; i <= 6; i++){
        line(tr(i, -6), tr(i, 6), '#40ead63b');
        line(tr(-6, i), tr(6, i), '#40ead63b');
    }
    poly(pts.map((v)=>tr(...v)), mint, 2.5, '#4af7c32e');
    arrow(tr(0, 0), tr(1, 0), gold, 3, 12);
    arrow(tr(0, 0), tr(0, 1), blue, 3, 12);
    for (const p of pts)dot(tr(...p), 4, mint);
    showRead(fmt(det, 4), fmt(abs(det), 4) + '×');
    legend([
        ...s.original ? [
            [
                lilac,
                'Original'
            ]
        ] : [],
        [
            mint,
            'Transformed'
        ]
    ]);
}

function fractalScale() {
    return min(W / (s.p === 1 ? 3.65 : 3.4), H / (s.p === 1 ? 2.95 : 3.1)) * s.zoom;
}
let fc = document.createElement('canvas'), fr = fc.getContext('2d');

function fractal() {
    const fast = running || touches.size, scale = fractalScale(), quality = min(dpr, sqrt((fast ? 175000 : 1720000) / (W * H)));
    const w = fc.width = round(W * quality), h = fc.height = round(H * quality), im = fr.createImageData(w, h), data = im.data, limit = s.iterations;
    const ramp = ramps[s.pal], julia = s.p === 1, burn = s.p === 2;
    for(let j = 0, idx = 0; j < h; j++){
        const v = s.fy + (h / 2 - j) / scale / quality;
        for(let i = 0; i < w; i++, idx += 4){
            const u = s.fx + (i - w / 2) / scale / quality;
            let x = julia ? u : 0, y = julia ? v : 0, a = julia ? s.jx : u, b = julia ? s.jy : v, k = 0, xx = x * x, yy = y * y;
            const q = (u - .25) * (u - .25) + v * v;
            if (!burn && !julia && (q * (q + u - .25) <= .25 * v * v || (u + 1) * (u + 1) + v * v < .0625)) k = limit;
            while(k < limit && xx + yy < 256){
                y = (burn ? 2 * abs(x * y) : 2 * x * y) + b;
                x = xx - yy + a;
                xx = x * x;
                yy = y * y;
                k++;
            }
            if (k === limit && xx + yy < 256) {
                data[idx] = 6;
                data[idx + 1] = 9;
                data[idx + 2] = 18;
            } else {
                const t = k + 1 - log2(.5 * Math.log(xx + yy)), c = ramp[clamp(round(511 * (1 - cos(t * .19))), 0, 1023)], z = min(1, max(.08, t * .13));
                data[idx] = c[0] * z;
                data[idx + 1] = c[1] * z;
                data[idx + 2] = c[2] * z;
            }
            data[idx + 3] = 255;
        }
    }
    fr.putImageData(im, 0, 0);
    ctx.drawImage(fc, 0, 0, W, H);
    if (s.axes) {
        const x = W / 2 - s.fx * scale, y = H / 2 + s.fy * scale;
        line([
            x,
            0
        ], [
            x,
            H
        ], '#ffffff77');
        line([
            0,
            y
        ], [
            W,
            y
        ], '#ffffff77');
        const step = pow(2, ceil(log2(90 / scale)));
        for(let n = ceil((s.fx - W / 2 / scale) / step); n < (s.fx + W / 2 / scale) / step; n++)label(fmt(n * step, 11), x + n * step * scale, y + 13, '#ffffff', 12);
        for(let n = ceil((s.fy - H / 2 / scale) / step); n < (s.fy + H / 2 / scale) / step; n++)if (n) label(fmt(n * step, 11) + 'i', x - 6, y - n * step * scale, '#ffffff', 12, 'right');
    }
    formula(s.p === 2 ? '<span>zₙ₊₁</span> = (|Re zₙ| + i|Im zₙ|)² + c' : '<span>zₙ₊₁</span> = zₙ² + c');
    showRead(s.zoom.toLocaleString('en-US', {
        maximumFractionDigits: 2
    }) + '×', fmt(s.fx, 12), fmt(s.fy, 12));
}

// Read the CSS viewport on each redraw and cap the device pixel ratio.
function render() {
    W = canvas.clientWidth;
    H = canvas.clientHeight;
    if (!W || !H) return;
    dpr = min(2, window.devicePixelRatio || 1);
    if (canvas.width !== round(W * dpr) || canvas.height !== round(H * dpr)) {
        canvas.width = round(W * dpr);
        canvas.height = round(H * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    if(tab>=30)draw7();
    else if (tab >= 15) {
        drawExtended();
    } else if (tab >= 7) {
        drawLab();
    } else if (is3()) {
        setup3();
        base3();
        if (tab === 0) {
            formula(graphFormula());
            surface();
            pointView();
        }
        if (tab === 2) {
            formula('<span>f(x,y)</span> = ' + bowls[s.p][1]);
            surface();
            descentView();
        }
        if (tab === 3) {
            formula('<span>r(t)</span> = ' + curves[s.p][1]);
            lineView();
        }
        compass();
    } else if (tab === 5) fractal();
    else {
        planar();
        if (tab === 1) calculusView();
        else if (tab === 4) fourierView();
        else matrixView();
    }
    const shade = ctx.createLinearGradient(0, 0, 0, min(H * .32, 155));
    shade.addColorStop(0, '#080d17ed');
    shade.addColorStop(.45, '#080d1799');
    shade.addColorStop(1, '#080d1700');
    ctx.fillStyle = shade;
    ctx.fillRect(0, 0, W, min(H * .32, 155));
    if (!is3()) {
        const g = ctx.createLinearGradient(0, H - 112, 0, H);
        g.addColorStop(0, '#090d1700');
        g.addColorStop(1, '#080c16f8');
        ctx.fillStyle = g;
        ctx.fillRect(0, H - 112, W, 112);
    }
}
states[2].el = .75;
states[2].az = .4;
states[3].el = .38;
states[5].axes = false;
startNavigation();
document.fonts.ready.then(redraw);
