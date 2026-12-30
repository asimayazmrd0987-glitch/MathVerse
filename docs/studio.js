"use strict";
if (typeof document.querySelector === "function")
  (() => {
    const el = $,
      esc = attr,
      A = "#58ead0",
      B = "#8ba5ff",
      C = "#ffc271",
      D = "#f68ba3",
      F = "#d7e4f8",
      G = "#354962";
    const { max, min, abs, cos, sin, sqrt, exp, log, PI, hypot, round, floor, ceil } = Math,
      tau = 2 * PI;
    const seq = (n, f) => Array.from({ length: n }, (_, i) => f(i)),
      sum = (a) => a.reduce((u, v) => u + v, 0),
      avg = (a) => sum(a) / a.length,
      fix = (v, n = 4) =>
        !Number.isFinite(v)
          ? "—"
          : v !== 0 && (abs(v) < 10 ** -n || abs(v) > 1e7)
            ? v.toExponential(2)
            : String(+v.toFixed(n)),
      lim = (v, a, b) => max(a, min(b, v));
    const read = (key, fallback) => {
      try {
        return JSON.parse(StudyStore.getItem("mv14." + key)) ?? fallback;
      } catch {
        return fallback;
      }
    };
    const write = (key, x) => {
      try {
        StudyStore.setItem("mv14." + key, JSON.stringify(x));
        return true;
      } catch {
        document.getElementById?.("saveAlert")?.removeAttribute("hidden");
        toast("Storage unavailable. Keep an exported copy.");
      }
    };
    let toastId;
    function toast(t) {
      el("message").textContent = t;
      el("message").className = "on";
      clearTimeout(toastId);
      toastId = setTimeout(() => (el("message").className = ""), 3000);
    }
    const glyphs = {
      menu: "M4 6h16M4 12h16M4 18h16",
      star: "M12 3l3 6 6 .8-4.5 4.5 1 6.4-5.5-3-5.5 3 1-6.4L3 9.8 9 9z",
      search: "M16 16l5 5M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0",
      next: "M9 6l6 6-6 6",
      sun: "M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1",
      save: "M5 4q0-1 1-1h12q1 0 1 1v17l-7-5-7 5z",
      share: "M10 13l4-3M8 17l-2 2a4 4 0 0 1-5-6l5-5q2-2 5-1M16 7l2-2a4 4 0 0 1 5 6l-5 5q-2 2-5 1",
      download: "M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5",
      graph: "M3 3v18h18M4 16Q9-5 13 10t8-4",
      solve: "M3 5h8M7 1v8M14 5h7M4 14l6 6m-6 0 6-6M14 15h7m-7 4h7",
      dash: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
      note: "M5 3h15v18H5zM3 7h4m-4 5h4m-4 5h4M10 8h6m-6 4h6",
      quiz: "M4 4h16v16H4zM8 12l3 3 6-7",
      chat: "M4 4h16v13H9l-5 4zM8 9h8m-8 4h4",
      code: "M7 7l-5 5 5 5m10-10 5 5-5 5M14 4l-4 16",
      chip: "M5 5h14v14H5zM9 9h6v6H9zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3",
      cube: "M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10",
      key: "M2 5h20v14H2zM6 9h1m3 0h1m3 0h1m3 0h.1M6 12h1m3 0h1m3 0h1m3 0h.1M8 15h8",
      bars: "M4 20v-7h3v7zM11 20V4h3v16zM18 20V9h3v11z",
      reset: "M4 4v6h6M4 10a8 8 0 1 1 1 7",
      focus: "M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6",
      close: "M5 5l14 14M5 19 19 5",
      play: "M6 4l13 8-13 8z",
      book: "M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14",
      atom: "M21 12a9 4 0 1 1-18 0 9 4 0 1 1 18 0M12 3a4 9 0 1 1 0 18 4 9 0 1 1 0-18",
      bolt: "M14 2L4 14h7l-1 8 10-13h-7z",
    };
    const ic = (k) =>
      '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="' +
      glyphs[k] +
      '"/></svg>';
    const btn = (action, label, k = "", cls = "", title = "") =>
        '<button type="button" class="mvb ' +
        cls +
        '" data-do="' +
        esc(action) +
        '" ' +
        (title ? 'title="' + esc(title) + '" aria-label="' + esc(title) + '"' : "") +
        ">" +
        (k ? ic(k) : "") +
        label +
        "</button>",
      tool = (a, i, t) => btn(a, "", i, "square", t);
    const card = (title, html) => '<div class="mcard"><h3>' + title + "</h3>" + html + "</div>",
      hint = (t) => '<p class="hint">' + t + "</p>",
      tag = (x) => '<span class="mtag">' + x + "</span>";
    const labs = {},
      groups = {},
      reg = (key, title, group, run, guide, ur) => {
        labs[key] = { key, title, group, run, guide, ur };
        (groups[group] ??= []).push(key);
      };
    const graphGroup = "Workspace",
      DS = "Algorithms",
      PH = "Physics",
      ST = "Probability & stats",
      ML = "Machine learning",
      CS = "Computer science";
    let key = "",
      lab = {},
      v = {},
      playing = false,
      timer,
      turn = 0,
      old = false,
      fold = "",
      theme = read("theme", "dark"),
      lite = read("lite", false),
      saved = read("saved", []),
      marks = read("marks", []),
      lang = read("lang", "en"),
      manual = false,
      zoom14 = 1;
    let controls = "",
      metrics = [],
      body14 = "",
      caption = "",
      explain = "",
      actions = {},
      plotClick,
      rotate = false,
      onStep,
      phase = 0,
      svg = "",
      preserve = false;
    const field14 = (name, b) => '<label class="mfield"><span>' + name + "</span>" + b + "</label>";
    function def(id, x) {
      if (v[id] === undefined || v[id] === null) v[id] = x;
      return v[id];
    }
    function sel(id, title, list, init = 0) {
      let i = Number(def(id, init));
      if (!Number.isInteger(i) || i < 0 || i >= list.length) i = 0;
      v[id] = i;
      controls += field14(
        title,
        '<select data-v="' +
          id +
          '">' +
          list
            .map(
              (x, j) =>
                '<option value="' + j + '" ' + (i === j ? "selected" : "") + ">" + esc(x) + "</option>",
            )
            .join("") +
          "</select>",
      );
      return i;
    }
    function num(id, title, init, lo = -10, hi = 10, step = 0.1) {
      const raw = Number(def(id, init));
      const free = key === "solve" && /^(lo|hi|at)[xyz]$/.test(id);
      const n = (v[id] = free && Number.isFinite(raw) ? raw : lim(raw || 0, lo, hi));
      if (free) {
        lo = min(lo, n);
        hi = max(hi, n);
      }
      controls +=
        '<div class="mrange"><span>' +
        title +
        '</span><input type="number" aria-label="' +
        esc(title) +
        '" step="any" min="' +
        lo +
        '" max="' +
        hi +
        '" value="' +
        n +
        '" data-v="' +
        id +
        '"><input aria-label="' +
        esc(title) +
        ' slider" type="range" min="' +
        lo +
        '" max="' +
        hi +
        '" value="' +
        n +
        '" step="' +
        step +
        '" data-v="' +
        id +
        '" style="--pct:' +
        (100 * (n - lo)) / (hi - lo || 1) +
        '%"></div>';
      return n;
    }
    function integer(...args) {
      let n = round(num(...args, 1));
      return (v[args[0]] = n);
    }
    function inp(id, title, init, lines = 0) {
      const x = String(def(id, init));
      controls += field14(
        title,
        lines
          ? '<textarea rows="' + lines + '" data-v="' + id + '">' + esc(x) + "</textarea>"
          : '<input data-v="' + id + '" value="' + esc(x) + '">',
      );
      return x.trim();
    }
    function act(id, label, fn, cls = "") {
      actions[id] = fn;
      controls += btn(id, label, "", cls);
    }
    const section14 = (t) => (controls += "<h4>" + t + "</h4>"),
      measure = (...pairs) => metrics.push(...pairs);
    const pts = (x, y) => fix(x, 3) + "," + fix(y, 3);
    function line14(x, y, u, w, color = G, r = 1, d = "") {
      svg +=
        '<line x1="' +
        x +
        '" y1="' +
        y +
        '" x2="' +
        u +
        '" y2="' +
        w +
        '" stroke="' +
        color +
        '" stroke-width="' +
        r +
        '" stroke-dasharray="' +
        d +
        '"/>';
    }
    function path14(arr, color = A, width = 3, fill = "none") {
      if (!arr.length) return;
      svg +=
        '<path d="M' +
        arr.map((p) => pts(...p)).join("L") +
        '" fill="' +
        fill +
        '" stroke="' +
        color +
        '" stroke-width="' +
        width +
        '" stroke-linejoin="round" stroke-linecap="round"/>';
    }
    function dot14(x, y, r = 5, c = A, stroke = "none") {
      svg +=
        '<circle cx="' +
        x +
        '" cy="' +
        y +
        '" r="' +
        r +
        '" fill="' +
        c +
        '" stroke="' +
        stroke +
        '" stroke-width="2"/>';
    }
    function rect(x, y, w, h, c = B, r = 6, st = "none") {
      svg +=
        '<rect x="' +
        x +
        '" y="' +
        y +
        '" width="' +
        w +
        '" height="' +
        h +
        '" fill="' +
        c +
        '" rx="' +
        r +
        '" stroke="' +
        st +
        '"/>';
    }
    function txt(x, y, t, c = F, n = 16, a = "middle") {
      svg +=
        '<text x="' +
        x +
        '" y="' +
        y +
        '" fill="' +
        c +
        '" font-size="' +
        n +
        '" text-anchor="' +
        a +
        '" dominant-baseline="central">' +
        esc(t) +
        "</text>";
    }
    function axes(x0, x1, y0, y1, xLabel = "x", yLabel = "y") {
      const X = (x) => 70 + (660 * (x - x0)) / (x1 - x0 || 1),
        Y = (y) => 420 - (360 * (y - y0)) / (y1 - y0 || 1);
      for (let i = 0; i <= 6; i++) {
        let x = 70 + i * 110,
          y = 420 - i * 60;
        line14(x, 60, x, 420);
        line14(70, y, 730, y);
        txt(x, 443, fix(x0 + ((x1 - x0) * i) / 6, 2), "#aec1da", 14);
        txt(61, y, fix(y0 + ((y1 - y0) * i) / 6, 2), "#aec1da", 14, "end");
      }
      if (x0 <= 0 && x1 >= 0) line14(X(0), 60, X(0), 420, "#7990ac", 1.8);
      if (y0 <= 0 && y1 >= 0) line14(70, Y(0), 730, Y(0), "#7990ac", 1.8);
      txt(747, 444, xLabel, A, 15, "start");
      txt(70, 34, yLabel, A, 15, "start");
      return (x, y) => [X(x), Y(y)];
    }
    function curve(P, f, l, h, c = A, n = 320) {
      let line = [];
      const flush = () => {
        path14(line, c);
        line = [];
      };
      for (let i = 0; i <= n; i++) {
        const x = l + ((h - l) * i) / n,
          p = P(x, f(x));
        if (!isFinite(p[1]) || p[1] < -600 || p[1] > 1100) {
          flush();
          continue;
        }
        if (line.length && abs(line.at(-1)[1] - p[1]) > 300) flush();
        line.push(p);
      }
      flush();
    }
    function series(arr, xl = "n", yl = "Value", colors = [A, B, C, D]) {
      const vals = arr.flat().filter(Number.isFinite);
      if (!vals.length) throw Error("No finite data in range.");
      let lo = min(...vals, 0),
        hi = max(...vals, 0);
      if (hi === lo) hi++;
      let P = axes(0, max(1, arr[0].length - 1), lo, hi, xl, yl);
      arr.forEach((a, i) => {
        path14(
          a.map((y, x) => P(x, y)),
          colors[i % colors.length],
        );
        if (a.length < 25) a.forEach((y, x) => dot14(...P(x, y), 5, colors[i % colors.length]));
      });
    }
    function progress14(end = 100, start = 50, id = "time", title = "Progress") {
      const n = integer(id, title, start, 0, end);
      onStep = () => (v[id] = (v[id] + 1) % (end + 1));
      return n;
    }
    const listNum = (s, minN = 1, maxN = 100) => {
      const a = s
        .trim()
        .split(/[\s,;]+/)
        .map(Number);
      if (!s.trim() || a.length < minN || a.length > maxN || a.some((x) => !isFinite(x) || abs(x) > 1e7))
        throw Error("Enter " + minN + "–" + maxN + " finite numbers, up to 10 million in magnitude.");
      return a;
    };
    // Whitelisted expression tree shared by the plotter and the solver.
    const funcs14 = {
      sin,
      cos,
      tan: (x) => (Math.abs(Math.cos(x)) < 1e-14 ? NaN : Math.tan(x)),
      asin: Math.asin,
      acos: Math.acos,
      atan: Math.atan,
      sinh: Math.sinh,
      cosh: Math.cosh,
      tanh: Math.tanh,
      sqrt,
      cbrt: Math.cbrt,
      abs,
      log,
      ln: log,
      log10: Math.log10,
      exp,
    };
    function tree(raw) {
      const str = raw
        .toLowerCase()
        .replaceAll("π", "pi")
        .replaceAll("θ", "t")
        .replaceAll("√", "sqrt")
        .replace(/[·×]/g, "*")
        .replaceAll("÷", "/")
        .replaceAll("−", "-")
        .replaceAll("²", "^2")
        .replaceAll("³", "^3")
        .replaceAll("**", "^");
      if (!str.trim() || str.length > 180) throw Error("Enter a formula up to 180 characters.");
      const ts = str.match(
        /(?:\d*\.\d+|\d+\.?)(?:e[+-]?\d+)?|asin|acos|atan|sinh|cosh|tanh|sin|cos|tan|sqrt|cbrt|abs|exp|log10|log|ln|pi|[^\s]/g,
      );
      if (ts.some((t, i) => i && isFinite(+t) && isFinite(+ts[i - 1])))
        throw Error("Separate numbers with * or check the decimal point.");
      let pos = 0;
      function atom() {
        let t = ts[pos++],
          u;
        if (t === "-" || t === "+") return t === "-" ? ["*", -1, atom()] : atom();
        if (t === "(" || Object.hasOwn(funcs14, t)) {
          if (t !== "(" && ts[pos++] !== "(") throw Error("Use parentheses as in sin(x).");
          u = add();
          if (ts[pos++] !== ")") throw Error("Check the closing parentheses.");
          if (t !== "(") u = [t, u];
        } else if (isFinite(+t)) u = +t;
        else if (t === "pi" || t === "e") u = t === "pi" ? PI : Math.E;
        else if (/^[xyztabc]$/.test(t)) u = t;
        else throw Error("Unexpected " + (t || "end of input") + ". Check the expression or open Examples.");
        if (ts[pos] === "^") {
          pos++;
          u = ["^", u, atom()];
        }
        return u;
      }
      function mul() {
        let u = atom();
        while (pos < ts.length && !["+", "-", ")"].includes(ts[pos])) {
          let t = ts[pos];
          if (t === "*" || t === "/") pos++;
          u = [t === "/" ? "/" : "*", u, atom()];
        }
        return u;
      }
      function add() {
        let u = mul();
        while (["+", "-"].includes(ts[pos])) u = [ts[pos++], u, mul()];
        return u;
      }
      let u = add();
      if (pos !== ts.length) throw Error("Check your parentheses.");
      return u;
    }
    const vars = (u) => (Array.isArray(u) ? vars(u[1]) + vars(u[2]) : typeof u === "string" ? u : "");
    function fn14(u) {
      if (typeof u === "number") return () => u;
      if (typeof u === "string") return (p) => p[u];
      let [op, x, y] = u,
        l = fn14(x);
      if (y == null) return (p) => funcs14[op](l(p));
      let r = fn14(y);
      return {
        "+": (p) => l(p) + r(p),
        "-": (p) => l(p) - r(p),
        "*": (p) => l(p) * r(p),
        "/": (p) => l(p) / r(p),
        "^": (p) => l(p) ** r(p),
      }[op];
    }
    function math14(u) {
      if (!Array.isArray(u))
        return typeof u === "number" ? "<mn>" + fix(u, 6) + "</mn>" : "<mi>" + esc(u) + "</mi>";
      const [k, l, r] = u,
        par = (a) => "<mrow><mo>(</mo>" + math14(a) + "<mo>)</mo></mrow>",
        operand = (a) => (Array.isArray(a) && a[2] != null ? par(a) : math14(a));
      if (k === "/") return "<mfrac>" + math14(l) + math14(r) + "</mfrac>";
      if (k === "^") return "<msup>" + operand(l) + math14(r) + "</msup>";
      if (k === "sqrt") return "<msqrt>" + math14(l) + "</msqrt>";
      if (!r && r !== 0) return "<mrow><mi>" + k + "</mi>" + par(l) + "</mrow>";
      return (
        "<mrow>" +
        (k === "*" ? operand(l) : math14(l)) +
        "<mo>" +
        (k === "*" ? "·" : k) +
        "</mo>" +
        (k === "*" || k === "-" ? operand(r) : math14(r)) +
        "</mrow>"
      );
    }
    function splitGraph(text) {
      const parts = text
        .toLowerCase()
        .replace(/\s+/g, " ")
        .trim()
        .split(";")
        .map((t) => t.trim());
      if (parts.length > 4) throw Error("Plot up to four layers at once.");
      const rows = parts.map((t) => {
        let [a, b, ...extra] = t.split("=");
        a = a.replace(/\s/g, "");
        if (extra.length || (b !== undefined && (!a || !b.trim())))
          throw Error("Use one equals sign per layer.");
        if (!b && /^f\(x(,y)?\)$/.test(a)) throw Error("Add a formula such as f(x,y) = x² − y².");
        const known = ["x", "y", "z", "r", "f(x)", "f(x,y)"];
        let type = b == null ? "" : known.includes(a) ? a : "implicit";
        let u = tree(!type ? t : type === "implicit" ? "(" + a + ")-(" + b + ")" : b);
        if (!type) type = vars(u).includes("y") ? "z" : "y";
        if (type === "x" && !vars(u).includes("t") && parts.length === 1) {
          u = ["-", type, u];
          type = "implicit";
        }
        if (type === "f(x)") type = "y";
        if (type === "f(x,y)") type = "z";
        if (["x", "y", "z"].includes(type) && vars(u).includes(type) && b != null) {
          u = ["-", type, u];
          type = "implicit";
        }
        return { type, u, t, letters: vars(u), f: fn14(u) };
      });
      const types = rows.map((x) => x.type).join("");
      const param = types === "xy" || types === "xyz";
      if (param && rows.some((r) => /[xyz]/.test(r.letters)))
        throw Error("Parametric curves use t, e.g. x=cos(t); y=sin(t); z=t/4.");
      if (
        !param &&
        rows.some(
          (r) =>
            r.type === "x" ||
            (r.type === "r" && /[xyz]/.test(r.letters)) ||
            (r.type !== "r" && r.letters.includes("t")) ||
            (r.type === "y" && /[yz]/.test(r.letters)) ||
            (r.type === "z" && r.letters.includes("z")),
        )
      )
        throw Error("Try y=f(x), z=f(x,y), r=cos(3t), or x=cos(t); y=sin(t).");
      const three = param
        ? types === "xyz"
        : rows.some((r) => r.type === "z" || (r.type === "implicit" && r.letters.includes("z")));
      if (three && !param && rows.some((r) => r.type === "r" || r.type === "y"))
        throw Error("Keep all layers in the same dimension.");
      return { rows, three, param, letters: rows.map((r) => r.letters).join("") };
    }
    const example14 = [
      "z = a sin(b x) cos(c y)",
      "x²+y²+z²=25",
      "y=x²-2; y=sin(x)",
      "x=cos(t); y=sin(t); z=t/4",
      "r=3cos(5θ)",
      "x²+y²=9",
      "z=x²-y²; z=2",
      "z=sin(sqrt(x²+y²))",
      "z=6-3x-2y",
      "f(x)=abs(x)",
    ];
    // Interpolate a level crossing. Shared by marching squares and tetrahedra.
    function cross14(p, q) {
      let u = p.at(-1) / (p.at(-1) - q.at(-1));
      return p.slice(0, -1).map((x, i) => x + u * (q[i] - x));
    }
    function squares(f, P, R, c, level = 0, n = 80, ox = 0, oy = 0) {
      let prev = [];
      for (let j = 0; j <= n; j++) {
        let y = oy + R * ((2 * j) / n - 1),
          row = seq(n + 1, (i) => {
            let x = ox + R * ((2 * i) / n - 1);
            return [x, y, f(x, y) - level];
          });
        if (j)
          for (let i = 1; i <= n; i++) {
            const box = [prev[i - 1], prev[i], row[i], row[i - 1]],
              hits = [];
            if (!box.every((a) => isFinite(a[2]))) continue;
            box.forEach((p, k) => {
              let q = box[(k + 1) % 4];
              if (q[2] < 0 !== p[2] < 0) hits.push(P(...cross14(p, q)));
            });
            for (let k = 1; k < hits.length; k += 2) line14(...hits[k - 1], ...hits[k], c, 2.5);
          }
        prev = row;
      }
    }
    function isoMesh(f, R, n) {
      let size = n + 1,
        vertices = [],
        tri = [],
        step = (2 * R) / n;
      for (let z = 0; z <= n; z++)
        for (let y = 0; y <= n; y++)
          for (let x = 0; x <= n; x++) {
            const p = [x * step - R, y * step - R, z * step - R];
            vertices.push([...p, f(...p)]);
          }
      const m = size * size,
        off = [0, 1, size, 1 + size, m, m + 1, m + size, m + size + 1];
      for (let k = 0; k < n; k++)
        for (let j = 0; j < n; j++)
          for (let i = 0; i < n; i++) {
            const q = off.map((a) => vertices[i + j * size + k * m + a]);
            if (q.every((p) => p[3] >= 0) || q.every((p) => p[3] < 0) || !q.every((p) => isFinite(p[3])))
              continue;
            for (const [l, r] of [
              [1, 3],
              [3, 2],
              [2, 6],
              [6, 4],
              [4, 5],
              [5, 1],
            ]) {
              let tet = [q[0], q[l], q[r], q[7]],
                a = tet.filter((p) => p[3] < 0),
                b = tet.filter((p) => p[3] >= 0);
              if (!a.length || !b.length) continue;
              let face = a.flatMap((p) => b.map((t) => cross14(p, t)));
              if (face.length === 4) [face[2], face[3]] = [face[3], face[2]];
              tri.push(face);
            }
          }
      return tri;
    }
    let meshCache = new Map();
    function studioGraph() {
      const expr = def("expr", example14[0]);
      const { rows, three, param, letters } = splitGraph(expr);
      const p = {};
      if (/[abc]/.test(letters)) section14("Live parameters");
      for (let c of "abc") if (letters.includes(c)) p[c] = num(c, c, c === "a" ? 1.5 : 1, -5, 5, 0.05);
      section14("Graph settings");
      const implicit = rows.some((r) => r.type === "implicit"),
        polar = rows.some((r) => r.type === "r");
      const mode =
        three && !param
          ? sel("view", "Projection", ["Surface", "Contour map", "Slice at x", "Slice at y", "Slice at z"])
          : 0;
      const R = num("span", "Domain ±", implicit ? 6 : 4, 0.25, 40, 0.25);
      let z0 = mode ? num("level", mode === 1 ? "Contour level" : "Slice position", 0, -R, R, 0.05) : 0;
      const T = param || polar ? num("period", "End angle × π", param ? 6 : 2, 0.25, 16, 0.25) * PI : 0;
      const color = sel("tone", "Palette", ["Aurora", "Sunset", "Ocean"]);
      const colors = [
        [A, B, C, D],
        [C, D, B, A],
        [B, A, D, C],
      ][color];
      const fun = rows.map((r) => (x = 0, y = 0, z = 0, t = 0) => {
        Object.assign(p, { x, y, z, t });
        return r.f(p);
      });
      const at = (t) =>
        param ? fun.map((f) => f(0, 0, 0, t)) : [cos(t) * fun[0](0, 0, 0, t), sin(t) * fun[0](0, 0, 0, t)];
      const locked = mode >= 2 ? mode - 2 : -1;
      if (locked >= 0) {
        v["p" + "xyz"[locked]] = z0;
        controls += hint("Locked to slice · " + "xyz"[locked] + " = " + fix(z0));
      }
      const sample =
        locked === 0
          ? z0
          : param || polar
            ? num("probe", "Trace t", 1, 0, T, 0.01)
            : num("px", "Evaluate x", 1, three ? -R : -1000, three ? R : 1000, 0.01);
      const py =
        locked === 1 ? z0 : (three && !param) || implicit ? num("py", "Evaluate y", 0, -R, R, 0.01) : 0;
      const pz =
        locked === 2 ? z0 : three && (implicit || locked >= 0) ? num("pz", "Evaluate z", 0, -R, R, 0.01) : 0;
      const evals = fun.map(
        (f, i) => f(sample, py, pz) - (locked >= 0 && rows[i].type !== "implicit" ? pz : 0),
      );

      if (three && !param)
        controls += hint(
          "Probe (" +
            [sample, py, implicit || locked >= 0 ? pz : evals[0]].map((t) => fix(t)).join(", ") +
            ")",
        );
      caption = rows.map((r, i) => '<i style="background:' + colors[i] + '"></i>' + esc(r.t)).join("　");
      let found = [];
      const r = R / zoom14;
      if (!three || mode) {
        let x0 = num("xcenter", "Center x", 0, -1000, 1000, 0.1),
          y0 = num("ycenter", "Center y", 0, -1000, 1000, 0.1);
        const windowR = (r * 330) / 180;
        const P = axes(
          x0 - windowR,
          x0 + windowR,
          y0 - r,
          y0 + r,
          mode === 2 ? "y" : "x",
          mode === 2 || mode === 3 ? "z" : "y",
        );
        svg +=
          '<defs><clipPath id="grid14"><rect x="70" y="60" width="660" height="360"/></clipPath></defs><g clip-path="url(#grid14)">';
        if (param || polar) {
          const points = seq(901, (i) => P(...at((T * i) / 900))).filter((pt) => pt.every(Number.isFinite));
          if (!points.length) throw Error("No real polar or parametric points in this range.");
          path14(points, colors[0]);
          if (at(sample).every(Number.isFinite)) dot14(...P(...at(sample)), 6, C);
        } else
          rows.forEach(({ type }, i) => {
            const f = fun[i],
              c = colors[i];
            if (mode) {
              const g = (x, y, z) => (type === "implicit" ? f(x, y, z) : f(x, y) - z);
              const slice = (a, b, k = z0) =>
                mode === 2 ? g(k, a, b) : mode === 3 ? g(a, k, b) : g(a, b, k);
              if (mode === 1)
                for (let j = -4; j <= 4; j++)
                  if (j)
                    squares(
                      (a, b) => slice(a, b, z0 + (j * R) / 5),
                      P,
                      windowR,
                      j < 0 ? "#6d91df88" : "#57dabb88",
                      0,
                      72,
                      x0,
                      y0,
                    );
              squares(slice, P, windowR, C, 0, 156, x0, y0);
              if (locked >= 0)
                dot14(...P(mode === 2 ? py : sample, mode === 2 || mode === 3 ? pz : py), 5, A);
            } else if (type === "implicit") squares(f, P, windowR, c, 0, 180, x0, y0);
            else {
              if (i === 0 && Number.isFinite(v.lower) && Number.isFinite(v.upper)) {
                const start = v.lower,
                  end = v.upper,
                  pts = seq(121, (j) => {
                    const x = start + ((end - start) * j) / 120;
                    return P(x, f(x));
                  });
                if (pts.every((pt) => pt.every(Number.isFinite))) {
                  path14([P(start, 0), ...pts, P(end, 0)], "#59e2d477", 1, "#55edc92c");
                  for (let x of [start, end]) line14(...P(x, y0 - r), ...P(x, y0 + r), C, 1.5, "4 4");
                  controls += hint("Integration bounds · " + fix(start) + " to " + fix(end));
                }
              }
              curve(P, f, x0 - windowR, x0 + windowR, c, 960);
              if (abs(f(sample) - y0) <= r) dot14(...P(sample, f(sample)), 5, c, F);
            }
          });
        if (!mode && !param && !polar && !implicit && rows.length >= 2) {
          for (let i = 1; i < rows.length; i++) {
            let diff = (x) => fun[0](x) - fun[i](x),
              last = -Infinity;
            for (let j = 1; j <= 800; j++) {
              let a = x0 + windowR * ((2 * (j - 1)) / 800 - 1),
                b = x0 + windowR * ((2 * j) / 800 - 1);
              if (diff(a) * diff(b) > 0 || diff(a) === diff(b)) continue;
              for (let k = 0; k < 30; k++) {
                let m = (a + b) / 2;
                if (diff(a) * diff(m) <= 0) b = m;
                else a = m;
              }
              let x = (a + b) / 2,
                y = fun[0](x);
              if (abs(diff(x)) < 1e-5 && abs(y - y0) <= r && x - last > 1e-5) {
                dot14(...P(x, y), 6, C, "#101823");
                found.push("(" + fix(x, 3) + ", " + fix(y, 3) + ")");
                last = x;
              }
            }
          }
        }
        svg += "</g>";
        plotClick = (x, y) => {
          if (!param && !polar) {
            v[mode === 2 ? "py" : "px"] = lim(
              x0 + ((x - 400) / 180) * r,
              three ? -R : -1000,
              three ? R : 1000,
            );
            if (three || implicit)
              v[mode === 2 || mode === 3 ? "pz" : "py"] = lim(y0 + ((240 - y) / 180) * r, -R, R);
          }
        };
      } else {
        rotate = true;
        const az = def("az", 0.69),
          elv = def("el", 0.53),
          ca = cos(az),
          sa = sin(az),
          ce = cos(elv),
          se = sin(elv),
          sc = (zoom14 * 245) / R;
        const equal = sel("equal", "Axis scaling", ["Fit surface", "Equal units 1:1:1"]);
        const height = equal ? 1 : num("height", "Vertical scale", 1, 0.1, 3, 0.05);
        const mesh = sel("mesh", "Surface style", ["Shaded mesh", "Solid", "Wireframe"]);
        let zScale = height;
        if (!equal && !implicit && !param) {
          const maxz = fun
            .flatMap((f) => seq(121, (i) => abs(f((((i % 11) - 5) * R) / 5, ((floor(i / 11) - 5) * R) / 5))))
            .filter(Number.isFinite)
            .sort((a, b) => a - b);
          zScale *= (0.44 * R) / (maxz[floor(maxz.length * 0.96)] || 1);
        }
        const proj = (x, y, z) => [
          400 + sc * (x * ca + y * sa),
          247 + sc * ((x * sa - y * ca) * se - z * zScale * ce),
          sc * ((x * sa - y * ca) * ce + z * zScale * se),
        ];
        const xy = (...a) => proj(...a).slice(0, 2);
        let ground = (-0.56 * R) / zScale;
        for (let i = -6; i <= 6; i++) {
          let u = (i * R) / 5;
          line14(...xy(u, -R * 1.2, ground), ...xy(u, R * 1.2, ground), "#30465d88");
          line14(...xy(-R * 1.2, u, ground), ...xy(R * 1.2, u, ground), "#30465d88");
        }
        for (let i = 0; i < 3; i++) {
          let end = i === 2 ? (0.98 * R) / zScale : 1.17 * R;
          let axis = (t) => xy(...seq(3, (j) => (i === j ? t : 0)));
          line14(...axis(-end), ...axis(end), "#91a7c7", 1.3);
          txt(...axis(end * 1.045), "xyz"[i], F, 18);
          for (let k of [-2, -1, 1, 2]) {
            let pt = axis((end * k) / 2.5);
            txt(pt[0] - 8, pt[1] + 12, fix((end * k) / 2.5, 1), "#9cb2d1", 12);
          }
        }
        if (param) {
          path14(
            seq(801, (i) => xy(...at((i * T) / 800))).filter((pt) => pt.every(Number.isFinite)),
            A,
            4,
          );
          if (at(sample).every(Number.isFinite)) dot14(...xy(...at(sample)), 7, C);
        } else {
          let faces = [];
          for (let idx = 0; idx < rows.length; idx++) {
            let f = fun[idx],
              iso = rows[idx].type === "implicit",
              n = lite ? 24 : 46;
            let code = JSON.stringify([rows[idx].t, R, p.a, p.b, p.c, n]);
            let polygons = meshCache.get(code);
            if (!polygons) {
              if (iso) polygons = isoMesh(f, R, lite ? 12 : 20);
              else {
                const grid = seq(n + 1, (i) =>
                  seq(n + 1, (j) => {
                    let x = R * ((i * 2) / n - 1),
                      y = R * ((j * 2) / n - 1);
                    return [x, y, f(x, y)];
                  }),
                );
                polygons = [];
                for (let i = 1; i <= n; i++)
                  for (let j = 1; j <= n; j++)
                    polygons.push([grid[i - 1][j - 1], grid[i][j - 1], grid[i][j], grid[i - 1][j]]);
              }
              if (meshCache.size > 6) meshCache.clear();
              meshCache.set(code, polygons);
            }
            for (let a of polygons) {
              if (a.some((pt) => !isFinite(pt[2]) || abs(pt[2] * zScale) > 2.4 * R)) continue;
              const q = a.map((pt) => proj(...pt)),
                z = (avg(a.map((pt) => pt[2])) * zScale) / R;
              const hue = idx ? 25 + idx * 12 : [201, 20, 222][color] - z * (color === 2 ? 45 : 96);
              let col = "hsl(" + hue + " 78% " + lim(53 + z * 32 + q[0][2] / 65, 26, 80) + "%)";
              faces.push([
                avg(q.map((pt) => pt[2])),
                '<polygon points="' +
                  q.map((t) => fix(t[0], 1) + "," + fix(t[1], 1)).join(" ") +
                  '" fill="' +
                  (mesh === 2 ? "none" : col) +
                  '" stroke="' +
                  (mesh === 2 ? col : mesh === 1 ? col : "#12254077") +
                  '" stroke-width="' +
                  (mesh === 1 ? 1.2 : 0.75) +
                  '"/>',
              ]);
            }
          }
          faces.sort((a, b) => a[0] - b[0]);
          svg += faces.map((a) => a[1]).join("");
          if (!faces.length) txt(400, 250, "No surface sampled. Change the domain or scale.", C);
          if (!implicit && isFinite(evals[0]) && abs(evals[0] * zScale) < 2.4 * R)
            dot14(...xy(sample, py, evals[0]), 6, C, F);
          if (!implicit && fun.length >= 2) {
            const before = svg.length;
            for (let i = 1; i < fun.length; i++)
              squares(
                (x, y) => fun[0](x, y) - fun[i](x, y),
                (x, y) => xy(x, y, fun[0](x, y)),
                R,
                C,
                0,
                58,
              );
            if (svg.length > before) found.push("Gold · shared heights");
          }
        }
        if (!param && [sample, py, implicit ? pz : evals[0]].every(Number.isFinite))
          dot14(...xy(sample, py, implicit ? pz : evals[0]), 6, C, F);
      }
      onStep = () => {
        if (rotate) v.az = (v.az + 0.035) % tau;
        else if (param || polar) v.probe = (sample + 0.04) % T;
        else if (mode === 2) v.py = py >= R ? -R : py + R / 80;
        else v.px = sample >= R ? -R : sample + R / 80;
      };
      measure(
        ["View", mode ? ["", "Contours", "x slice", "y slice", "z slice"][mode] : three ? "3D" : "2D"],
        [
          param || polar ? "Point" : implicit || locked >= 0 ? "Residuals" : "Values",
          (param || polar ? at(sample) : evals).map((x) => fix(x)).join(" · "),
        ],
        [found.length ? "Intersection" : "Domain", found[0] || "± " + fix(R)],
      );
      if (!param && !polar && rows.length && key === "studio") {
        const table = seq(9, (i) => {
          const u = (R * (i - 4)) / 4;
          const pt = locked === 0 ? [z0, u, pz] : locked === 1 ? [u, z0, pz] : [u, py, pz];
          const f = fun[0](...pt);
          return (
            "<tr>" +
            [...pt.slice(0, three ? 3 : implicit ? 2 : 1), f].map((x) => "<td>" + fix(x) + "</td>").join("") +
            "</tr>"
          );
        });
        body14 +=
          '<details class="mcard"><summary>Sample table · first layer</summary><div class="table20"><table><thead><tr><th>x</th>' +
          (three || implicit ? "<th>y</th>" : "") +
          (three ? "<th>z input</th>" : "") +
          "<th>" +
          (implicit ? "Residual" : "Value") +
          "</th></tr></thead><tbody>" +
          table.join("") +
          "</tbody></table></div></details>";
      }
      if (found.length) controls += hint("First layer crossings • " + found.slice(0, 10).join("  "));
      controls += hint(
        implicit
          ? "An implicit equation has residual zero on the shape."
          : "Use semicolons between layers. Add a, b or c to create sliders.",
      );
      if (rows.length === 1)
        controls += '<div class="eqpreview"><math display="block">' + math14(rows[0].u) + "</math></div>";
      if (!param && !implicit && !polar && rows.length === 1)
        act("toClassic", "Open calculus controls", () =>
          go14(
            (three ? "graphing" : "derivatives") +
              "?eq=" +
              encodeURIComponent(
                (three ? "z=" : "y=") +
                  rows[0].t
                    .split("=")
                    .pop()
                    .replace(/asin|acos|atan|abs|cbrt|cosh|cos|tan|[abc]/g, (x) =>
                      x.length > 1 ? x : "(" + p[x] + ")",
                    ),
              ),
          ),
        );
    }
    // Symbolic rules. Unsupported integrands are rejected before any answer is displayed.
    function simp(k, a, b) {
      if (typeof a === "number" && typeof b === "number" && Number.isFinite(fn14([k, a, b])({})))
        return fn14([k, a, b])({});
      if (k === "+" && !a) return b;
      if ((k === "+" || k === "-") && b === 0) return a;
      if (k === "*" && (a === 0 || b === 0)) return 0;
      if (k === "*" && a === 1) return b;
      if ((k === "*" || k === "/" || k === "^") && b === 1) return a;
      if (k === "^" && b === 0) return 1;
      return [k, a, b];
    }
    function der(u, t) {
      if (!vars(u).includes(t)) return 0;
      if (u === t) return 1;
      const [k, a, b] = u,
        da = der(a, t),
        db = der(b, t),
        m = (x, y) => simp("*", x, y),
        q = (x, y) => simp("/", x, y),
        pow14 = (x, y) => simp("^", x, y);
      if (k === "+" || k === "-") return simp(k, da, db);
      if (k === "*") return simp("+", m(da, b), m(a, db));
      if (k === "/") return q(simp("-", m(da, b), m(a, db)), pow14(b, 2));
      if (k === "^")
        return !vars(b).includes(t)
          ? m(m(b, pow14(a, simp("-", b, 1))), da)
          : m(u, simp("+", m(db, ["ln", a]), q(m(b, da), a)));
      let r = {
        sin: ["cos", a],
        cos: m(-1, ["sin", a]),
        tan: q(1, pow14(["cos", a], 2)),
        exp: u,
        ln: q(1, a),
        log: q(1, a),
        sqrt: q(1, m(2, u)),
        abs: q(a, u),
        asin: q(1, ["sqrt", simp("-", 1, pow14(a, 2))]),
        acos: q(-1, ["sqrt", simp("-", 1, pow14(a, 2))]),
        log10: q(1, m(a, Math.LN10)),
        tanh: q(1, pow14(["cosh", a], 2)),
        cbrt: q(1, m(3, pow14(u, 2))),
        atan: q(1, simp("+", 1, pow14(a, 2))),
        sinh: ["cosh", a],
        cosh: ["sinh", a],
      }[k];
      if (!r) throw Error("This function has no derivative rule here. Try sin, cos, exp or a polynomial.");
      return m(r, da);
    }
    function primitive(u, t) {
      if (!vars(u).includes(t)) return simp("*", u, t);
      if (u === t) return ["/", ["^", t, 2], 2];
      const [k, a, b] = u;
      if (k === "+" || k === "-") return simp(k, primitive(a, t), primitive(b, t));
      if (k === "*" && !vars(a).includes(t)) return simp("*", a, primitive(b, t));
      if ((k === "*" || k === "/") && !vars(b).includes(t)) return simp(k, primitive(a, t), b);
      if (a === t && k === "^" && Number.isInteger(b) && b >= 0 && b <= 100)
        return ["/", ["^", t, b + 1], b + 1];
      if (a === t && ["sin", "cos", "exp"].includes(k))
        return { sin: ["*", -1, ["cos", t]], cos: ["sin", t], exp: u }[k];
      throw Error(
        "Use sums of monomials such as 2x^2*y + y^3 or sin(x), cos(x), exp(x). Expand products before integrating.",
      );
    }
    function replaceVar(u, t, n) {
      return Array.isArray(u)
        ? u[2] === undefined
          ? [u[0], replaceVar(u[1], t, n)]
          : simp(u[0], replaceVar(u[1], t, n), replaceVar(u[2], t, n))
        : u === t
          ? n
          : u;
    }
    const mathbox = (u) => '<math display="block">' + math14(u) + "</math>";
    function solver() {
      actions.trySimilar = () => {
        let k = Number(v.op);
        if (k === 10) v.matrix = "2,3,1,5";
        else if (k === 9) {
          v.rate = -0.3;
          v.init = 5;
        } else {
          v["eq" + k] = [
            "2x³ - 4x + 1",
            "exp(x)*cos(x)",
            "x*y² + 2x³",
            "(1-cos(x))/x²",
            "x²*y+2",
            "x²*y*z",
            "x*y*z",
            "y,z,x",
            "x²,y²,z²",
          ][k];
          delete v.atx;
          delete v.aty;
          delete v.atz;
        }
      };
      controls += btn("trySimilar", "Try another problem", "bolt");
      const pick = sel("op", "Operation", [
        "Definite integral",
        "Derivative",
        "Partial derivative",
        "Limit at a point",
        "Double integral",
        "Triple integral",
        "Gradient",
        "Curl",
        "Divergence",
        "Differential equation",
        "2 × 2 matrix",
      ]);
      const step = (t, d) => (body14 += card(t, d));
      if (pick === 10) {
        let nums = listNum(inp("matrix", "Matrix • row order", "3, 2, 1, 4"), 4, 4),
          [a, b, c, d] = nums,
          h = a * d - b * c;
        const row1=max(abs(a),abs(b)), row2=max(abs(c),abs(d));
        const normalized = row1&&row2 ? (a/row1)*(d/row2)-(b/row1)*(c/row2) : 0;
        const reliable = abs(normalized) > 1e-12 && Number.isFinite(h) && h !== 0;
        if (globalThis.Calc20) h=Calc20.matrix([[a,b],[c,d]],"Determinant");
        else if(abs(h)<=Number.EPSILON*(abs(a*d)+abs(b*c)))h=0;
        step("01　Arrange the rows", matrix14([nums.slice(0, 2), nums.slice(2)]));
        step("02　Compute ad − bc", a + " × " + d + " − (" + b + " × " + c + ") = " + fix(h));
        step(
          reliable
            ? "03　Swap the diagonal, negate the other entries and divide by the determinant"
            : "03　Check invertibility",
          reliable
            ? matrix14([
                [d / h, -b / h],
                [-c / h, a / h],
              ])
            : h === 0
              ? "Singular to working precision. No inverse."
              : "Ill-conditioned matrix. Inverse withheld.",
        );
        measure(["Determinant", fix(h)], ["Trace", fix(a + d)]);
        return;
      }
      if (pick === 9) {
        let k = num("rate", "Rate k", 0.5, -3, 3),
          y = num("init", "Initial y(0)", 2),
          x = num("end", "Evaluate at x", 2, 0, 5);
        step("01　Separate variables", "dy/dx = k y. For nonzero y, divide by y to obtain dy/y = k dx.");
        step("02　Integrate", "ln |y| = kx + C, so y = C₁ exp(kx). The zero solution also fits.");
        step("03　Use the initial value", "y(x) = " + y + " exp(" + k + "x)");
        measure(["y(" + x + ")", fix(y * exp(k * x))]);
        series([seq(51, (i) => y * exp((k * i) / 10))], "i", "y(i/10)");
        return;
      }
      const dimensions = [1, 1, 2, 1, 2, 3, 3, 3, 3][pick],
        vector = pick === 7 || pick === 8;
      const source = inp(
        "eq" + pick,
        vector ? "Field P, Q, R" : "Expression",
        ["x²+3x", "sin(x)*x²", "x²*y+3y²", "sin(x)/x", "x*y", "x*y*z", "x²+y²+z²", "-y,x,z", "x,y,z"][pick],
      );
      const us = source.split(",").map(tree),
        u = us[0],
        letters = "xyz".slice(0, dimensions);
      if (us.length !== (vector ? 3 : 1) || us.some((t) => [...vars(t)].some((c) => !letters.includes(c))))
        throw Error(
          "Use " +
            letters.split("").join(", ") +
            " as variables." +
            (vector ? " Enter three comma-separated components." : ""),
        );
      const p = { x: 0, y: 0, z: 0 },
        at = fn14(u);
      step("01　Read the input", us.map(mathbox).join(""));
      let l = -3,
        h = 3,
        df = null,
        variable = "x",
        shade = false;
      if ([0, 4, 5].includes(pick)) {
        let a = u,
          j = 2;
        shade = pick === 0;
        for (const c of letters) {
          const lo = num("lo" + c, c + " lower", 0),
            hi = num("hi" + c, c + " upper", c === "x" ? 2 : 1);
          if (c === "x") {
            l = min(lo, hi) - 0.5;
            h = max(lo, hi) + 0.5;
          }
          const reciprocal = Array.isArray(a) && a[0] === "/" && a[1] === 1 && a[2] === c;
          if (reciprocal && min(lo, hi) <= 0 && max(lo, hi) >= 0)
            throw Error("Undefined integral across zero. Split the interval and examine convergence.");
          const U = reciprocal ? ["ln", ["abs", c]] : primitive(a, c);
          step(
            "0" + j++ + "　Integrate with respect to " + c,
            (reciprocal
              ? "For 1/x use ln |x| on either side of zero."
              : "Treat other variables as constants. Use xⁿ → xⁿ⁺¹/(n+1) for powers, sin → −cos, cos → sin and exp → exp.") +
              mathbox(U),
          );
          a = simp("-", replaceVar(U, c, hi), replaceVar(U, c, lo));
          step("0" + j++ + "　Evaluate F(" + hi + ") − F(" + lo + ")", mathbox(a));
        }
        const val = fn14(a)(p);
        if (!isFinite(val)) throw Error("This integral is outside the supported real domain.");
        measure(["Integral", fix(val, 7)], ["Dimensions", dimensions]);
        if (!shade) return;
      } else {
        for (let c of letters) p[c] = num("at" + c, "Point " + c, pick === 3 ? 0 : 1);
        if (pick === 3) {
          let vals = seq(5, (i) => {
            let d = 10 ** (-i - 2);
            return [d, at({ x: p.x - d }), at({ x: p.x + d })];
          });
          step("02　Approach from both sides", matrix14([["h", "f(x−h)", "f(x+h)"], ...vals]));
          let [, a, b] = vals.at(-1),
            m = (a + b) / 2;
          let ok = vals
            .slice(-2)
            .every((row) => row.slice(1).every((t) => abs(t - m) < 0.0001 * (1 + abs(m))));
          step(
            "03　Compare the final samples",
            "Numerical evidence only. These samples cannot establish that a limit exists.",
          );
          measure(["Limit estimate", ok ? fix(m) : "Inconclusive"]);
          l = p.x - 2;
          h = p.x + 2;
        } else if (pick <= 2) {
          variable = pick === 2 ? ["x", "y"][sel("wrt", "Differentiate by", ["x", "y"])] : "x";
          let d = der(u, variable);
          df = fn14(d);
          step(
            "02　Apply the differentiation rules",
            {
              "*": "Product rule • u′v + uv′",
              "/": "Quotient rule • (u′v − uv′)/v²",
              "^": "Power rule with the inner derivative",
              "+": "Differentiate both terms and add.",
              "-": "Differentiate both terms and subtract.",
            }[u[0]] ||
              "Differentiate the outer function and multiply by the inner derivative. Constants have zero derivative.",
          );
          step(
            "03　Substitute the point into this derivative",
            mathbox(d) +
              hint("Teal shows the function. Purple shows the derivative. Check the original domain."),
          );
          measure(["Function", fix(at(p))], ["Derivative", isFinite(at(p)) ? fix(df(p)) : "Undefined"]);
          l = p[variable] - 3;
          h = p[variable] + 3;
        } else {
          let arr =
            pick === 6
              ? [..."xyz"].map((c) => der(u, c))
              : pick === 8
                ? us.map((u, i) => der(u, "xyz"[i]))
                : seq(3, (i) =>
                    simp(
                      "-",
                      der(us[(i + 2) % 3], "xyz"[(i + 1) % 3]),
                      der(us[(i + 1) % 3], "xyz"[(i + 2) % 3]),
                    ),
                  );
          step(
            "02　Take partial derivatives",
            ["∇f = (fₓ, fᵧ, f_z)", "∇ × F = (Rᵧ − Q_z, P_z − Rₓ, Qₓ − Pᵧ)", "∇ · F = Pₓ + Qᵧ + R_z"][
              pick - 6
            ] + arr.map(mathbox).join(""),
          );
          let out = arr.map((x) => fn14(x)(p));
          step("03　Evaluate at the selected point", out.map((x) => fix(x)).join(pick === 8 ? " + " : " , "));
          measure(["Result", pick === 8 ? fix(sum(out)) : out.map((x) => fix(x)).join(", ")]);
          return;
        }
      }
      const fs = [at, df].filter(Boolean).map((g) => (x) => g({ ...p, [variable]: x })),
        ys = fs
          .flatMap((f) => seq(100, (i) => f(l + ((h - l) * i) / 100)))
          .filter(Number.isFinite)
          .sort((a, b) => a - b);
      if (!ys.length) throw Error("No real values near this point.");
      let P = axes(l, h, min(-1, ys[0]), max(1, ys.at(-1)), variable);
      if (shade) {
        let amount = progress14(100, 100);
        for (let i = 0; i < amount; i++) {
          let x = v.lox + ((v.hix - v.lox) * i) / 100;
          line14(...P(x, 0), ...P(x, at({ x })), A + "66", 5);
        }
      }
      fs.forEach((f, i) => curve(P, f, l, h, i ? B : A));
    }
    function matrix14(rows, active = -1) {
      return (
        '<div class="mtable"><table>' +
        rows
          .map(
            (r, i) =>
              '<tr class="' +
              (i === active ? "lit" : "") +
              '">' +
              r.map((a) => "<td>" + esc(typeof a === "number" ? fix(a, 6) : a) + "</td>").join("") +
              "</tr>",
          )
          .join("") +
        "</table></div>"
      );
    }
    reg(
      "studio",
      "Graph studio",
      graphGroup,
      studioGraph,
      "Enter a function, then drag the surface to rotate it. Add a, b and c to see how parameters change the shape. Use a semicolon for layers or parametric coordinates. A gold curve marks equal heights of explicit surfaces. Sampling may miss narrow features and tangencies.",
      "مساوات لکھ کر انٹر دبائیں۔ سطح کو گھمائیں اور مختلف قدروں سے شکل میں تبدیلی دیکھیں۔",
    );
    reg(
      "solve",
      "Step solver",
      graphGroup,
      solver,
      "Start with the worked integral. Compare the area from 0 to 2 with the area from 2 to 0. The symbolic rules are limited to the operations shown. Check for singularities and domain restrictions.",
      "تکمل کی حدیں الٹ کر نتیجے کی علامت دیکھیں۔ پہلے فنکشن کا دائرہ معلوم کریں۔",
    );
    const courseIcons = {
      "Calculus I": "graph",
      "Calculus II": "solve",
      "Calculus III": "cube",
      Physics: "atom",
      "More math": "dash",
      "Algebra & more": "dash",
      DSA: "code",
      "Probability & stats": "bars",
      "Machine learning": "bolt",
      "Computer science": "chip",
    };
    courses.forEach(([title, , ids]) =>
      ids.forEach((i) =>
        reg(routes[i], names[i], title === "DSA" ? DS : title, null, lessons[i][1], urdu[i][0]),
      ),
    );
    function go14(hash) {
      if (location.hash === "#" + hash) route14();
      else location.hash = hash;
    }
    function rail() {
      const link = (id) => btn("go:" + id, labs[id].title, "", "railLink " + (id === key ? "selected" : ""));
      el("rail").innerHTML =
        '<div class="mbrand"><img width="34" alt="" src = "' +
        document.querySelector(".brand img").src +
        '" >MathVerse' +
        tool("menu", "close", "Close sidebar") +
        '</div><div class="scrollnav">' +
        window.MV20.nav() +
        btn("go:home", "My learning", "dash", key === "home" ? "selected" : "") +
        btn("go:studio", "Graph studio", "graph", key === "studio" ? "selected" : "") +
        btn("go:solve", "Step solver", "solve", key === "solve" ? "selected" : "") +
        "<h4>Courses</h4>" +
        Object.entries(groups)
          .filter(([g]) => g !== graphGroup)
          .map(
            ([g, ids]) =>
              btn(
                "fold:" + g,
                g + ic("next"),
                courseIcons[g] || "code",
                "fold " + (fold === g ? "down " : "") + (lab.group === g ? "current14" : ""),
              ) + (fold === g ? '<div class="children14">' + (Courses24.byGroup(g)?link(Courses24.home(Courses24.byGroup(g))):"") + ids.map(link).join("") + "</div>" : ""),
          )
          .join("") +
        "<h4>Study tools</h4>" +
        btn("go:notes", "Notebook", "note", key === "notes" ? "selected" : "") +
        btn("go:exam", "Practice & exams", "quiz", key === "exam" ? "selected" : "") +
        btn("saved", "Saved work", "save") +
        '</div><div class="railbase">' +
        window.MV20.bottom() +
        btn("feedback", "Send feedback", "chat") +
        btn("prefs", "Settings", "chip") +
        "</div>";
    }
    function toolbar() {
      el("top").innerHTML =
        tool("menu", "menu", "Toggle sidebar") +
        '<span class="crumb">' +
        esc(lab.group) +
        ic("next") +
        "</span><strong>" +
        esc(lab.title) +
        '</strong><div class="right14">' +
        btn("search", "<span>Find a lab</span><kbd>Ctrl K</kbd>", "search", "search14") +
        window.MV20.tools() +
        tool("lang", "book", "Language and lesson") +
        tool("theme", "sun", "Light or dark theme") +
        tool("save", "save", "Save experiment") +
        tool("share", "share", "Copy link") +
        tool("export", "download", "Export and print") +
        "</div>";
      el("bar").innerHTML =
        '<form id="studioForm"><span>ƒ<span>𝑥</span></span><input aria-label="Plot equation" spellcheck="false" autocomplete="off" id="expr14" maxlength="540" placeholder="Type an equation and press Enter" value="' +
        esc(key === "studio" ? def("expr", example14[0]) : "") +
        '">' +
        tool("keyboard", "key", "Math keyboard") +
        '<button class="mvb primary">Plot ↵</button>' +
        btn("examples", "Examples", "", "examples14") +
        '</form><div id="keys14" hidden></div>';
      el("studioForm").onsubmit = (e) => {
        e.preventDefault();
        plot14(el("expr14").value);
      };
      el("expr14").onfocus = (e) => e.target.select();
    }
    function plot14(x) {
      if (/^\s*[∫∂]/.test(x)) {
        const op = x.trim()[0] === "∫" ? 0 : 2,
          expr = x
            .trim()
            .slice(1)
            .replace(/\s*d[xX]$/, "")
            .trim();
        go14(
          "solve?state=" + encodeURIComponent(JSON.stringify({ op, ...(expr ? { ["eq" + op]: expr } : {}) })),
        );
        return;
      }
      try {
        splitGraph(x);
        write("recent", [...new Set([x, ...read("recent", [])])].slice(0, 6));
        go14("studio?eq=" + encodeURIComponent(x));
      } catch (e) {
        toast(e.message);
      }
    }
    function route14() {
      stop();
      el("popup").close();
      el("modal").close();
      closeMenu();
      document.body.classList.remove("focus", "quiet", "drawer");
      let [id, q] = location.hash.slice(1).split("?"),
        params = new URLSearchParams(q?.replaceAll("+", "%2B"));
      key = Object.hasOwn(labs, id) ? id : !id && labs.departments ? "departments" : "studio";
      lab = labs[key];
      old = !lab.run;
      window.mvActive = !old;
      fold = lab.group === graphGroup ? "" : lab.group;
      v = {};
      zoom14 = 1;
      manual = false;
      phase = 0;
      if (!old && params.has("state")) {
        try {
          const values = JSON.parse(params.get("state"));
          for (let [k, x] of Object.entries(values))
            if (
              /^[a-zA-Z]\w{0,30}$/.test(k) &&
              !Object.hasOwn(Object.prototype, k) &&
              ["string", "number", "boolean"].includes(typeof x) &&
              String(x).length <= 12000
            )
              v[k] = x;
        } catch {
          toast("Could not read these settings.");
        }
      }
      if (key === "studio" && Number.isFinite(v.zoom)) zoom14 = lim(v.zoom, 0.25, 5);
      if (key === "studio" && params.get("eq")) v.expr = params.get("eq");
      if (key === "studio" && typeof v.expr !== "string") delete v.expr;
      if (key === "studio" && v.expr && !Object.hasOwn(v, "ycenter")) {
        try {
          const parsed = splitGraph(v.expr);
          if (parsed.rows.length === 1 && parsed.rows[0].type === "y" && !/[abc]/.test(parsed.letters)) {
            const center = curveCenter((x) => parsed.rows[0].f({ x }));
            if (center && abs(center) <= 1000) v.ycenter = center;
          }
        } catch {}
      }
      if (old) {
        actions = {};
        setRun(false);
      } else if (running) setRun(false);
      el("legacy").hidden = !old;
      el("work").hidden = old;
      window.MV20?.before();
      rail();
      toolbar();
      el("bar").hidden = !!lab.modern;
      el("shell").classList.toggle("new20", !!lab.modern);
      el("rail").querySelector(".railLink.selected")?.scrollIntoView({ block: "nearest" });
      el("content").scrollTop = 0;
      if (old) {
        if (!plotFromURL()) switchTab(routes.indexOf(key));
        if (params.has("controls")) restoreLegacy(params.get("controls"));
        redraw();
      } else {
        document.title = lab.title + " · MathVerse";
        draw14();
      }
      if (key === "data" && v.sampleOnly) toast("Shared view with sample data. Original CSV omitted.");
      if (!["home", "exam", "notes"].includes(key) && !lab.private) write("last", key);
      window.MV20?.after();
    }
    function stop() {
      clearInterval(timer);
      playing = false;
    }
    function autoPlay() {
      if (playing) {
        stop();
        draw14();
        return;
      }
      if (!onStep) return;
      playing = true;
      draw14();
      timer = setInterval(
        () => {
          if (onStep) onStep();
          draw14();
        },
        [DS, CS].includes(lab.group) ? 700 : rotate ? 100 : 65,
      );
    }
    function draw14() {
      if (old) return;
      if (lab.modern) {
        window.MV20.show();
        return;
      }
      controls = "";
      body14 = "";
      svg = "";
      metrics = [];
      caption = "";
      actions = {};
      plotClick = null;
      rotate = false;
      onStep = null;
      let error = "";
      try {
        lab.run();
      } catch (e) {
        error = e.message;
        stop();
        svg = "";
        body14 = card("Check your input", esc(error));
        if (!(e instanceof Error)) console.warn(e);
      }
      let desk = el("work");
      const viz = svg
        ? '<div class="screen14"><div class="cap14">' +
          caption +
          '</div><svg id="viz14" aria-label="' +
          esc(lab.title) +
          '" role="img" viewBox="0 0 800 490" xmlns="http://www.w3.org/2000/svg" style="touch-action:' +
          (rotate ? "none" : "pan-y") +
          '">' +
          svg +
          '</svg><div class="bottom14"><small>' +
          (rotate ? "Drag to orbit  ·  Scroll to zoom" : plotClick ? "Tap the plot to explore" : "") +
          "</small>" +
          (key === "studio"
            ? btn("minus14", "−") + btn("plus14", "+") + tool("viewreset", "reset", "Restore view")
            : "") +
          tool("focus", "focus", "Focus view") +
          "</div></div>"
        : "";
      const tiles = metrics.length
        ? '<div class="metrics14">' +
          metrics
            .map(([a, b]) => "<div><small>" + esc(a) + "</small><strong>" + esc(b) + "</strong></div>")
            .join("") +
          "</div>"
        : "";
      const details = manual ? card("Study guide", guideText()) : "";
      const ctrl =
        '<div class="ch14"><b>Controls</b>' +
        btn("reset", "Reset", "reset") +
        '</div><div class="values14">' +
        controls +
        '</div><div class="trans14">' +
        (onStep
          ? btn("play14", playing ? "Pause" : "Play", "play", "primary") + btn("step14", "Step", "next")
          : "") +
        btn("guide", manual ? "Close" : "Learn", "book") +
        "</div>";
      if (!el("canvas14") || desk.dataset.key !== key) {
        desk.dataset.key = key;
        desk.innerHTML = '<div id="canvas14"></div><div id="controls14"></div>';
      }
      el("canvas14").innerHTML = viz + tiles + body14;
      el("controls14").hidden = !controls && !onStep;
      desk.classList.toggle("wide", el("controls14").hidden);
      const dock = el("controls14"),
        sc = dock.querySelector(".values14")?.scrollTop || 0;
      if (!preserve) {
        dock.innerHTML = ctrl;
        dock.querySelector(".values14").insertAdjacentHTML("afterbegin", details);
        dock.querySelector(".values14").scrollTop = sc;
      } else
        dock.querySelectorAll("[data-v]").forEach((input) => {
          if (
            input !== document.activeElement &&
            input.type !== "range" &&
            input.type !== "file" &&
            v[input.dataset.v] != null
          )
            input.value = v[input.dataset.v];
        });
      const graph = el("viz14");
      if (graph) {
        if (rotate) {
          graph.tabIndex = 0;
          graph.setAttribute(
            "aria-label",
            "3D graph. Arrow keys rotate, plus and minus zoom. " + metrics.map((m) => m.join(" ")).join(", "),
          );
          graph.onkeydown = (e) => {
            if (!["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "+", "-", "="].includes(e.key)) return;
            e.preventDefault();
            v.az += { ArrowRight: 0.12, ArrowLeft: -0.12 }[e.key] || 0;
            v.el = lim(v.el + ({ ArrowUp: 0.12, ArrowDown: -0.12 }[e.key] || 0), -1.5, 1.5);
            if (e.key.length === 1) zoom14 = lim(zoom14 * (e.key === "-" ? 0.85 : 1.18), 0.25, 5);
            refreshMesh();
          };
        }
        let fingers = new Map(),
          dist = 0,
          frame = 0;
        const queue = () => {
          if (!frame)
            frame = requestAnimationFrame(() => {
              frame = 0;
              if (graph.isConnected) refreshMesh();
            });
        };
        graph.onpointerdown = (e) => {
          if (rotate) {
            fingers.set(e.pointerId, [e.clientX, e.clientY]);
            dist = 0;
          }
          if (rotate) {
            turn = [e.clientX, e.clientY];
            graph.setPointerCapture(e.pointerId);
          }
        };
        graph.onpointermove = (e) => {
          if (rotate && turn && e.buttons) {
            fingers.set(e.pointerId, [e.clientX, e.clientY]);
            if (fingers.size === 2) {
              const [a, b] = [...fingers.values()],
                d = hypot(a[0] - b[0], a[1] - b[1]);
              if (dist) zoom14 = lim((zoom14 * d) / dist, 0.25, 5);
              dist = d;
              queue();
              return;
            }
            v.az += (e.clientX - turn[0]) * 0.009;
            v.el = lim(v.el + (e.clientY - turn[1]) * 0.009, -1.5, 1.5);
            turn = [e.clientX, e.clientY];
            queue();
          }
        };
        graph.onpointercancel = graph.onpointerup = (e) => {
          fingers.delete(e.pointerId);
          turn = [...fingers.values()][0] || 0;
        };
        graph.onclick = (e) => {
          if (plotClick) {
            let p = new DOMPoint(e.clientX, e.clientY).matrixTransform(graph.getScreenCTM().inverse());
            plotClick(p.x, p.y);
            draw14();
          }
        };
        if (key === "studio")
          graph.onwheel = (e) => {
            e.preventDefault();
            zoom14 = lim(zoom14 * exp(-e.deltaY * 0.001), 0.25, 5);
            draw14();
          };
      }
      if (el("csv14")) el("csv14").onchange = loadCSV;
    }
    function refreshMesh() {
      const savedBody = body14,
        savedActions = actions;
      try {
        body14 = "";
        actions = {};
        svg = "";
        controls = "";
        metrics = [];
        studioGraph();
        el("viz14").innerHTML = svg;
      } catch {
        turn = 0;
      } finally {
        body14 = savedBody;
        actions = savedActions;
      }
    }
    function guideText() {
      return (
        "<p " +
        (lang === "ur" ? 'dir="rtl" lang="ur"' : "") +
        ">" +
        (lang === "ur" ? lab.ur : lab.guide) +
        "</p>" +
        btn("language", lang === "ur" ? "English" : "اردو") +
        btn("mark", marks.includes(key) ? "Bookmarked ✓" : "Bookmark") +
        btn("feedback", "Feedback")
      );
    }
    function pop(title, html) {
      if (playing) {
        stop();
        draw14();
      }
      if (old) setRun(false);
      const d = el("popup");
      d.innerHTML =
        '<div class="ch14"><b>' +
        title +
        "</b>" +
        tool("close14", "close", "Close") +
        '</div><div id="inside14">' +
        html +
        "</div>";
      d.showModal();
      d.scrollTop = 0;
    }
    function download14(name, data, type = "text/plain") {
      const url = URL.createObjectURL(new Blob([data], { type })),
        a = document.createElement("a");
      a.href = url;
      a.download = name;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
    }
    function legacyValues(includeData = true) {
      const out = {};
      el("panel")
        .querySelectorAll('input[type="range"],select,button.switch')
        .forEach((t) => {
          if (typeof s[t.id] === "boolean" || typeof s[t.id] === "number") out[t.id] = s[t.id];
        });
      for (const k of includeData ? ["data", "values", "entries"] : [])
        if (Array.isArray(s[k]) && s[k].every(Number.isFinite)) out[k] = s[k];
      out.pal = s.pal;
      return out;
    }
    function restoreLegacy(raw) {
      try {
        const a = JSON.parse(raw);
        if (tab > 1 && Number.isInteger(a.p) && sets[tab][a.p]) choose(a.p);
        if (Number.isInteger(a.pal) && palettes[a.pal]) s.pal = a.pal;
        if (tab === 22 && Array.isArray(a.values) && a.values.every(Number.isInteger))
          s.values = parseArray(a.values.join(",")) || s.values;
        if (
          tab === 6 &&
          Array.isArray(a.entries) &&
          a.entries.length === 4 &&
          a.entries.every((x) => Number.isFinite(x) && abs(x) <= 5)
        )
          s.entries = a.entries;
        if ([33, 35, 38].includes(tab) && Array.isArray(a.data) && a.data.every(Number.isFinite))
          s.data = parseData7(
            tab === 38
              ? a.data
                  .map((x, j) => x + (j % 2 ? ";" : ","))
                  .join("")
                  .slice(0, -1)
              : a.data.join(","),
            tab,
          );
        build();
        for (let t of el("panel").querySelectorAll("select"))
          if (t.id !== "p" && t.id !== "destination" && Number.isInteger(a[t.id]) && t.options[a[t.id]])
            s[t.id] = a[t.id];
        build();
        for (let t of el("panel").querySelectorAll("input[type=range],button.switch")) {
          let val = a[t.id];
          if (t.type === "range" && Number.isFinite(val)) {
            t.value = val;
            t.dispatchEvent(new Event("input"));
          } else if (typeof val === "boolean") s[t.id] = val;
        }
        build();
      } catch {
        toast("Some saved controls could not be restored.");
      }
    }
    function snapshot(includeData = true) {
      if (old)
        return (
          key +
          "?" +
          (tab <= 1 ? "eq=" + encodeURIComponent(activeEquation()) + "&" : "") +
          "controls=" +
          encodeURIComponent(JSON.stringify(legacyValues(includeData)))
        );
      if (["home", "notes", "exam"].includes(key)) return key;
      const values = { ...v };
      if (key === "studio") values.zoom = zoom14;
      if (key === "data" && !includeData) {
        delete values.csv;
        values.sampleOnly = true;
      }
      return lab.private ? key : key + "?state=" + encodeURIComponent(JSON.stringify(values));
    }
    function save14() {
      let title = prompt("Name your saved experiment", key === "studio" ? v.expr : lab.title);
      if (!title) return;
      const next = [[title.slice(0, 120), snapshot()], ...saved].slice(0, 80);
      if (!write("saved", next)) return;
      saved = next;
      toast("Saved on this device");
    }
    function savedView() {
      pop(
        "Saved experiments",
        saved
          .map(
            ([name], i) =>
              '<div class="pair14">' +
              btn("restore:" + i, esc(name)) +
              tool("remove:" + i, "close", "Remove") +
              "</div>",
          )
          .join("") || hint("Use the bookmark icon to save an experiment."),
      );
    }
    function search14() {
      pop(
        "Find a lab",
        '<input id="query14" placeholder="Search by course or topic" aria-label="Search"><div id="results14"></div>',
      );
      const query = el("query14");
      query.oninput = () =>
        (el("results14").innerHTML =
          Object.values(labs)
            .filter((l) =>
              (
                l.title +
                " " +
                l.group +
                " " +
                l.ur +
                " " +
                (l.tags || "") +
                " " +
                window.MV20.localized(l.title)
              )
                .toLowerCase()
                .includes(query.value.trim().toLowerCase()),
            )
            .map((l) => btn("go:" + l.key, l.title + "<small>" + l.group + "</small>"))
            .join("") || hint("Try a shorter keyword."));
      query.oninput();
      query.focus();
      query.onkeydown = (e) => {
        if (e.key === "Enter") el("results14").querySelector("button")?.click();
      };
    }
    function export14(type) {
      if (!type)
        return pop(
          "Export work",
          btn("pdf", "Print / Save as PDF", "download") +
            (old || el("viz14")
              ? btn("png", "PNG image", "download") + btn("svg", "SVG image", "download")
              : "") +
            btn("notesfile", "Download notes", "note"),
        );
      if (old && type === "png") return el("capture").click();
      const str =
        '<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1080" viewBox="0 0 800 540"><rect width="800" height="540" fill="#0b1627"/><text x="25" y="28" font-size="17" fill="white">' +
        esc(lab.title + "  •  MathVerse") +
        '</text><g transform="translate(0,42)">' +
        (old
          ? '<image width="800" height="480" href = "' + canvas.toDataURL() + '"/>'
          : el("viz14").innerHTML) +
        "</g></svg>";
      if (type === "svg") return download14(key + ".svg", str, "image/svg+xml");
      let im = new Image();
      im.onload = () => {
        let c = document.createElement("canvas");
        c.width = 1600;
        c.height = 1080;
        c.getContext("2d").drawImage(im, 0, 0);
        const a = document.createElement("a");
        a.href = c.toDataURL();
        a.download = key + ".png";
        a.click();
      };
      im.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(str);
    }
    function ui(cmd) {
      if (window.MV20?.command(cmd)) return;
      let [a, j] = cmd.split(":");
      const shell = el("shell");
      if (Object.hasOwn(actions, cmd)) {
        actions[cmd]();
        draw14();
        return;
      }
      switch (a) {
        case "menu":
          document.body.classList.toggle(innerWidth <= 1100 ? "drawer" : "collapsed");
          redraw();
          break;
        case "go":
          go14(j);
          break;
        case "fold":
          fold = fold === j ? "" : j;
          rail();
          el("rail").querySelector(".down")?.scrollIntoView({ block: "nearest" });
          break;
        case "close14":
          el("popup").close();
          break;
        case "search":
          search14();
          break;
        case "lang":
          pop("Lesson", guideText());
          break;
        case "language":
          lang = lang === "ur" ? "en" : "ur";
          write("lang", lang);
          language = lang;
          if (el("popup").open) ui("lang");
          else draw14();
          break;
        case "mark":
          marks = marks.includes(key) ? marks.filter((x) => x !== key) : [...marks, key];
          if (!write("marks", marks)) return;
          toast("Bookmarks updated");
          if (el("popup").open) ui("lang");
          else draw14();
          break;
        case "theme":
          theme = theme === "light" ? "dark" : "light";
          shell.classList.toggle("day", theme === "light");
          write("theme", theme);
          break;
        case "guide":
          manual = !manual;
          draw14();
          el("controls14").querySelector(".values14").scrollTop = 0;
          if (manual && innerWidth < 861) el("controls14").scrollIntoView({ block: "start" });
          break;
        case "play14":
          autoPlay();
          break;
        case "step14":
          stop();
          onStep?.();
          draw14();
          break;
        case "reset":
          stop();
          v = key === "studio" ? { expr: v.expr } : {};
          zoom14 = 1;
          draw14();
          break;
        case "minus14":
        case "plus14":
          zoom14 = lim(zoom14 * (a === "plus14" ? 1.18 : 0.85), 0.25, 5);
          draw14();
          break;
        case "viewreset":
          zoom14 = 1;
          delete v.az;
          delete v.el;
          delete v.xcenter;
          delete v.ycenter;
          draw14();
          break;
        case "focus":
          document.body.classList.toggle("quiet");
          break;
        case "keyboard":
          window.MV20.keyboard();
          break;
        case "examples":
          pop(
            "Equations to explore",
            example14
              .concat(read("recent", []))
              .map((x, i) => btn("example:" + i, esc(x), "graph", "exampleRow"))
              .join("") + btn("forget", "Clear recent equations"),
          );
          break;
        case "example":
          el("popup").close();
          plot14(example14.concat(read("recent", []))[j]);
          break;
        case "forget":
          write("recent", []);
          ui("examples");
          break;
        case "save":
          save14();
          break;
        case "saved":
          savedView();
          break;
        case "restore":
          go14(saved[j][1]);
          break;
        case "remove":
          const remaining = saved.filter((_, i) => i !== +j);
          if (!write("saved", remaining)) return;
          saved = remaining;
          savedView();
          break;
        case "share": {
          let includeData = false;
          if (key === "data" && v.csv)
            includeData = confirm(
              "Share all " +
                v.csv.split("\n").length +
                " CSV lines? Anyone with this link can read the data. Preview: " +
                v.csv.slice(0, 110) +
                "\nCancel to share a sample dataset instead.",
            );
          const url = location.href.split("#")[0] + "#" + snapshot(includeData);
          prompt(
            lab.study24?"Copy this lesson link. Personal answers and notes stay private. Offline links need the same local file path.":"Copy this link. It includes the current inputs. Offline links need the same local file path.",
            url,
          );
          break;
        }
        case "export":
          export14();
          break;
        case "png":
        case "svg":
          el("popup").close();
          export14(a);
          break;
        case "pdf":
          el("popup").close();
          window.print();
          break;
        case "notesfile":
          download14("MathVerse-notes.txt", read("notes", ""));
          break;
        case "feedback":
          pop(
            "Feedback • " + lab.title,
            hint(
              "Describe your input, expected result and what you saw. Leave out personal information. " +
                (contact ? "" : "Add the project owner as recipient in your email app.") +
                "",
            ) +
              '<textarea id="report14" rows="6" placeholder="What could be better?"></textarea>' +
              btn("send", contact ? "Prepare email" : "Open email draft") +
              btn("report", "Download feedback"),
          );
          break;
        case "report":
        case "send": {
          let msg = lab.title + "\n" + el("report14").value;
          if (a === "report") download14("MathVerse-feedback.txt", msg);
          else
            location.href =
              "mailto:" + contact + "?subject=MathVerse%20feedback&body=" + encodeURIComponent(msg);
          break;
        }
        case "prefs":
          pop(
            "Settings",
            btn("theme", "Toggle theme", "sun") +
              btn("lite", "Reduced detail " + (lite ? "✓" : ""), "bolt") +
              btn("language", lang === "ur" ? "English" : "اردو") +
              hint(
                "Use Ctrl + K to find a lab. Records stay here unless you choose to sync. Reduced detail uses fewer samples for 3D plots.",
              ) +
              btn("classicIndex", "Original lesson progress") +
              btn("go:account", "Language, account & backups"),
          );
          break;
        case "classicIndex":
          el("popup").close();
          showIndex();
          break;
        case "lite":
          lite = !lite;
          write("lite", lite);
          draw14();
          ui("prefs");
          break;
      }
    }
    const contact = ""; // Set a public feedback email here before publishing if desired.
    function init() {
      if (!el("work")) return;
      const shell = el("shell");
      shell.classList.toggle("day", theme === "light");
      shell.addEventListener("click", (e) => {
        const b = e.target.closest("[data-do]");
        if (b) {
          e.preventDefault();
          ui(b.dataset.do);
        } else if (e.target === el("popup")) el("popup").close();
        else if (!e.target.closest("#rail")) document.body.classList.remove("drawer");
      });
      const input = (e) => {
        const t = e.target,
          k = t.dataset.v;
        if (!k) return;
        if (t.type === "range") {
          stop();
          v[k] = +t.value;
          t.style.setProperty("--pct", (100 * (t.value - t.min)) / (t.max - t.min || 1) + "%");
          preserve = e.type === "input";
          draw14();
          preserve = false;
        } else if (e.type === "change") {
          stop();
          if (t.type === "number" && (!t.value.trim() || !Number.isFinite(t.valueAsNumber))) {
            toast("Enter a finite number.");
            t.value = v[k];
            return;
          }
          if (
            t.type === "number" &&
            !/^(lo|hi|at)[xyz]$/.test(k) &&
            (t.validity.rangeOverflow || t.validity.rangeUnderflow)
          ) {
            toast("Allowed range: " + t.min + " to " + t.max);
            t.value = v[k];
            return;
          }
          v[k] = ["number", "select-one"].includes(t.type) ? +t.value : t.value;
          draw14();
        }
      };
      shell.addEventListener("input", input);
      shell.addEventListener("change", input);
      shell.addEventListener("keydown", (e) => {
        if (e.key === "Enter" && e.target.tagName === "INPUT" && e.target.dataset.v) e.target.blur();
      });
      document.addEventListener("keydown", (e) => {
        if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
          e.preventDefault();
          search14();
        }
        if (e.key === "Escape") document.body.classList.remove("quiet", "drawer");
      });
      window.addEventListener("hashchange", route14);
      route14();
    }
    // Each trace captures its state at the time the algorithm visits a line.
    const walkNames = [
      "Singly linked list",
      "Doubly linked list",
      "Circular linked list",
      "Binary search tree",
      "AVL rotations",
      "Min heap",
      "Max heap",
      "Priority queue",
      "Prim’s algorithm",
      "Kruskal’s algorithm",
      "Bellman–Ford",
      "Recursive factorial",
      "Fibonacci DP",
      "0/1 knapsack",
      "Longest common subsequence",
      "N-Queens",
      "Maze search",
      "Sudoku",
      "Stack & heap memory",
      "Big-O growth",
      "Bubble sort",
    ];
    function walk(which) {
      const langId = which === 19 ? 0 : sel("code", "Code", ["C++", "Python", "JavaScript"]);
      let steps = [],
        code = [],
        picture;
      const emit = (line, msg, a, focus = -1, extra = {}) => {
        if (steps.length < 3000)
          steps.push({ line, msg, a: structuredClone(a), focus, ...structuredClone(extra) });
      };
      const node = (x, y, val, on) => {
        dot14(x, y, 23, on ? C : B);
        txt(x, y, val, "#091324", 15);
      };
      const values = () => listNum(inp("values", "Values", "30 20 10 25 50 40 60"), 1, 10);
      function row14(a, focus = -1, y = 235) {
        let d = min(95, 694 / a.length);
        a.forEach((n, i) => {
          let x = 400 + (i - (a.length - 1) / 2) * d;
          rect(x - d * 0.45, y - 25, d * 0.9, 50, focus === i ? C : "#203756", 7, B);
          txt(x, y, n, i === focus ? "#101928" : F, 16);
          txt(x, y + 43, i, B, 13);
        });
      }
      if (which <= 2) {
        const input = values(),
          a = [],
          removed = integer("remove", "Remove index", 1, 0, input.length - 1);
        code = [
          "node = allocate(value)",
          "tail.next = node",
          "node.prev = tail",
          "tail.next = head",
          "unlink(target)",
        ];
        input.forEach((x, i) => {
          a.push(x);
          emit(0, "Allocate a node for " + x, a, i);
          if (i) emit(1, "Link the old tail to the new node.", a, i);
          if (i && which === 1) emit(2, "Record the previous address.", a, i);
          if (which === 2) emit(3, "Close the loop back to the head.", a, i);
        });
        a.splice(removed, 1);
        emit(4, "Remove index " + removed + " and reconnect its neighbors.", a);
        picture = ({ a, focus, line }) => {
          if (!a.length) txt(400, 240, "head = null");
          let d = 690 / a.length;
          row14(a, focus);
          a.forEach((x, i) => {
            let px = 400 + d * (i - (a.length - 1) / 2);
            txt(px, 175, "@" + (100 + i * 8), A, 13);
            if (i && !(line === 0 && i === focus))
              txt(px - d / 2, 205, which === 1 && !(line === 1 && i === focus) ? "⇄" : "→", A, 24);
          });
          if (which === 2 && [3, 4].includes(line) && a.length) {
            let w = (d * (a.length - 1)) / 2;
            path14(
              [
                [400 + w, 292],
                [400 + w, 340],
                [400 - w, 340],
                [400 - w, 292],
              ],
              A,
              2,
            );
            txt(400 - w, 292, "↑", A, 21);
            txt(400, 365, "tail.next → head", A);
          }
        };
      } else if (which <= 7) {
        const input = values(),
          avl = which === 4,
          heap = which >= 5,
          sign = which === 5 ? 1 : -1;
        if (heap) {
          code = [
            "push(value)",
            "parent = floor((i-1)/2)",
            "swap(i, parent)",
            "remove_root()",
            "swap(i, child)",
          ];
          const a = [];
          for (let x of input) {
            let i = a.length;
            a.push(x);
            emit(0, "Append " + x, a, i);
            while (i) {
              let j = floor((i - 1) / 2);
              emit(1, "Compare with parent " + a[j], a, i);
              if (sign * (a[j] - a[i]) <= 0) break;
              [a[i], a[j]] = [a[j], a[i]];
              i = j;
              emit(2, "Bubble up " + a[j], a, i);
            }
          }
          let top = a[0];
          a[0] = a.at(-1);
          a.pop();
          emit(3, "Extract " + top + " and replace it with the last element.", a, 0);
          for (let i = 0; 2 * i + 1 < a.length;) {
            let j = 2 * i + 1;
            if (j + 1 < a.length && sign * (a[j + 1] - a[j]) < 0) j++;
            if (sign * (a[i] - a[j]) <= 0) break;
            [a[i], a[j]] = [a[j], a[i]];
            i = j;
            emit(4, "Restore the heap property.", a, i);
          }
        } else {
          code = [
            "root = insert(root, key)",
            "pivot = rotate_left(node)",
            "pivot = rotate_right(node)",
            "root = erase(root, target)",
          ];
          const target = num("target", "Delete key", input[0], -1e7, 1e7, 1);
          const height = (t) => (!t ? 0 : 1 + max(height(t.l), height(t.r))),
            bf = (t) => height(t.l) - height(t.r);
          let root = null;
          const snapshot = (id, msg, k) => {
            let arr = [];
            function visit(t, i) {
              if (t) {
                arr[i] = t.x;
                visit(t.l, i * 2 + 1);
                visit(t.r, i * 2 + 2);
              }
            }
            visit(root, 0);
            emit(id, msg, arr, arr.indexOf(k));
          };
          function rot(t, left) {
            let u = left ? "r" : "l",
              w = left ? "l" : "r",
              p = t[u],
              prev = t.x;
            let small = { x: t.x, [w]: t[w], [u]: p[w] };
            Object.assign(t, { x: p.x, [w]: small, [u]: p[u] });
            snapshot(left ? 1 : 2, "Rotate " + (left ? "left" : "right") + " at " + prev, t.x);
          }
          function balance(t) {
            if (!avl || !t) return;
            if (bf(t) > 1) {
              if (bf(t.l) < 0) rot(t.l, true);
              rot(t, false);
            } else if (bf(t) < -1) {
              if (bf(t.r) > 0) rot(t.r, false);
              rot(t, true);
            }
          }
          for (let x of input) {
            let obj = root,
              path = [];
            if (!root) root = { x };
            else
              while (obj) {
                if (x === obj.x) break;
                let d = x < obj.x ? "l" : "r";
                path.push(obj);
                if (!obj[d]) {
                  obj[d] = { x };
                  break;
                }
                obj = obj[d];
              }
            snapshot(0, "Insert " + x + " once, following smaller keys left.", x);
            path.reverse().forEach(balance);
          }
          function remove(t, x) {
            if (!t) return null;
            if (x === t.x) {
              if (!t.l || !t.r) return t.l || t.r;
              let j = t.r;
              while (j.l) j = j.l;
              t.x = j.x;
              t.r = remove(t.r, j.x);
            } else {
              let d = x < t.x ? "l" : "r";
              t[d] = remove(t[d], x);
            }
            balance(t);
            return t;
          }
          root = remove(root, target);
          snapshot(3, "Finish deleting " + target + " if present.", target);
        }
        picture = ({ a, focus }) => {
          if (!a.length) txt(400, 240, "Empty tree");
          let pos = {},
            rank = 0,
            n = a.filter(Number.isFinite).length;
          function visit(i, d) {
            if (a[i] == null) return;
            visit(2 * i + 1, d + 1);
            pos[i] = [
              60 + ((rank++ + 0.5) * 680) / n,
              68 + d * min(92, 350 / max(1, floor(Math.log2(a.length)))),
            ];
            visit(2 * i + 2, d + 1);
          }
          visit(0, 0);
          a.forEach((x, i) => {
            if (i) line14(...pos[floor((i - 1) / 2)], ...pos[i], B, 2);
          });
          a.forEach((x, i) => node(...pos[i], x, i === focus));
        };
      } else if (which <= 10) {
        let w = integer("weight", "Edge B–C", 2, which === 10 ? -4 : 1, 12),
          edges = [
            [0, 1, 4],
            [0, 2, 3],
            [1, 2, w],
            [1, 3, 5],
            [2, 3, 4],
            [2, 4, 7],
            [3, 4, 1],
          ],
          pos = [
            [105, 240],
            [310, 95],
            [310, 380],
            [520, 205],
            [690, 305],
          ];
        if (which === 10) {
          code = [
            "dist = initialize(source)",
            "candidate = dist[u] + cost",
            "dist[v] = candidate",
            "stop_if_unchanged()",
          ];
          let a = [0, Infinity, Infinity, Infinity, Infinity];
          emit(0, "Directed edges go from smaller letters to larger ones.", a);
          for (let j = 0; j < 4; j++) {
            let changed = false;
            edges.forEach(([u, t, c], i) => {
              let n = a[u] + c;
              emit(1, "Pass " + (j + 1) + ". Test " + n + " against " + (isFinite(a[t]) ? a[t] : "∞"), a, i);
              if (n < a[t]) {
                changed = true;
                a[t] = n;
                emit(2, "Shorter path to " + "ABCDE"[t], a, i);
              }
            });
            if (!changed) {
              emit(3, "All distances have stabilized.", a);
              break;
            }
          }
        } else {
          code = [
            "edges = sort_by_weight(edges)",
            "edge = next_candidate()",
            "accept(edge)",
            "skip_cycle(edge)",
          ];
          let order = seq(edges.length, (i) => i).sort((i, j) => edges[i][2] - edges[j][2]),
            seen = [0],
            ids = [0, 1, 2, 3, 4],
            a = [];
          emit(0, "Start with edges ordered by cost.", a);
          while (a.length < 4) {
            let i =
              which === 8
                ? order.find((i) => seen.includes(edges[i][0]) !== seen.includes(edges[i][1]))
                : order.shift();
            let [u, t, c] = edges[i];
            emit(1, "Consider edge with weight " + c, a, i);
            if (ids[u] !== ids[t]) {
              a.push(i);
              seen.push(u, t);
              ids = ids.map((x) => (x === ids[t] ? ids[u] : x));
              emit(2, "Accept. Total cost = " + sum(a.map((k) => edges[k][2])), a, i);
            } else emit(3, "Skip this cycle.", a, i);
          }
        }
        picture = ({ a, focus }) => {
          edges.forEach(([u, t, c], i) => {
            let [x, y] = pos[u],
              [l, h] = pos[t],
              col = i === focus ? C : which < 10 && a.includes(i) ? A : G;
            line14(x, y, l, h, col, 4);
            dot14((x + l) / 2, (y + h) / 2, 17, "#112744");
            txt((x + l) / 2, (y + h) / 2, c, F);
            if (which === 10) {
              let angle = Math.atan2(h - y, l - x);
              path14(
                [-0.45, 0, 0.45].map((j) => [
                  l - (j ? 43 : 26) * cos(angle + j * 0.5),
                  h - (j ? 43 : 26) * sin(angle + j * 0.5),
                ]),
                A,
                2,
              );
            }
          });
          pos.forEach(([x, y], i) => {
            node(x, y, "ABCDE"[i]);
            if (which === 10) txt(x, y + 42, isFinite(a[i]) ? a[i] : "∞", A);
          });
        };
      } else if (which === 11 || which === 12) {
        let n = integer("n", "n", 6, 1, 10);
        if (which === 11) {
          code = ["push(n)", "return 1", "value = n * child", "pop()"];
          let a = [],
            val = 1;
          for (let i = n; i >= 1; i--) {
            a.push(i);
            emit(0, "Call factorial(" + i + ")", a, i);
          }
          emit(1, "Base case returns 1", a);
          while (a.length) {
            let k = a.at(-1);
            val *= k;
            if (k > 1) emit(2, k + " × " + val / k + " = " + val, a, k);
            a.pop();
            emit(3, "Return " + val, a);
          }
          picture = ({ a, msg }) => {
            a.forEach((x, i) => {
              rect(240, 400 - i * 36, 320, 32, i === a.length - 1 ? A : B);
              txt(400, 416 - i * 36, "factorial(" + x + ")", "#102036");
            });
            if (!a.length) txt(400, 240, msg, A, 30);
          };
        } else {
          let a = [0, 1];
          code = ["dp = initialize(0,1)", "dp[i] = dp[i-1] + dp[i-2]"];
          emit(0, "Seed the first two terms.", a);
          for (let i = 2; i <= n; i++) {
            a[i] = a[i - 1] + a[i - 2];
            emit(1, "F(" + i + ") = " + a[i], a, i);
          }
        }
      } else if (which === 13 || which === 14) {
        let sack = which === 13,
          x = sack ? [2, 3, 4, 5] : inp("x", "First word", "STONE").slice(0, 9),
          y = sack
            ? seq(integer("cap", "Capacity", 7, 1, 10), (i) => i + 1)
            : inp("y", "Second word", "LONGEST").slice(0, 9),
          vals = [3, 4, 5, 8];
        code = sack
          ? ["best = dp[i-1][j]", "best = max(skip, take)", "dp[i][j] = best"]
          : ["length = diagonal + 1", "length = max(top, left)", "dp[i][j] = length"];
        let a = seq(x.length + 1, () => Array(y.length + 1).fill(0));
        emit(0, sack ? "Weights 2, 3, 4, 5. Values 3, 4, 5, 8." : "Initialize an empty prefix.", a);
        for (let i = 1; i <= x.length; i++)
          for (let j = 1; j <= y.length; j++) {
            let k = x[i - 1],
              take = sack ? j >= k : k !== y[j - 1];
            a[i][j] = sack
              ? max(a[i - 1][j], take ? vals[i - 1] + a[i - 1][j - k] : 0)
              : take
                ? max(a[i - 1][j], a[i][j - 1])
                : a[i - 1][j - 1] + 1;
            emit(+take, "Row " + i + ", column " + j + " → " + a[i][j], a, i, { col: j });
          }
        picture = ({ a, focus, col }) => {
          let d = min(56, 365 / a.length);
          a.forEach((r, i) =>
            r.forEach((n, j) => {
              let l = 140 + j * d,
                h = 86 + i * d;
              rect(l, h, d - 2, d - 2, i === focus && j === col ? "#a46217" : "#1a344e");
              txt(l + d / 2, h + d / 2, n);
              if (!i) txt(l + d / 2, h - 16, y[j - 1] ?? 0, A);
              if (!j) txt(l - 24, h + d / 2, x[i - 1] ?? 0, A);
            }),
          );
        };
      } else if (which <= 17) {
        let queens = which === 15,
          maze = which === 16,
          n = queens ? integer("board", "Board size", 5, 4, 8) : maze ? 6 : 4;
        let a = queens
          ? Array(n * n).fill(0)
          : maze
            ? [
                0, 0, 0, -1, 0, 0, -1, -1, 0, -1, 0, -1, 0, 0, 0, 0, 0, -1, 0, -1, -1, -1, 0, 0, 0, 0, 0, -1,
                -1, 0, -1, -1, 0, 0, 0, 0,
              ]
            : [1, 0, 0, 4, 0, 4, 1, 0, 0, 1, 0, 3, 4, 0, 2, 0];
        code = ["place(candidate)", "undo(candidate)", "return true"];
        emit(0, "Find a valid placement. Dark walls block the maze.", a);
        function solve(i) {
          if (steps.length >= 2990) return false;
          if (maze) {
            if (i < 0 || i >= n * n || a[i] !== 0) return false;
            a[i] = 1;
            emit(0, "Visit square " + i, a, i);
            if (
              i === 35 ||
              solve(i - 6) ||
              (i % 6 !== 0 && solve(i - 1)) ||
              (i % 6 !== 5 && solve(i + 1)) ||
              solve(i + 6)
            )
              return true;
            a[i] = 0;
            emit(1, "Backtrack.", a, i);
            return false;
          }
          if (i === (queens ? n : n * n)) return true;
          if (!queens && a[i]) return solve(i + 1);
          for (let j = 0; j < n; j++) {
            let ix = queens ? i * n + j : i,
              r = floor(ix / n),
              c = ix % n,
              val = queens ? 1 : j + 1;
            if (
              a.some((x, k) => {
                let y = floor(k / n),
                  z = k % n;
                return (
                  x === val &&
                  (y === r ||
                    z === c ||
                    (queens
                      ? abs(y - r) === abs(z - c)
                      : floor(y / 2) === floor(r / 2) && floor(z / 2) === floor(c / 2)))
                );
              })
            )
              continue;
            a[ix] = val;
            emit(0, "Place " + (queens ? "a queen" : val) + " in row " + (r + 1), a, ix);
            if (solve(i + 1)) return true;
            a[ix] = 0;
            emit(1, "Undo placement.", a, ix);
          }
          return false;
        }
        if (solve(0)) emit(2, "Solved.", a);
        picture = ({ a, focus }) => {
          let d = 364 / n;
          a.forEach((x, i) => {
            let r = floor(i / n),
              c = i % n,
              l = 218 + c * d,
              h = 60 + r * d;
            rect(
              l,
              h,
              d - 3,
              d - 3,
              x < 0
                ? "#060b11"
                : i === focus
                  ? "#966022"
                  : maze && x
                    ? "#15746d"
                    : (r + c) % 2
                      ? "#192b45"
                      : "#243c5b",
              4,
            );
            if (x > 0) txt(l + d / 2, h + d / 2, queens ? "♛" : maze ? "•" : x, F, 25);
          });
        };
      } else if (which === 18) {
        let val = integer("value", "Initial value", 42, 0, 90);
        code = ["p = allocate(value)", "q = p", "write(q, value + 1)", "release(p)", "p = q = null"];
        for (let i = 0; i < 5; i++)
          emit(
            i,
            [
              "Allocate one integer.",
              "Two pointers share the address.",
              "Write through the alias.",
              "Both pointers are dangling.",
              "Clear both references.",
            ][i],
            [
              i === 4 ? "null" : "0x200",
              i === 0 || i === 4 ? "null" : "0x200",
              i >= 3 ? "freed" : val + (i >= 2 ? 1 : 0),
            ],
          );
        picture = ({ a, line }) => {
          txt(210, 105, "Stack • local references", B);
          txt(590, 105, "Heap • 0x200", A);
          a.slice(0, 2).forEach((p, i) => {
            rect(100, 170 + 100 * i, 220, 64, "#193656");
            txt(210, 201 + 100 * i, "pq"[i] + " = " + p);
            if (p !== "null") line14(320, 201 + 100 * i, 485, 245, line >= 3 ? D : A, 3);
          });
          rect(485, 215, 210, 65, "#16444a");
          txt(590, 248, a[2], F, 20);
        };
      } else if (which === 19) {
        let n = integer("n", "Input size", 16, 2, 64);
        let rows = seq(n + 1, (i) => [1, Math.log2(i + 1), i, i * Math.log2(i + 1), i * i, 2 ** i]);
        series(
          seq(6, (j) => rows.map((a) => Math.log10(a[j] + 1))),
          "n",
          "log₁₀(work + 1)",
          [A, B, C, D, "#c896ff", "#eee"],
        );
        body14 = card(
          "Growth at n = " + n,
          matrix14(["1", "log₂(n+1)", "n", "n log₂(n+1)", "n²", "2ⁿ"].map((k, j) => [k, rows[n][j]])),
        );
        return;
      } else {
        let a = values();
        code = ["for each pass", "compare neighbors", "swap neighbors", "finished"];
        for (let i = 0; i < a.length; i++) {
          emit(0, "Pass " + (i + 1), a);
          for (let j = 0; j < a.length - 1 - i; j++) {
            emit(1, "Compare " + a[j] + " and " + a[j + 1], a, j);
            if (a[j] > a[j + 1]) {
              [a[j], a[j + 1]] = [a[j + 1], a[j]];
              emit(2, "Exchange neighbors.", a, j);
            }
          }
        }
        emit(3, "Sorted.", a);
      }
      const idx = progress14(steps.length - 1, min(steps.length - 1, which < 8 ? 4 : 1), "frame", "Step"),
        f = steps[idx];
      onStep = () => {
        v.frame = (idx + 1) % steps.length;
        if (v.frame === steps.length - 1) stop();
      };
      act("prev14", "Previous", () => {
        stop();
        v.frame = max(0, idx - 1);
      });
      act("rewind", "Restart", () => {
        stop();
        v.frame = 0;
      });
      if (picture) picture(f);
      else row14(f.a, f.focus);
      let lines = code.map((t) => {
        const fragments = {
          "node = allocate(value)": [
            "Node* node = new Node(value);",
            "node = Node(value)",
            "const node = new Node(value);",
          ],
          "push(value)": ["heap.push_back(value);", "heap.append(value)", "heap.push(value);"],
          "parent = floor((i-1)/2)": [
            "int parent = (i - 1) / 2;",
            "parent = (i - 1) // 2",
            "let parent = Math.floor((i - 1)/2);",
          ],
          "edges = sort_by_weight(edges)": [
            "std::sort(edges.begin(), edges.end(), byCost);",
            "edges.sort(key=lambda e: e.cost)",
            "edges.sort((a, b) => a.cost - b.cost);",
          ],
          "dist = initialize(source)": ["dist[source] = 0;", "dist[source] = 0", "dist[source] = 0;"],
          "candidate = dist[u] + cost": [
            "int candidate = dist[u] + cost;",
            "candidate = dist[u] + cost",
            "let candidate = dist[u] + cost;",
          ],
          "push(n)": ["frames.push(n);", "frames.append(n)", "frames.push(n);"],
          "pop()": ["frames.pop();", "frames.pop()", "frames.pop();"],
          "dp = initialize(0,1)": [
            "std::vector<int> dp(n + 1, 0); dp[1] = 1;",
            "dp = [0, 1] + [0] * (n - 1)",
            "let dp = Array(n + 1).fill(0); dp[1] = 1;",
          ],
          "best = max(skip, take)": [
            "best = std::max(skip, take);",
            "best = max(skip, take)",
            "best = Math.max(skip, take);",
          ],
          "length = max(top, left)": [
            "length = std::max(top, left);",
            "length = max(top, left)",
            "length = Math.max(top, left);",
          ],
          "p = allocate(value)": ["int* p = new int(value);", "p = [value]", "let p = {value};"],
          "q = p": ["int* q = p;", "q = p", "let q = p;"],
          "write(q, value + 1)": ["*q = value + 1;", "q[0] = value + 1", "q.value = value + 1;"],
          "release(p)": [
            "delete p;",
            "# conceptual release, managed memory",
            "// conceptual release, managed memory",
          ],
          "p = q = null": ["p = q = nullptr;", "p = q = None", "p = q = null;"],
        };
        if (t.startsWith("swap(")) {
          let j = t.includes("parent") ? "parent" : "child";
          return [
            "std::swap(heap[i], heap[" + j + "]);",
            "heap[i], heap[" + j + "] = heap[" + j + "], heap[i]",
            "[heap[i], heap[" + j + "]] = [heap[" + j + "], heap[i]];",
          ][langId];
        }
        return (
          fragments[t]?.[langId] ??
          (langId === 0 ? t.replaceAll(".", "->") : langId === 1 ? t.replace("true", "True") : t) +
            (langId === 1 ? "" : ";")
        );
      });
      if (which === 20)
        lines = [
          [
            "for(int i=0;i<n;i++) for(int j=0;j<n-i-1;j++) {",
            "  if(a[j] > a[j+1])",
            "    std::swap(a[j],a[j+1]);",
            "}",
          ],
          [
            "for i in range(n):\n    for j in range(n-i-1):",
            "        if a[j] > a[j+1]:",
            "            a[j], a[j+1] = a[j+1], a[j]",
            "# done",
          ],
          [
            "for(let i=0;i<n;i++) for(let j=0;j<n-i-1;j++) {",
            "  if(a[j] > a[j+1])",
            "    [a[j],a[j+1]] = [a[j+1],a[j]];",
            "}",
          ],
        ][langId];
      body14 = card(
        "Step " + idx + " / " + (steps.length - 1),
        esc(f.msg) +
          '<pre class="trace14">' +
          lines
            .map((l, i) => '<span class="' + (i === f.line ? "lit" : "") + '">' + esc(l) + "</span>")
            .join("") +
          "</pre>" +
          hint(
            which === 20
              ? "Bubble sort loop • n is the array length."
              : "Illustrative code fragments use helper functions. The built-in model drives the trace.",
          ),
      );
      caption = esc(f.msg);
      controls +=
        hint(f.msg) +
        hint(
          "State • " +
            esc(
              f.a
                .flat()
                .slice(0, 14)
                .map((t) => (t === Infinity ? "∞" : String(t)))
                .join(" · "),
            ),
        );
    }
    walkNames.forEach((n, i) =>
      reg(
        "walk-" + i,
        n,
        DS,
        () => walk(i),
        "Advance one operation at a time. Predict what will change before pressing Step. Compare the highlighted operation with the state of the data.",
        "ہر مرحلے سے پہلے اگلی تبدیلی کا اندازہ لگائیں۔ نمایاں سطر کو خاکے کے ساتھ دیکھیں۔",
      ),
    );
    const physicsNames = [
      "Projectile motion",
      "Elastic collisions",
      "Pendulum",
      "Planetary orbits",
      "Friction",
      "Center of mass",
      "Capacitors",
      "Circuit builder",
      "Magnetic field lines",
      "Electromagnetic induction",
      "Kirchhoff’s laws",
      "Photoelectric effect",
      "Double slit",
      "Wave–particle duality",
      "Special relativity",
      "Atomic energy levels",
      "Radioactive decay",
    ];
    const physical = [
      "Level ground, uniform gravity, no air drag. Compare launch angles of 30° and 60°.",
      "One-dimensional elastic impact with the second mass initially at rest. Momentum and kinetic energy are conserved.",
      "Small-angle approximation. The period depends on length and gravity.",
      "Circular orbit around a fixed star. Radius is measured in Earth–Sun distances and stellar mass in solar masses.",
      "A moving object slows under kinetic friction on a level surface. No external drive.",
      "The center of mass is the weighted mean of the two positions.",
      "An ideal series RC circuit charging from zero. After one time constant the voltage reaches about 63% of its final value.",
      "Add resistors to a series or parallel network. The battery and connections are ideal.",
      "Ideal centered dipole. Lines illustrate direction and geometry outside the source.",
      "A coil rotates in a uniform field. The induced voltage is the negative time derivative of the linked flux.",
      "One series resistor feeds two parallel branches. The incoming current splits at the junction.",
      "An electron can escape if photon energy exceeds the work function. The idealized threshold is shown.",
      "Two narrow, coherent slits. The small-angle approximation neglects the single-slit envelope.",
      "Individual detections accumulate into an interference pattern. This is a statistical model.",
      "Compare a moving clock and rod with their rest values. The rod is parallel to motion.",
      "Hydrogen energy levels in the Bohr model. A downward transition emits one photon.",
      "Expected population under exponential decay. An individual atom has an unpredictable decay time.",
    ];
    function physics14(i) {
      const n = num,
        f = fix,
        time = progress14(100, 36) / 100;
      const mass = () => n("m", "Mass (kg)", 3, 0.2, 10),
        gravity = () => n("g", "Gravity (m/s²)", 9.8, 0.1, 30);
      const m = (a, b, u = "") => measure([a, f(b, 4) + " " + u]);
      if (!i) {
        let speed = n("speed", "Speed (m/s)", 20, 1, 70),
          t = (n("angle", "Launch angle °", 40, 1, 89, 1) * PI) / 180,
          g = gravity(),
          T = (2 * speed * sin(t)) / g,
          d = T * speed * cos(t),
          h = (speed * sin(t)) ** 2 / (2 * g),
          P = axes(0, d * 1.05, 0, max(h * 1.15, d * 0.25), "m", "Height (m)"),
          pt = (u) => P(d * u, 4 * h * u * (1 - u));
        path14(
          seq(101, (j) => pt(j / 100)),
          G,
        );
        path14(
          seq(1 + round(time * 100), (j) => pt(j / 100)),
          A,
        );
        dot14(...pt(time), 8, C);
        m("Range", d, "m");
        m("Flight", T, "s");
        m("Peak", h, "m");
      } else if (i === 1) {
        let a = mass(),
          b = n("b", "Target mass (kg)", 2, 0.2, 10),
          u = n("u", "Incident speed (m/s)", 6, 0.5, 15),
          w = (u * (a - b)) / (a + b),
          z = (u * 2 * a) / (a + b),
          t = (time - 0.5) * 2;
        line14(50, 295, 751, 295);
        let x = 355 + 158 * t * (t < 0 ? 1 : w / u),
          y = 411 + (158 * max(t, 0) * z) / u;
        dot14(x, 266, 28, A);
        dot14(y, 266, 28, B);
        txt(x, 266, "A", "#122337");
        txt(y, 266, "B", "#122337");
        m("A after", w, "m/s");
        m("B after", z, "m/s");
        m("Momentum", a * u, "kg m/s");
      } else if (i === 2) {
        let l = n("l", "Length (m)", 2, 0.1, 4),
          g = gravity(),
          theta = ((n("a", "Amplitude °", 12, 1, 18) * PI) / 180) * cos(tau * time),
          T = tau * sqrt(l / g),
          x = 400 + 82 * l * sin(theta),
          y = 70 + 82 * l * cos(theta);
        line14(400, 70, 400, 420, G, 1, "6 5");
        line14(400, 70, x, y, F, 3);
        dot14(x, y, 21, A);
        dot14(400, 70, 6, C);
        m("Period", T, "s");
        m("Time", time * T, "s");
        m("Angle", (theta * 180) / PI, "°");
      } else if (i === 3) {
        let a = n("a", "Radius (AU)", 1, 0.1, 5),
          b = n("b", "Mass (solar)", 1, 0.1, 5),
          r = 55 + a * 28;
        dot14(400, 245, r, "none", G);
        dot14(400, 245, 15 + 5 * b, C);
        dot14(400 + r * cos(tau * time), 245 + r * sin(tau * time), 10, B);
        m("Period", sqrt(a ** 3 / b), "years");
        m("Orbital speed", 29.78 * sqrt(b / a), "km/s");
      } else if (i === 4) {
        let a = mass(),
          g = gravity(),
          mu = n("mu", "Kinetic friction μ", 0.35, 0.01, 1, 0.01),
          u = n("u", "Initial speed (m/s)", 10, 1, 30),
          d = u ** 2 / (2 * mu * g),
          x = 110 + 560 * (2 * time - time * time);
        line14(45, 290, 755, 290, F, 2);
        rect(x - 42, 211, 84, 78, A);
        txt(x, 250, a + " kg", "#102437");
        txt(x, 180, "← friction", C);
        m("Friction before stop", a * mu * g, "N");
        m("Stop distance", d, "m");
        m("Speed", u * (1 - time), "m/s");
      } else if (i === 5) {
        let a = mass(),
          b = n("b", "Second mass (kg)", 5, 0.2, 10),
          d = n("d", "Separation (m)", 4, 1, 10),
          x = (b * d) / (a + b);
        line14(95, 246, 95 + 59 * d, 246, F, 4);
        dot14(95, 246, 13 * sqrt(a), B);
        dot14(95 + 59 * d, 246, 13 * sqrt(b), A);
        dot14(95 + 59 * x, 246, 9, C);
        txt(95 + 59 * x, 316, "Center", C);
        m("From first", x, "m");
        m("Total mass", a + b, "kg");
      } else if (i === 6) {
        let r = n("r", "Resistance (kΩ)", 2, 0.1, 10),
          c = n("c", "Capacitance (µF)", 100, 1, 500),
          U = n("v", "Supply (V)", 9, 1, 20),
          t = r * c,
          P = axes(0, 5 * t, 0, U, "ms", "Voltage (V)"),
          val = (x) => U * (1 - exp(-x / t));
        curve(P, val, 0, t * 5);
        dot14(...P(5 * t * time, val(5 * t * time)), 7, C);
        m("RC", t, "ms");
        m("Voltage", val(5 * t * time), "V");
        m("Charge", c * val(5 * t * time), "µC");
      } else if (i === 7 || i === 10) {
        let u = n("v", "Supply (V)", 12, 1, 24),
          par = i === 10 || sel("mode", "Wiring", ["Series", "Parallel"]),
          count = i === 10 ? 3 : integer("count", "Resistors", 3, 1, 5),
          r = seq(count, (j) => n("r" + j, "R" + (j + 1) + " (Ω)", 10 * (j + 1), 1, 100, 1));
        let parts = i === 10 ? r.slice(1) : r,
          req = par ? 1 / sum(parts.map((x) => 1 / x)) : sum(r),
          total = req + (i === 10 ? r[0] : 0),
          I = u / total;
        const resistor = (x, y, z) => {
          rect(x - 34, y - 17, 68, 34, "#164945", 4, A);
          txt(x, y, z + " Ω");
        };
        path14(
          [
            [180, 105],
            [75, 105],
            [75, 412],
            [708, 412],
            [708, 105],
            [610, 105],
          ],
          B,
          3,
        );
        dot14(75, 253, 29, "#1f385b", C);
        txt(75, 253, u + "V", C);
        if (par) {
          line14(180, 105, 300, 105, B, 3);
          if (i === 10) resistor(235, 105, r[0]);
          parts.forEach((x, j) => {
            let y = 105 + j * 58;
            path14(
              [
                [300, 105],
                [300, y],
                [610, y],
                [610, 105],
              ],
              B,
              3,
            );
            resistor(412, y, x);
            txt(535, y - 16, f((I * req) / x, 3) + " A", A, 14);
          });
        } else {
          line14(180, 105, 610, 105, B, 3);
          r.forEach((z, j) => resistor(183 + (j * 427) / max(1, count - 1), 105, z));
        }
        dot14(706 - 610 * time, 412, 6, C);
        m("Equivalent R", total, "Ω");
        m("Current", I, "A");
        m("Power", u * I, "W");
      } else if (i === 8) {
        let b = n("strength", "Dipole moment (A m²)", 2, 0.1, 8),
          r = n("r", "Axial distance (m)", 1, 0.1, 4);
        for (let j = 1; j <= 8; j++) {
          let p = (t) => [400 + 44 * j * sin(t) ** 3, 248 + 44 * j * sin(t) ** 2 * cos(t)];
          path14(
            seq(151, (k) => p((tau * k) / 150)),
            B,
            2,
          );
          dot14(...p(time * tau), 4, A);
        }
        rect(374, 190, 52, 58, D);
        rect(374, 248, 52, 58, B);
        txt(400, 220, "N");
        txt(400, 275, "S");
        m("Axial field", (0.2 * b) / r ** 3, "µT");
      } else if (i === 9) {
        let k = integer("n", "Turns", 20, 1, 100),
          b = n("b", "Field (T)", 0.3, 0.01, 2, 0.01),
          a = n("a", "Area (m²)", 0.1, 0.01, 1, 0.01),
          w = tau * n("hz", "Frequency (Hz)", 2, 0.1, 10),
          amp = k * b * a * w,
          P = axes(0, tau / w, -amp, amp, "s", "EMF (V)");
        curve(P, (x) => amp * sin(w * x), 0, tau / w);
        dot14(...P((time * tau) / w, amp * sin(tau * time)), 7, C);
        m("EMF", amp * sin(tau * time), "V");
        m("Flux per turn", b * a * cos(tau * time), "Wb");
      } else if (i === 11) {
        let energy = 1239.842 / n("wave", "Wavelength (nm)", 390, 150, 800, 1),
          phi = n("phi", "Work function (eV)", 2.3, 1, 6);
        rect(315, 80, 55, 333, B);
        for (let j = 0; j < 5; j++) {
          dot14(55 + 250 * time, 112 + j * 65, 7, C);
          if (energy > phi) dot14(381 + time * 300, 112 + j * 65 - 40 * time, 7, A);
        }
        m("Photon energy", energy, "eV");
        m("Max kinetic energy", max(0, energy - phi), "eV");
        m("Threshold", 1239.842 / phi, "nm");
      } else if (i === 12 || i === 13) {
        let w = n("w", "Wavelength (nm)", 500, 300, 800, 1),
          d = n("d", "Slit distance (mm)", 0.25, 0.05, 1, 0.01),
          L = n("l", "Screen distance (m)", 2, 0.5, 5),
          spacing = (w * L) / d / 1000;
        for (let j = 0; j < 640; j++) {
          let p = cos((PI * (j - 320)) / 62) ** 2;
          rect(80 + j, 85, 1.1, 260, "rgba(90,225,220," + p * (i === 12 ? 1 : 0.14) + ")", 0);
        }
        if (i === 13) {
          let random = rng14(768);
          for (let j = 0; j < 4000 * time; j++) {
            let x = random() * 640,
              y = random() * 250;
            if (random() < cos((PI * (x - 320)) / 62) ** 2) dot14(80 + x, 90 + y, 1.7, A);
          }
        }
        txt(400, 390, "Screen span " + fix((640 / 62) * spacing) + " mm");
        m("Bright fringe spacing", spacing, "mm");
      } else if (i === 14) {
        let b = n("b", "Speed / c", 0.8, 0, 0.99, 0.01),
          g = 1 / sqrt(1 - b * b);
        [1, 1 / g].forEach((j, i) => {
          rect(100, 130 + i * 160, 600 * j, 34, i ? A : B);
          txt(
            100,
            105 + i * 160,
            (i ? "Moving" : "At rest") + " • " + fix(j * 10 * time) + " s",
            F,
            16,
            "start",
          );
        });
        m("Lorentz factor", g);
        m("Observed length", 100 / g, "m");
      } else if (i === 15) {
        let a = integer("a", "Upper level", 4, 2, 7),
          b = integer("b", "Lower level", 2, 1, a - 1),
          d = 13.6 * (1 / b ** 2 - 1 / a ** 2);
        for (let j = 1; j <= 7; j++) {
          let y = 460 - j * 55;
          line14(130, y, 670, y, j === a || j === b ? A : G, 2);
          txt(125, y, "n = " + j, F, 15, "end");
          txt(675, y, f(-13.6 / j ** 2, 2) + " eV", B, 14, "start");
        }
        dot14(400, 460 - 55 * (a + (b - a) * time), 9, C);
        m("Photon energy", d, "eV");
        m("Wavelength", 1239.842 / d, "nm");
        caption = "Level spacing is schematic";
      } else {
        let N = integer("N", "Initial atoms", 1000, 10, 10000),
          h = n("h", "Half-life (days)", 4, 0.5, 12),
          P = axes(0, 40, 0, N, "days", "Expected atoms"),
          f = (x) => N * 2 ** (-x / h);
        curve(P, f, 0, 40);
        dot14(...P(time * 40, f(time * 40)), 7, C);
        m("Days", time * 40);
        m("Expected number", f(time * 40));
      }
      controls += hint(physical[i]);
      if ([5, 8, 12].includes(i) && i !== 8) {
        onStep = null;
        controls = controls.replace(/^.*?<\/div>/, "");
      }
    }
    physicsNames.forEach((x, i) =>
      reg(
        "physics-" + i,
        x,
        PH,
        () => physics14(i),
        physical[i],
        "ایک وقت میں صرف ایک قدر بدلیں اور نتیجے کا موازنہ کریں۔ یہ ایک مثالی طبیعی ماڈل ہے۔",
      ),
    );
    function rng14(seed) {
      return () => {
        seed = (1664525 * seed + 1013904223) >>> 0;
        return seed / 4294967296;
      };
    }
    function csv14(text) {
      let rows = text
        .trim()
        .split(/\r?\n/)
        .filter((t) => t.trim())
        .map((row) => row.split(/[,;\t]/).map((t) => t.trim().replace(/^"(.*)"$/, "$1")));
      if (!rows.length || rows.length > 1001 || rows[0].length > 12)
        throw Error("Use up to 1,000 rows and 12 numeric columns.");
      const head = rows[0].some((t) => !isFinite(+t))
        ? rows.shift()
        : seq(rows[0].length, (i) => "Column " + (i + 1));
      if (
        rows.length < 2 ||
        rows.length > 1000 ||
        rows.some((r) => r.length !== head.length || r.some((t) => !t || !isFinite(+t) || abs(+t) > 1e7))
      )
        throw Error(
          "Enter 2–1,000 complete numeric rows of equal width. Use optional headers and decimal points.",
        );
      return { head, cols: head.map((_, i) => rows.map((r) => +r[i])) };
    }
    async function loadCSV(e) {
      let file = e.target.files[0];
      if (!file) return;
      if (file.size > 12000) return toast("Use a CSV up to 12 KB.");
      const dest=v;
      try {
        const text = await file.text();
        if (dest!==v || key!=="data") return;
        csv14(text);
        v.csv = text;
        draw14();
      } catch (e) {
        toast(e.message);
      }
    }
    const corr = (a, b) => {
      let x = statsData(a),
        y = statsData(b);
      return lim(avg(a.map((t, i) => (t - x.mean) * (b[i] - y.mean))) / (x.sd * y.sd), -1, 1);
    };
    function data14() {
      controls += '<input type="file" id="csv14" accept=".csv,.tsv,.txt" aria-label="Import CSV">';
      const { head, cols } = csv14(
        inp("csv", "Numeric CSV", "Hours,Score,Sleep\n1,45,6\n2,55,7\n4,71,6\n5,88,8\n6,91,7\n3,65,8", 6),
      );
      const kind = sel("chart", "Chart", [
          "Automatic",
          "Scatter plot",
          "Correlation heatmap",
          "Histogram",
          "Confidence interval & test",
        ]),
        a = cols[sel("col", "First column", head)],
        b = cols[sel("col2", "Second column", head, min(1, head.length - 1))],
        s = statsData(a, true);
      measure(
        ["Rows", a.length],
        ["Mean", fix(s.mean)],
        ["Sample SD", fix(s.sd)],
        ["Pearson r", fix(corr(a, b))],
      );
      if (kind === 2) {
        let d = min(85, 350 / head.length);
        cols.forEach((x, i) => {
          txt(392 - (cols.length / 2) * d, 85 + d * (i + 0.5), head[i].slice(0, 13), F, 13, "end");
          txt(400 + d * (i + 0.5 - cols.length / 2), 66, i + 1, B, 15);
          cols.forEach((y, j) => {
            let t = corr(x, y),
              l = 400 + (j - cols.length / 2) * d,
              u = 85 + i * d;
            rect(
              l,
              u,
              d - 2,
              d - 2,
              !isFinite(t)
                ? G
                : "rgba(" + (t > 0 ? "20,155,140," : "192,75,90,") + (0.17 + 0.8 * abs(t)) + ")",
              3,
            );
            txt(l + d / 2, u + d / 2, fix(t, 2), F, min(15, d / 3.1));
          });
        });
        body14 = card(
          "Correlation matrix",
          matrix14(head.map((n, i) => [i + 1, n, ...cols.map((c) => fix(corr(cols[i], c), 3))])),
        );
      } else if (kind === 4) {
        let sigma = num("sigma", "Known population σ", 2, 0.1, 1000),
          mu = num("mu", "Null mean", 3, -1e6, 1e6),
          se = sigma / sqrt(a.length),
          z = (s.mean - mu) / se,
          p = 2 * normalCDF(-abs(z));
        const P = axes(-4, 4, 0, 0.42, "z", "Standard normal");
        curve(P, (x) => exp((-x * x) / 2) / sqrt(tau), -4, 4);
        for (let i = -400; i <= 400; i++)
          if (abs(i / 100) >= abs(z))
            line14(...P(i / 100, 0), ...P(i / 100, exp(-((i / 100) ** 2) / 2) / sqrt(tau)), D);
        body14 = card(
          "Two-sided z test",
          "z = " +
            fix(z) +
            (p===0?"　p &lt; 10⁻³⁰⁰":"　p ≈ " + fix(p)) +
            "<br>95% confidence interval [" +
            fix(s.mean - 1.96 * se) +
            ", " +
            fix(s.mean + 1.96 * se) +
            "]" +
            hint(
              "Assumes independent observations with known population standard deviation and a normally distributed sample mean. Shading shows both tails in the visible interval.",
            ),
        );
      } else if (kind === 3 || (kind === 0 && cols.length === 1)) {
        let n = integer("bins", "Bins", 6, 2, 20),
          lo = min(...a),
          span = max(...a) - lo || 1,
          bins = Array(n).fill(0);
        a.forEach((x) => bins[min(n - 1, floor((n * (x - lo)) / span))]++);
        let P = axes(lo, lo + span, 0, max(...bins), "x", "Count");
        bins.forEach((x, i) => {
          let [l, h] = P(lo + (i * span) / n, x);
          rect(l, h, 660 / n - 2, 420 - h, A, 2);
        });
      } else {
        let P = axes(min(...a) - 0.5, max(...a) + 0.5, min(...b) - 0.5, max(...b) + 0.5, "x", "y");
        a.forEach((x, i) => dot14(...P(x, b[i]), 5, A + "aa"));
        if (s.sd) {
          let fit = regression(a.flatMap((x, i) => [x, b[i]]));
          curve(P, (x) => fit.slope * x + fit.intercept, min(...a), max(...a), C);
        }
      }
      controls += hint("Data stays local. A shared experiment link includes the dataset.");
    }
    reg(
      "data",
      "CSV & inference",
      ST,
      data14,
      "Import numeric columns or paste values. Compare the histogram with the scatter plot. A correlation close to zero can still hide a nonlinear relationship.",
      "جدول کی عددی قدریں درج کریں۔ تعلق کا مطلب لازمی طور پر وجہ نہیں ہوتا۔",
    );
    const experiments = [
      "Monte Carlo π",
      "Central limit theorem",
      "Dice & coins",
      "Distribution comparison",
      "Probability tree",
    ];
    function experiment(i) {
      let seed = integer("seed", "Random seed", 7, 1, 500),
        random = rng14(seed),
        n = progress14(100, 45) * 20 + 20;
      if (i === 0) {
        let count = 0;
        dot14(400, 245, 185, "none", F);
        rect(215, 60, 370, 370, "none", 0, B);
        for (let j = 0; j < n; j++) {
          let x = random() * 2 - 1,
            y = random() * 2 - 1,
            ok = x * x + y * y <= 1;
          count += +ok;
          dot14(400 + x * 185, 245 + y * 185, 2, ok ? A : D);
        }
        measure(["Samples", n], ["Inside", count], ["π estimate", fix((4 * count) / n)]);
      } else if (i < 3) {
        const clt = i === 1,
          k = clt ? integer("k", "Dice per sample", 12, 1, 80) : 1,
          coin = !clt && sel("coin", "Object", ["Die", "Coin"]),
          a = seq(n, () => sum(seq(k, () => 1 + floor(random() * (coin ? 2 : 6)))) / k);
        let count = clt ? 26 : coin ? 2 : 6,
          bins = Array(count).fill(0);
        a.forEach((x) => bins[clt ? min(25, floor(((x - 1) / 5) * 26)) : x - 1]++);
        bins.forEach((x, j) => {
          let w = 660 / count,
            h = (320 * x) / max(...bins);
          rect(70 + j * w, 410 - h, w - 3, h, A, 3);
          if (!clt || j % 5 === 0)
            txt(70 + (j + 0.5) * w, 430, clt ? fix(1 + (j * 5) / 26, 1) : coin ? ["H", "T"][j] : j + 1);
          if (!clt) txt(70 + (j + 0.5) * w, 389 - h, x);
        });
        measure(
          ["Trials", n],
          [coin ? "Heads" : "Mean", coin ? fix(bins[0] / n) : fix(avg(a))],
          ["SD", fix(statsData(a).sd)],
        );
      } else {
        controls = "";
        onStep = null;
        if (i === 3) {
          let mu = num("mu", "Second mean", 2, -4, 4),
            sd = num("sd", "Second σ", 1.4, 0.2, 3),
            P = axes(-8, 8, 0, 0.43 / min(sd, 1), "x", "Density");
          curve(P, (x) => exp((-x * x) / 2) / sqrt(tau), -8, 8);
          curve(P, (x) => exp(-(((x - mu) / sd) ** 2) / 2) / (sd * sqrt(tau)), -8, 8, B);
          caption = "Teal • N(0, 1)　　 Purple • N(" + mu + ", " + fix(sd ** 2) + ")";
        } else {
          let p = num("p", "P(A)", 0.4, 0, 1, 0.01),
            q = num("q", "P(B | A)", 0.8, 0, 1, 0.01),
            r = num("r", "P(B | not A)", 0.2, 0, 1, 0.01);
          [p, 1 - p].forEach((x, j) => {
            let y = 140 + 210 * j;
            line14(90, 245, 320, y, B, 3);
            txt(320, y - 24, (j ? "¬A" : "A") + " • " + fix(x), B);
            let cond = j ? r : q;
            [cond, 1 - cond].forEach((z, k) => {
              let l = y - 52 + k * 104;
              line14(320, y, 580, l, A, 2);
              txt(590, l, (k ? "¬B" : "B") + " • " + fix(x * z), F, 17, "start");
            });
          });
          measure(["P(B)", fix(p * q + (1 - p) * r)], ["P(A ∩ B)", fix(p * q)]);
          caption = "Leaves show joint probabilities";
        }
      }
    }
    experiments.forEach((n, i) =>
      reg(
        "prob-" + i,
        n,
        ST,
        () => experiment(i),
        [
          "Estimate π from the fraction of a square covered by its inscribed circle.",
          "Increase the number of dice in each average. Independent roll averages concentrate around 3.5.",
          "Compare observed frequencies to the equally likely outcomes.",
          "Compare two normal densities. Both have total area one.",
          "Multiply along each branch and add disjoint leaves.",
        ][i],
        "امکان کو سمجھنے کے لیے نتائج کا موازنہ کریں اور ایک وقت میں ایک قدر بدلیں۔",
      ),
    );
    const learnNames = [
      "Neural network",
      "Logistic regression",
      "K-means",
      "Decision tree",
      "K-nearest neighbors",
      "Activation functions",
      "Backpropagation",
      "Overfitting & underfitting",
      "Linear gradient descent",
    ];
    const sigmoid = (x) => 1 / (1 + exp(-x));
    function machine(i) {
      if (i === 5) {
        let f = sel("fn", "Activation", ["Sigmoid", "ReLU", "Tanh", "Leaky ReLU"]),
          x = num("x", "Input", 1, -5, 5),
          g = [sigmoid, (x) => max(x, 0), Math.tanh, (x) => max(0.1 * x, x)][f],
          P = axes(-5, 5, -1, 5);
        curve(P, g, -5, 5);
        dot14(...P(x, g(x)), 7, C);
        measure(["Output", fix(g(x))]);
        return;
      }
      if (i === 7 || i === 8) {
        let degree = i === 8 ? 1 : integer("degree", "Polynomial degree", 3, 0, 9),
          n = progress14(120, 36, "epochs", "Training steps"),
          rate = num("rate", "Learning rate", 0.17, 0.01, 0.4, 0.01);
        let a = seq(14, (j) => {
          let x = j / 6.5 - 1;
          return [x, (i === 8 ? x * 0.65 + 0.22 : sin(3 * x) * 0.6) + 0.11 * sin(21 * x)];
        });
        let w = Array(degree + 1).fill(0),
          pred = (x) => sum(w.map((t, j) => t * cos(j * Math.acos(lim(x, -1, 1)))));
        for (let k = 0; k < n; k++) {
          let err = a.map(([x, y]) => pred(x) - y);
          w = w.map((t, j) => t - 2 * rate * avg(a.map(([x], g) => err[g] * cos(j * Math.acos(x)))));
        }
        let P = axes(-1, 1, -1, 1);
        curve(P, pred, -1, 1);
        a.forEach(([x, y]) => dot14(...P(x, y), 6, C));
        measure(
          ["MSE", fix(avg(a.map(([x, y]) => (pred(x) - y) ** 2)))],
          [i === 8 ? "Slope" : "Degree", i === 8 ? fix(w[1]) : degree],
          [
            i === 8 ? "Intercept" : "Clean test MSE",
            i === 8
              ? fix(w[0])
              : fix(
                  avg(
                    seq(100, (j) => {
                      let x = j / 50 - 1;
                      return (pred(x) - 0.6 * sin(3 * x)) ** 2;
                    }),
                  ),
                ),
          ],
        );
        return;
      }
      const mode = sel("label", "Draw class", ["Teal", "Coral"]),
        pts0 = [
          [0.13, 0.24, 0],
          [0.25, 0.72, 1],
          [0.8, 0.77, 0],
          [0.7, 0.24, 1],
          [0.45, 0.27, 0],
          [0.8, 0.88, 0],
          [0.88, 0.34, 1],
          [0.25, 0.84, 1],
          [0.37, 0.41, 0],
          [0.21, 0.53, 1],
        ];
      const a = JSON.parse(def("dots", JSON.stringify(pts0)));
      if (
        !Array.isArray(a) ||
        a.length < 2 || a.length > 80 ||
        !a.every(
          (t) => Array.isArray(t) && t.length === 3 && [0,1].includes(t[2]) && t.every((x) => Number.isFinite(x) && x >= 0 && x <= 1),
        )
      )
        throw Error("Invalid training data.");
      act("undoPoint", "Undo point", () => {
        if (a.length > 2) v.dots = JSON.stringify(a.slice(0, -1));
      });
      act("clearPoints", "Reset points", () => delete v.dots);
      plotClick = (x, y) => {
        if (a.length < 80 && x >= 80 && x <= 720 && y >= 60 && y <= 420)
          v.dots = JSON.stringify([...a, [(x - 80) / 640, (420 - y) / 360, mode]]);
      };
      let predict,
        centers = [],
        dist = (x, y, p) => (x - p[0]) ** 2 + (y - p[1]) ** 2;
      if (i === 2) {
        let k = integer("k", "Clusters", 3, 2, min(4,a.length)),
          steps = progress14(12, 3, "epochs", "Iterations");
        centers = seq(k, (j) => a[j % a.length]);
        predict = (x, y) => {
          let d = centers.map((p) => dist(x, y, p));
          return d.indexOf(min(...d));
        };
        for (let j = 0; j < steps; j++)
          centers = centers.map((c, t) => {
            let g = a.filter(([x, y]) => predict(x, y) === t);
            return g.length ? [avg(g.map((p) => p[0])), avg(g.map((p) => p[1]))] : c;
          });
        measure(["Within-cluster SSE", fix(sum(a.map(([x, y]) => dist(x, y, centers[predict(x, y)]))))]);
      } else if (i === 4) {
        let k = integer("k", "Neighbors", 3, 1, a.length);
        predict = (x, y) =>
          +(
            avg(
              [...a]
                .sort((p, q) => dist(x, y, p) - dist(x, y, q))
                .slice(0, k)
                .map((p) => p[2]),
            ) > 0.5
          );
      } else if (i === 3) {
        let depth = integer("depth", "Max depth", 2, 1, 5);
        const buildTree = (a, d) => {
          let p = avg(a.map((p) => p[2])),
            best = a.length * p * (1 - p),
            branch = null;
          if (!d || best === 0) return () => +(p > 0.5);
          for (let k = 0; k < 2; k++)
            for (let point of a) {
              let t = point[k],
                groups = [a.filter((x) => x[k] <= t), a.filter((x) => x[k] > t)];
              if (!groups[1].length) continue;
              let score = sum(
                groups.map((g) => {
                  let r = avg(g.map((x) => x[2]));
                  return g.length * r * (1 - r);
                }),
              );
              if (score < best - 1e-8) {
                branch = { groups, t, k };
                best = score;
              }
            }
          if (!branch) return () => +(p > 0.5);
          let { groups, t, k } = branch,
            ch = groups.map((g) => buildTree(g, d - 1));
          return (x, y) => ch[+([x, y][k] > t)](x, y);
        };
        predict = buildTree(a, depth);
      } else {
        let nn = i !== 1,
          H = nn ? integer("units", "Hidden units", 5, 1, 8) : 0,
          epochs = progress14(200, 40, "epochs", "Epochs"),
          eta = num("eta", "Learning rate", 0.24, 0.01, 0.8, 0.01);
        let rand = rng14(37),
          weights = seq(H, () => seq(4, () => rand() * 2 - 1)),
          out = [0, 0, 0],
          delta = 0;
        function pass(x, y, c) {
          x = x * 2 - 1;
          y = y * 2 - 1;
          let h = weights.map(([a, b, d]) => Math.tanh(a * x + b * y + d)),
            p = sigmoid(out[0] + (nn ? sum(h.map((t, j) => t * weights[j][3])) : out[1] * x + out[2] * y));
          if (c !== undefined) {
            delta = p - c;
            out[0] -= eta * delta;
            if (nn)
              weights.forEach((w, j) => {
                let grad = delta * w[3] * (1 - h[j] ** 2);
                w[3] -= eta * delta * h[j];
                w[0] -= eta * grad * x;
                w[1] -= eta * grad * y;
                w[2] -= eta * grad;
              });
            else {
              out[1] -= eta * delta * x;
              out[2] -= eta * delta * y;
            }
          }
          return p;
        }
        for (let j = 0; j < epochs; j++) a.forEach((p) => pass(...p));
        predict = (x, y) => +(pass(x, y) >= 0.5);
        measure([
          "Cross-entropy",
          fix(-avg(a.map(([x, y, c]) => log(max(1e-12, c ? pass(x, y) : 1 - pass(x, y)))))),
        ]);
        if (nn)
          body14 = card(
            "2 inputs → " + H + " tanh units → sigmoid",
            matrix14([
              ["Unit", "wₓ", "wᵧ", "Bias", "Output weight"],
              ...weights.map((w, j) => [j + 1, ...w]),
            ]) +
              hint(
                "Last training example • δ = predicted probability − label = " +
                  fix(delta) +
                  ". Hidden error = δ × output weight × (1 − activation²). Subtract the learning rate times each gradient.",
              ),
          );
      }
      let colors = [A, D, B, C];
      for (let x = 0; x < 64; x++)
        for (let y = 0; y < 36; y++)
          rect(80 + x * 10, 410 - y * 10, 10, 10, colors[predict((x + 0.5) / 64, (y + 0.5) / 36)] + "36", 0);
      for (const [x, y, c] of a)
        dot14(80 + 640 * x, 420 - 360 * y, 8, colors[i === 2 ? predict(x, y) : c], F);
      centers.forEach(([x, y]) => txt(80 + 640 * x, 420 - 360 * y, "×", C, 32));
      if (i !== 2)
        measure(["Training accuracy", fix(100 * avg(a.map(([x, y, c]) => +(predict(x, y) === c))), 1) + "%"]);
      measure(["Points", a.length]);
      caption = "Click inside the colored region to add a point.";
    }
    learnNames.forEach((x, i) =>
      reg(
        "ml-" + i,
        x,
        ML,
        () => machine(i),
        [
          "Train a small nonlinear classifier and compare hidden widths.",
          "A linear logit splits the plane with a straight line.",
          "Assign points to the nearest center and update the cluster means.",
          "Recursive splits reduce class impurity. Compare depth one with depth four.",
          "Nearby examples vote on the class of a point.",
          "Compare how each transformation treats negative inputs.",
          "Follow the output error through each hidden weight.",
          "Compare the training error and the error on the underlying clean curve.",
          "Each training step moves opposite the slope of mean squared error.",
        ][i],
        "تربیتی مثالیں اور نتائج دیکھیں۔ ایک قدر تبدیل کر کے ماڈل کی پیش گوئی کا موازنہ کریں۔",
      ),
    );
    const engineering = [
      "Logic gates",
      "Number systems",
      "Boolean algebra",
      "Karnaugh map",
      "CPU simulator",
      "Memory & addressing",
      "Discrete mathematics",
      "Numerical methods",
    ];
    function eng(i) {
      if (i === 0) {
        let gates = ["AND", "OR", "XOR", "NAND", "NOR", "XNOR", "NOT"],
          gate = (k, x, y) => +[x && y, x || y, x !== y, !(x && y), !(x || y), x === y, !x][k];
        const pin = ["0", "1"],
          a = sel("a", "Input A", pin, 1),
          b = sel("b", "Input B", pin),
          c = sel("c", "Input C", pin, 1),
          g = sel("g", "Gate 1 • A, B", gates),
          h = sel("h", "Gate 2 • G1, C", gates, 2),
          t = gate(g, a, b),
          z = gate(h, t, c);
        [
          [90, 120, 240, 170, a],
          [90, 215, 240, 170, b],
          [365, 170, 480, 240, t],
          [90, 335, 480, 240, c],
          [600, 240, 720, 240, z],
        ].forEach(([x, y, u, w, l], j) => {
          line14(x, y, u, w, l ? A : G, 4);
          if (j !== 2) txt(x - 10, y, "AB C "[j] + l, F, 17, "end");
        });
        for (const [x, y, id] of [
          [240, 170, g],
          [480, 240, h],
        ]) {
          rect(x, y - 32, 125, 64, "#193858", 12, B);
          txt(x + 62, y, gates[id]);
        }
        dot14(720, 240, 18, z ? A : G);
        measure(["Gate 1", t], ["Output", z]);
        body14 = card(
          "Truth table",
          matrix14(
            [
              ["A", "B", "C", "G1", "Out"],
              ...seq(8, (j) => {
                let a = j >> 2,
                  b = (j >> 1) & 1,
                  c = j & 1,
                  t = gate(g, a, b);
                return [a, b, c, t, gate(h, t, c)];
              }),
            ],
            1 + 4 * a + 2 * b + c,
          ),
        );
      } else if (i === 1) {
        const bases = [2, 8, 10, 16],
          r = bases[sel("base", "Input base", ["Binary", "Octal", "Decimal", "Hexadecimal"], 2)],
          s = inp("value", "Unsigned integer", "101").toLowerCase();
        if (!s || s.length > 128 || [...s].some((c) => !"0123456789abcdef".slice(0, r).includes(c)))
          throw Error("Enter valid base " + r + " digits, up to 128 digits.");
        const x = BigInt({ 2: "0b", 8: "0o", 10: "", 16: "0x" }[r] + s);
        body14 = card(
          "Exact base conversion",
          matrix14(bases.map((b) => ["Base " + b, x.toString(b).toUpperCase()])) +
            hint("One hexadecimal digit corresponds to four bits."),
        );
        let bits = x.toString(2).padStart(8, "0").slice(-32);
        [...bits].forEach((b, j) => {
          let x = 58 + (j % 8) * 88,
            y = 102 + floor(j / 8) * 85;
          rect(x, y, 72, 50, +b ? A : G);
          txt(x + 35, y + 25, b, +b ? "#122337" : F);
          txt(x + 35, y - 13, "2^" + (bits.length - j - 1), B, 13);
        });
        caption = "Low " + bits.length + " bits";
      } else if (i === 2 || i === 3) {
        let mask = integer("mask", "Truth mask • 0 to 255", 206, 0, 255);
        let terms = [];
        for (let j = 0; j < 27; j++) {
          let pat = j.toString(3).padStart(3, "0"),
            bits = 0;
          for (let k = 0; k < 8; k++)
            if ([...pat].every((c, m) => c === "2" || +c === ((k >> (2 - m)) & 1))) bits |= 1 << k;
          if ((bits & mask) === bits)
            terms.push([
              bits,
              [...pat].map((c, j) => (c === "2" ? "" : "ABC"[j] + (c === "0" ? "′" : ""))).join("") || "1",
            ]);
        }
        let best = new Map([[0, []]]);
        for (let [bits, t] of terms)
          for (let [k, a] of [...best]) {
            let j = k | bits,
              old = best.get(j);
            if (!old || old.join("+").length > [...a, t].join("+").length) best.set(j, [...a, t]);
          }
        let str = best.get(mask).join(" + ") || "0";
        measure(["Simplified sum of products", str]);
        const order = [0, 1, 3, 2];
        txt(400, 64, "BC in Gray code order", B);
        for (let j = 0; j < 8; j++) {
          let x = 170 + order.indexOf(j % 4) * 120,
            y = 147 + floor(j / 4) * 120,
            on = (mask >> j) & 1;
          if (j < 4) txt(x + 57, y - 24, j.toString(2).padStart(2, "0"));
          if (!(j % 4)) txt(120, y + 55, "A=" + floor(j / 4));
          rect(x, y, 114, 114, on ? A : G);
          txt(x + 57, y + 56, on, on ? "#112335" : F, 28);
          txt(x + 17, y + 18, j, on ? "#112335" : F, 12);
        }
        plotClick = (x, y) => {
          let j = floor((x - 170) / 120),
            r = floor((y - 147) / 120);
          if (j >= 0 && j < 4 && r >= 0 && r < 2) v.mask = mask ^ (1 << (r * 4 + order[j]));
        };
        caption = "Tap cells to toggle minterms";
        body14 = card(
          "Truth table",
          matrix14([["A", "B", "C", "F"], ...seq(8, (k) => [k >> 2, (k >> 1) & 1, k & 1, (mask >> k) & 1])]),
        );
      } else if (i === 4) {
        const program = inp("program", "Assembly • one per line", "LDI 5\nADD 7\nSTA 9\nLDI 2\nSUB 1\nHLT", 7)
          .toUpperCase()
          .split(/\n/)
          .map((x) => x.trim().split(/\s+/));
        if (
          program.length > 24 ||
          program.some(
            ([op, x, ...r]) =>
              r.length ||
              !["LDI", "LDA", "STA", "ADD", "SUB", "HLT"].includes(op) ||
              (op === "HLT" ? x != null : !/^\d+$/.test(x) || +x > (["STA", "LDA"].includes(op) ? 15 : 255)),
          )
        )
          throw Error(
            "Use up to 24 lines. LDI, ADD, SUB take a byte. LDA and STA use addresses 0–15. HLT ends the program.",
          );
        let ram = Array(16).fill(0),
          a = 0,
          end = program.findIndex((p) => p[0] === "HLT"),
          step = progress14((end < 0 ? program.length : end + 1) * 3 - 1, 0, "step", "Clock step"),
          pc = floor(step / 3);
        for (let j = 0; j <= pc; j++) {
          if (j === pc && step % 3 < 2) break;
          let [op, n] = program[j],
            x = +n;
          if (op === "LDI") a = x;
          if (op === "ADD") a = (a + x) % 256;
          if (op === "SUB") a = (a - x + 256) % 256;
          if (op === "LDA") a = ram[x];
          if (op === "STA") ram[x] = a;
        }
        ["Fetch", "Decode", "Execute"].forEach((s, j) => {
          let x = 75 + 225 * j;
          rect(x, 94, 190, 65, j === step % 3 ? A : G);
          txt(x + 95, 126, s, j === step % 3 ? "#112337" : F, 20);
        });
        ram.forEach((n, j) => {
          let x = 80 + (j % 8) * 80,
            y = 250 + floor(j / 8) * 80;
          rect(x, y, 74, 50, "#1f4059");
          txt(x + 37, y + 24, n);
          txt(x + 37, y - 15, "@" + j, B, 13);
        });
        measure(["Instruction index", pc], ["IR", program[pc].join(" ")], ["Accumulator", a]);
        body14 = card(
          "8-bit accumulator • separate program and data",
          matrix14(program, pc) +
            hint("ADD and SUB use immediate values and wrap modulo 256. LDA and STA read and write memory."),
        );
      } else if (i === 5) {
        const mode = sel("mode", "Addressing", [
            "Direct",
            "Register indirect",
            "Base + index + displacement",
          ]),
          seg = integer("seg", "Segment (decimal)", 4096, 0, 65535),
          b = integer("base", "BX", 64, 0, 65535),
          j = integer("index", "SI", 8, 0, 65535),
          d = integer("d", "Displacement", 4, 0, 65535),
          offset = [d, b, (b + j + d) % 65536][mode],
          addr = (seg * 16 + offset) % 1048576;
        const hex = (n) => n.toString(16).toUpperCase() + "h";
        measure(["Offset", hex(offset)], ["Physical", hex(addr)]);
        txt(400, 110, "DS × 16 + offset   →   " + hex(addr), A, 24);
        for (let z = 0; z < 8; z++) {
          let x = 66 + z * 84;
          rect(x, 206, 79, 69, z === addr % 8 ? C : G);
          txt(x + 39, 240, hex(addr - (addr % 8) + z), z === addr % 8 ? "#112436" : F, 13);
        }
        body14 = card(
          "8086-style address calculation",
          "Offset = " +
            [d, b, b + " + " + j + " + " + d][mode] +
            " mod 65536. Use the low 20 bits of the final address.",
        );
      } else if (i === 6) {
        if (sel("discreteMode", "Tool", ["Sets and relations", "Permutations and combinations"])) {
          const n = integer("n", "Available items", 8, 1, 50);
          const r = integer("r", "Choose", 3, 0, n);
          let permutations = 1n,
            factorial = 1n;
          for (let j = 0; j < r; j++) {
            permutations *= BigInt(n - j);
            factorial *= BigInt(j + 1);
          }
          const combinations = permutations / factorial;
          measure(["Permutations", String(permutations)], ["Combinations", String(combinations)]);
          for (let j = 0; j < n; j++) dot14(110 + 64 * (j % 10), 100 + floor(j / 10) * 68, 17, j < r ? A : G);
          caption = "One selection of " + r + " distinct items";
          body14 = card(
            "Does the order matter?",
            "Ordered arrangements • n! / (n − r)! = " +
              permutations +
              "<br>Unordered groups • divide by r! = " +
              factorial +
              " to get " +
              combinations +
              hint(
                "Each group appears once for every ordering of its members. The empty selection counts once.",
              ),
          );
          return;
        }
        let a = [...new Set(listNum(inp("seta", "Set A", "1 2 3 4"), 1, 12))],
          b = [...new Set(listNum(inp("setb", "Set B", "3 4 5 6"), 1, 12))],
          both = a.filter((x) => b.includes(x)),
          union = [...new Set([...a, ...b])];
        dot14(300, 232, 168, A + "22", A);
        dot14(500, 232, 168, B + "22", B);
        [a.filter((x) => !b.includes(x)), both, b.filter((x) => !a.includes(x))].forEach((s, i) =>
          s.forEach((x, j) => txt(216 + i * 184, 230 + (j - (s.length - 1) / 2) * 20, x, F, 15)),
        );
        measure(["|A ∪ B|", union.length], ["|A ∩ B|", both.length], ["|A × B|", a.length * b.length]);
        body14 = card(
          "Relation R from A to B where a ≤ b",
          matrix14([["≤", ...b], ...a.map((x) => [x, ...b.map((y) => +(x <= y))])]),
        );
      } else {
        let method = sel("method", "Method", ["Newton–Raphson", "Bisection"]),
          u = tree(inp("exprN", "f(x)", "x³-x-2")),
          f = (x) => fn14(u)({ x }),
          a = num("a", "Start / left", 1),
          b = num("b", "Right", 2),
          n = progress14(16, 4, "steps", "Iterations");
        if (/[^x]/.test(vars(u))) throw Error("Use x only.");
        if (method && (a >= b || !Number.isFinite(f(a)) || !Number.isFinite(f(b)) || (f(a)!==0 && f(b)!==0 && Math.sign(f(a))===Math.sign(f(b))))) throw Error("Choose ordered bounds that bracket a root.");
        const rows = [["Step", "x", "f(x)"]];
        let x = a;
        for (let j = 0; j <= n; j++) {
          if (method) x = f(a) === 0 ? a : f(b) === 0 ? b : (a + b) / 2;
          let y = f(x);
          if (!isFinite(y)) throw Error("Undefined value. Change starting values.");
          rows.push([j, x, y]);
          if (y===0 || (!method && abs(y)<1e-10) || j===n) break;
          if (method) {
            if (Math.sign(f(a)) !== Math.sign(y)) b = x;
            else a = x;
          } else {
            let m = slopeAt(f, x);
            if (!isFinite(m) || abs(m) < 1e-12)
              throw Error("No usable derivative. Try a different starting point.");
            x -= y / m;
          }
        }
        let P = axes(x - 2, x + 2, -6, 6);
        curve(P, f, x - 2, x + 2);
        dot14(...P(x, 0), 6, C);
        measure(["Candidate", fix(x, 8)], ["Residual", fix(f(x))]);
        body14 = card(
          "Iterations",
          matrix14(rows) +
            hint("A small interval alone does not prove a root. Check continuity and the residual."),
        );
      }
    }
    engineering.forEach((t, i) =>
      reg(
        "cs-" + i,
        t,
        CS,
        () => eng(i),
        [
          "Combine two gates and test all eight inputs. NOT uses only the first pin.",
          "Compare the digits of one unsigned integer in four bases.",
          "The disjunction of selected minterms gives the function. The lab finds a short equivalent sum of products.",
          "Adjacent cells in Gray order differ by one bit. The first and last columns also touch.",
          "Step through fetch, decode and execute. This teaching CPU uses an 8-bit accumulator.",
          "Segment times sixteen plus offset gives the 20-bit physical address.",
          "The intersection contains exactly those items in both sets.",
          "Newton follows a tangent to the x-axis. Bisection repeatedly halves a sign-changing interval.",
        ][i],
        "ان پٹ بدل کر جدول اور نتیجے کو دیکھیں۔ اگلا قدم خود حل کر کے موازنہ کریں۔",
      ),
    );
    const stamp = (d = new Date()) => d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
    let today = stamp();
    const studyDays = read("days", []),
      missed = read("missed", []),
      trials = read("trials", []);
    let exam = null;
    function streak() {
      let d = new Date(),
        n = 0;
      if (!studyDays.includes(today)) d.setDate(d.getDate() - 1);
      while (studyDays.includes(stamp(d))) {
        n++;
        d.setDate(d.getDate() - 1);
      }
      return n;
    }
    const dayId = () => {const d=new Date();return floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()) / 86400000) % practice.length;};
    function home14() {
      today=stamp();
      const previous = read("last", "studio");
      const last = typeof previous==="string" && Object.hasOwn(labs,previous) ? previous : "studio";
      body14 = card(
        "My learning",
        hint("Local profile • " + today) +
          btn("daily", "Daily challenge", "bolt", "primary") +
          btn("go:" + last, "Resume " + esc(labs[last]?.title || "study"), "play") +
          btn("go:exam", "Take an exam", "quiz") +
          btn("go:notes", "Notes", "note"),
      );
      metrics = [
        ["Solved", completed.size + " / " + practice.length],
        ["Study streak", streak() + " days"],
        ["Review queue", missed.length],
        ["Saved experiments", saved.length],
      ];
      const recommend = missed[0] ?? routes.findIndex((r, i) => !completed.has(i));
      body14 +=
        card(
          "Recommended revision",
          recommend >= 0
            ? btn("go:" + routes[recommend], esc(names[recommend]), "book") +
                btn("revision", "Practice weak topics")
            : hint("All foundation questions solved. Try a timed exam."),
        ) +
        card(
          "Course progress",
          courses
            .map(([n, , ids]) => {
              let score = ids.filter((j) => completed.has(j)).length;
              return (
                '<div class="pRow">' +
                n +
                '<progress value="' +
                score +
                '" max="' +
                ids.length +
                '"></progress><b>' +
                score +
                "/" +
                ids.length +
                "</b></div>"
              );
            })
            .join("") +
            hint(
              "Progress measures the 40 original bilingual lesson questions. Completing one check does not establish mastery.",
            ),
        ) +
        card(
          "Bookmarks",
          marks.map((k) => (labs[k] ? btn("go:" + k, labs[k].title) : "")).join("") ||
            hint("Open the book icon in a lab to bookmark it."),
        ) +
        card(
          "Achievements",
          [
            [1, "First solution"],
            [5, "Five checks"],
            [20, "Halfway"],
            [40, "Full set"],
          ]
            .map(([n, s]) => tag((completed.size >= n ? "✓ " : "○ ") + s))
            .join(" "),
        ) +
        card(
          "Recent exams",
          trials.length ? matrix14(trials.slice(0, 5)) : hint("Finish a quiz to see your results here."),
        );
      actions.daily = () => beginExam([dayId()], false);
      actions.revision = () =>
        beginExam(
          missed.length
            ? missed.slice()
            : routes
                .map((r, i) => i)
                .filter((i) => !completed.has(i))
                .slice(0, 5),
          false,
        );
    }
    function beginExam(ids, timed) {
      if (!ids.length) return toast("No questions in this set.");
      exam = { ids, cur: 0, answers: [], deadline: timed ? Date.now() + ids.length * 60000 : 0, done: false };
      if (key !== "exam") go14("exam");
    }
    function finishExam() {
      if(!exam || exam.done)return;
      today=stamp();
      let right = 0;
      exam.ids.forEach((id, j) => {
        const correct = exam.answers[j] === practice[id][3];
        if (correct) {
          completed.add(id);
          right++;
          if (missed.includes(id)) missed.splice(missed.indexOf(id), 1);
        } else if (!missed.includes(id)) missed.push(id);
      });
      exam.done = true;
      exam.score = right;
      trials.unshift([today, right + " / " + exam.ids.length]);
      write("trials", trials.slice(0, 30));
      write("missed", missed);
      if (!studyDays.includes(today)) studyDays.push(today);
      write("days", studyDays);
      try {
        StudyStore.setItem(recordKey, JSON.stringify([...completed]));
      } catch {}
      reportProgress();
    }
    function exam14() {
      if (!exam) {
        let course = sel("course", "Question bank", [
            "All foundation labs",
            "Review mistakes",
            ...courses.map((x) => x[0]),
          ]),
          timed = sel("timed", "Mode", ["Revision", "Timed exam"]),
          ids =
            course === 0 ? seq(40, (i) => i) : course === 1 ? missed.slice() : courses[course - 2][2].slice();
        let n = integer("qcount", "Questions", 5, 1, max(1, ids.length));
        act(
          "begin",
          "Start",
          () => {
            for (let i = ids.length - 1; i > 0; i--) {
              let j = floor(Math.random() * (i + 1));
              [ids[j], ids[i]] = [ids[i], ids[j]];
            }
            beginExam(ids.slice(0, n), timed);
          },
          "primary",
        );
        body14 = card(
          "Build a practice set",
          hint(
            "Choose a course or focus on questions you missed. Timed exams allow one minute per question. Revision gives immediate explanations. Only submitted attempts count toward your progress.",
          ) + btn("language", lang === "ur" ? "English" : "اردو"),
        );
        return;
      }
      const question = (id) =>
        lang === "ur"
          ? [urdu[id][3], urdu[id][4].split("|"), urdu[id][6]]
          : [practice[id][1], practice[id][2], practice[id][4]];
      const j = exam.cur,
        id = exam.ids[j],
        chosen = exam.answers[j],
        correct = practice[id][3],
        reveal = !exam.deadline && chosen != null;
      if (exam.done) {
        body14 =
          card(
            "Score • " + exam.score + " / " + exam.ids.length,
            btn("another", "New quiz", "", "primary") + btn("go:home", "My learning"),
          ) +
          exam.ids
            .map((id, i) => {
              let [q, a, why] = question(id),
                k = practice[id][3];
              return card(
                (exam.answers[i] === k ? "✓ " : "Review • ") + names[id],
                q + "<br><b>" + a[k] + "</b>" + hint(why) + btn("go:" + routes[id], "Open lab"),
              );
            })
            .join("");
        actions.another = () => (exam = null);
        return;
      }
      const [q, a, why] = question(id),
        context = lang === "ur" ? urdu[id][2] : practice[id][0];
      body14 = card(
        "Question " +
          (j + 1) +
          " / " +
          exam.ids.length +
          (exam.deadline ? '　<span id="clock14"></span>' : ""),
        '<div dir="' +
          (lang === "ur" ? "rtl" : "ltr") +
          '">' +
          hint(context) +
          q +
          "<br>" +
          a.map((x, i) => btn("answer" + i, x, "", chosen === i ? "primary" : "")).join("") +
          (reveal ? hint((chosen === correct ? "✓ " : "Correct answer • " + a[correct] + "　") + why) : "") +
          "</div>" +
          (chosen !== undefined
            ? btn("advance", j + 1 === exam.ids.length ? "Submit" : "Next", "next")
            : "") +
          btn("quit", "End without saving"),
      );
      a.forEach(
        (_, i) =>
          (actions["answer" + i] = () => {
            if (exam.deadline && Date.now()>=exam.deadline) return finishExam();
            if (!reveal) exam.answers[j] = i;
          }),
      );
      actions.advance = () => {
        if (j === exam.ids.length - 1) finishExam();
        else exam.cur++;
      };
      actions.quit = () => (exam = null);
    }
    function notes14() {
      body14 =
        card(
          "Mathematics notebook",
          '<textarea rows="10" id="journal" placeholder="Record observations, steps or formulas here.">' +
            esc(read("notes", "")) +
            "</textarea>" +
            hint("Saved while you type. Select an equation in the notebook to graph it.") +
            btn("notegraph", "Plot selection", "graph") +
            btn("notesfile", "Text file", "download") +
            btn("pdf", "Print / PDF", "note"),
        ) +
        card(
          "Saved experiments",
          saved.map(([n], i) => btn("restore:" + i, esc(n))).join("") ||
            hint("Save a graph with the bookmark icon in the top bar."),
        );
      actions.notegraph = () => {
        let t = el("journal");
        plot14(t.value.substring(t.selectionStart, t.selectionEnd) || t.value.split("\n")[0]);
      };
    }
    reg(
      "home",
      "My learning",
      graphGroup,
      home14,
      "Your progress and bookmarks are stored on this device.",
      "آپ کی پیش رفت اسی آلے پر محفوظ ہے۔",
    );
    reg(
      "exam",
      "Practice & exams",
      graphGroup,
      exam14,
      "Choose questions by course. Review mistakes before the next attempt.",
      "نصاب منتخب کریں اور غلط سوالوں کی دوبارہ مشق کریں۔",
    );
    reg(
      "notes",
      "Notebook",
      graphGroup,
      notes14,
      "Write notes, select a formula and press Plot selection.",
      "نوٹس محفوظ کریں اور مساوات کا گراف بنائیں۔",
    );
    el("work").addEventListener("input", (e) => {
      if (e.target.id === "journal") write("notes", e.target.value);
    });
    setInterval(() => {
      if (!exam || exam.done || !exam.deadline) return;
      let secs = ceil((exam.deadline - Date.now()) / 1000);
      if (secs <= 0) {
        finishExam();
        if (key === "exam") draw14();
      } else if (el("clock14"))
        el("clock14").textContent = floor(secs / 60) + ":" + String(secs % 60).padStart(2, "0");
    }, 500);
    labs.studio.tags = "sphere implicit polar surface parametric slice contour cross sections";
    labs.solve.tags = "integral derivative partial curl divergence gradient limit differential matrix";
    labs.data.tags = "scatter plot confidence interval hypothesis testing correlation matrix histogram";
    labs["cs-7"].tags = "newton bisection";
    labs["cs-6"].tags = "sets relations combinatorics permutations combinations";
    // Specific bilingual cues for every new lab, in the same order as its model registry.
    const cues = {
      walk: [
        "Follow each next pointer. The last node has no successor.|ہر نوڈ کے اگلے پتے کو دیکھیں۔ آخری نوڈ کے بعد کوئی نوڈ نہیں ہوتا۔",
        "Every forward link has a matching backward link. Remove a middle node and check both neighbors.|درمیانی نوڈ نکال کر دونوں طرف کے روابط دیکھیں۔",
        "The last node points back to the head. Stop traversing once the head is reached again.|آخری نوڈ کا ربط پہلے نوڈ سے ہے۔ دوبارہ پہلے نوڈ پر پہنچ کر رک جائیں۔",
        "Smaller keys go left and larger keys go right. Deleting a two-child node uses its in-order successor.|چھوٹی قدر بائیں اور بڑی دائیں جاتی ہے۔ دو بچوں والے نوڈ کے لیے دائیں حصے کی کم ترین قدر دیکھیں۔",
        "When the left and right subtree heights differ by more than one, rotate to restore balance. Try 30 10 20.|دونوں حصوں کی اونچائی کا فرق ایک سے بڑھ جائے تو درخت کو گردش دے کر متوازن کریں۔",
        "The minimum stays at the root. After removal, move the smaller child up.|کم ترین قدر جڑ پر ہوتی ہے۔ اسے نکالنے کے بعد چھوٹے بچے کو اوپر لائیں۔",
        "The maximum stays at the root. Check the parent after every insertion.|سب سے بڑی قدر جڑ پر رہتی ہے۔ ہر اندراج کے بعد والد نوڈ کو دیکھیں۔",
        "Larger values have higher priority. Predict the first item extracted.|بڑی قدر کو زیادہ ترجیح دیں۔ اندازہ لگائیں کون سا عنصر پہلے نکلے گا۔",
        "Expand the connected tree by its cheapest outgoing edge. Compare with Kruskal.|موجودہ درخت سے باہر جانے والی سب سے کم قیمت کی شاخ چنیں۔",
        "Consider edges in ascending cost and reject cycles.|شاخیں کم قیمت سے شروع کریں۔ جو شاخ چکر بناتی ہو اسے چھوڑ دیں۔",
        "Relax every directed edge. Try a negative B to C weight and observe how downstream distances change.|ہر شاخ سے کم فاصلہ تلاش کریں۔ منفی وزن دے کر باقی فاصلے دیکھیں۔",
        "Push calls until the base case, then multiply while unwinding the stack.|بنیادی حالت تک کالیں جمع کریں، پھر واپس آتے وقت ضرب دیں۔",
        "Store earlier Fibonacci numbers to avoid recomputing them.|پچھلی دو قدروں کو محفوظ کر کے ان کا مجموعہ نکالیں۔",
        "Compare skipping an item with taking it once. Each row permits one new item.|ہر چیز کو ایک بار لینے یا چھوڑنے کے فائدے کا موازنہ کریں۔",
        "A match extends the diagonal by one. Otherwise keep the longer neighboring subsequence.|حروف ایک جیسے ہوں تو ترچھی قدر میں ایک بڑھائیں۔ ورنہ بڑی قریبی قدر رکھیں۔",
        "One queen per row. Reject a shared column or diagonal.|ایک قطار میں ایک وزیر رکھیں۔ ایک کالم یا ترچھی لکیر پر دو وزیر نہ رکھیں۔",
        "Try an unvisited neighbor. Undo the move when the branch has no exit.|نیا راستہ آزمائیں۔ راستہ بند ہو تو ایک قدم پیچھے آئیں۔",
        "Use digits 1–4 once in every row, column and 2 × 2 box.|ہر قطار، کالم اور چھوٹے خانے میں ایک سے چار تک ہر عدد صرف ایک بار لکھیں۔",
        "Two pointers can refer to one object. In C++, freeing it invalidates both aliases. Python and JavaScript manage storage automatically.|دو اشارے ایک ہی جگہ کو ظاہر کر سکتے ہیں۔ جگہ خالی ہونے کے بعد پرانا پتہ استعمال نہ کریں۔",
        "The vertical axis is logarithmic. Compare how doubling n changes each cost.|عمودی محور لوگارتھمی ہے۔ ان پٹ دوگنا کرنے سے کام کتنا بڑھتا ہے؟",
        "Neighboring out-of-order values swap. Each complete pass fixes one more maximum.|ساتھ والی غلط ترتیب کی قدریں بدلیں۔ ہر چکر ایک بڑی قدر کو درست جگہ پہنچاتا ہے۔",
      ],
      physics: [
        "ہوا کی مزاحمت کے بغیر تیس اور ساٹھ درجے پر افقی فاصلہ دیکھیں۔",
        "لچک دار تصادم میں معیار حرکت اور حرکی توانائی محفوظ رہتے ہیں۔",
        "چھوٹے زاویے پر دورانیہ لمبائی اور کشش ثقل سے بدلتا ہے۔",
        "مدار کا رداس بڑھائیں اور سال کی مدت دیکھیں۔",
        "رگڑ بڑھانے سے رکنے کا فاصلہ کم ہوتا ہے۔",
        "مرکز کمیت بھاری جسم کے قریب ہوتا ہے۔",
        "ایک زمانی مستقل کے بعد وولٹیج آخری قدر کے تقریباً تریسٹھ فیصد تک پہنچتا ہے۔",
        "مزاحمتیں سلسلہ وار اور متوازی لگا کر کل رو دیکھیں۔",
        "مقناطیس سے دور محوری میدان کم ہوتا ہے۔",
        "مقناطیسی بہاؤ میں تبدیلی سے برقی قوت پیدا ہوتی ہے۔",
        "جوڑ پر آنے والی رو دونوں شاخوں کی رو کے مجموعے کے برابر ہے۔",
        "فوٹون کی توانائی کافی ہو تو الیکٹران نکل سکتا ہے۔",
        "دونوں شگافوں کا فاصلہ بڑھا کر روشن دھاریوں کا درمیانی فاصلہ دیکھیں۔",
        "ایک ایک ذرے سے وقت کے ساتھ تداخل کا نقشہ بنتا ہے۔",
        "روشنی کی رفتار کے قریب متحرک گھڑی کا وقت دیکھیں۔",
        "الیکٹران کم توانائی کی سطح پر آتے ہوئے فوٹون خارج کرتا ہے۔",
        "ہر نصف عمر کے بعد متوقع تعداد آدھی رہ جاتی ہے۔",
      ],
      ml: [
        "پوشیدہ نوڈز بڑھا کر درجہ بندی کی حد دیکھیں۔",
        "سیدھی حد ڈیٹا کو دو گروہوں میں بانٹتی ہے۔",
        "ہر نقطہ قریبی مرکز کو دیں، پھر نئی اوسط لیں۔",
        "درخت کی گہرائی بدل کر فیصلے کا موازنہ کریں۔",
        "قریب ترین پڑوسیوں کی اکثریت سے درجہ منتخب کریں۔",
        "منفی ان پٹ پر مختلف فنکشن دیکھیں۔",
        "آخری غلطی کی مدد سے پچھلے وزن درست کریں۔",
        "تربیتی اور نئے ڈیٹا کی غلطی کا موازنہ کریں۔",
        "اوسط مربعی غلطی کو کم کرنے کے لیے ڈھلوان کی مخالف سمت چلیں۔",
      ],
      prob: [
        "دائرے میں آنے والے نقطوں کا تناسب چار سے ضرب دیں۔",
        "زیادہ پاسوں کی اوسط ساڑھے تین کے قریب آتی ہے۔",
        "تجربات بڑھا کر سکہ اور پاسے کے نتائج دیکھیں۔",
        "دونوں منحنی خطوط کے نیچے رقبہ ایک ہے۔",
        "ایک راستے کے امکانات کو ضرب دیں۔ مختلف راستوں کو جمع کریں۔",
      ],
      cs: [
        "دو گیٹ ملا کر تمام ممکنہ ان پٹ دیکھیں۔",
        "ایک عدد کو مختلف بنیادوں میں لکھیں۔",
        "ایک ہی جدول کو سادہ منطقی عبارت میں لکھیں۔",
        "قریبی خانوں میں صرف ایک بٹ کا فرق ہوتا ہے۔",
        "ہدایات کو پڑھنے، سمجھنے اور چلانے کے مراحل دیکھیں۔",
        "سیگمنٹ کو سولہ سے ضرب دے کر آفسیٹ جمع کریں۔",
        "اشتراک میں صرف مشترک عناصر رہتے ہیں۔",
        "وقفے کو نصف کرتے جائیں یا مماس سے اگلا تخمینہ نکالیں۔",
      ],
    };
    for (const [prefix, list] of Object.entries(cues))
      list.forEach((cue, i) => {
        let l = labs[prefix + "-" + i],
          parts = cue.split("|");
        l.ur = parts.at(-1);
        if (parts.length === 2) l.guide = parts[0];
      });

    globalThis.MV20?.attach({
      labs,
      reg,
      graphGroup,
      read,
      write,
      toast,
      esc,
      btn,
      ic,
      tool,
      go: go14,
      plot: plot14,
      pop,
      download: download14,
      tree,
      math14,
      der,
      fn14,
      vars,
      draw: draw14,
      snapshot,
      ui,
      state: () => ({ key, v, lab, lite, lang }),
    });
    init();
    if (
      document.currentScript?.src &&
      "serviceWorker" in navigator &&
      /^https?:$/.test(location.protocol)
    )
      navigator.serviceWorker.register("./sw.js").catch(() => {});
  })();
