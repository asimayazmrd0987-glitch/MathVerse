const { test } = require("node:test"),
  assert = require("node:assert/strict");
const vm = require("node:vm"),
  fs = require("node:fs"),
  path = require("node:path");
const read = (f) => fs.readFileSync(path.join(__dirname, "..", "docs", f), "utf8");
const sandbox = vm.createContext({
  document: { querySelector() {} },
  $() {
    return { addEventListener() {} };
  },
  attr: String,
  paths: {},
  structuredClone,
  setInterval() {},
  navigator: {},
  console,
  Date,
  names: [
    "3D Graphing",
    "Derivatives",
    "Gradient Descent",
    "Line Integrals",
    "Fourier",
    "Fractals",
    "Matrices",
  ],
  language: "en",
});
for (const file of [
  "math",
  "models",
  "extended-models",
  "v7-models",
  "study",
  "new-lessons",
  "urdu",
  "v7-lessons",
])
  vm.runInContext(read(file + ".js"), sandbox);
vm.runInContext("names.push(...additionalLabs.map(t=>t[0]))", sandbox);
// Replace the entry point in the test copy. All model code still runs unchanged.
let code = read("studio.js").replace(
  /\n\s*init\(\);?\s*\n/,
  `
globalThis.api={labs,fn14,tree,der,primitive,splitGraph,isoMesh,csv14,run(id,inputs={}){
 key=id;lab=labs[id];v={...inputs};controls=body14=svg=caption='';metrics=[];actions={};onStep=null;lab.run();
 return {metrics,svg,body14,controls,v}
}};return;
`,
);
vm.runInContext(code, sandbox);
const { labs, fn14, tree, der, primitive, splitGraph, isoMesh, csv14, run } = sandbox.api;
const near = (a, b, eps = 1e-6) => assert.ok(Math.abs(a - b) < eps, a + " vs " + b);
test("Original and new screens are reachable and have bilingual guides", () => {
  assert.equal(Object.keys(labs).length, 106);
  for (const [k, l] of Object.entries(labs)) {
    assert.ok(l.guide && l.ur, k);
    if (!l.run || ["home", "notes", "exam"].includes(k)) continue;
    const { metrics, svg, body14, controls } = run(k);
    assert.ok(svg || body14, k);
    assert.doesNotMatch(
      [svg, body14, controls, JSON.stringify(metrics)].join(""),
      /NaN|undefined|Infinity/,
      k,
    );
  }
});
test("Graph input types and live parameters", () => {
  let q = splitGraph("z=a sin(bx)cos(cy)");
  assert.ok(q.three);
  near(q.rows[0].f({ x: Math.PI / 4, y: 0, a: 2, b: 2, c: 1 }), 2);
  assert.equal(splitGraph("x=cos(t); y=sin(t); z=t/4").param, true);
  assert.equal(splitGraph("r=3cos(5θ)").three, false);
  assert.equal(splitGraph("x²+y²=9").rows[0].type, "implicit");
  assert.equal(splitGraph("z=x²-y²;z=2").rows.length, 2);
  for (let x of ["foo(2)", "z=", "2.3.4", "x+", "sin x", "f(x,y)"]) assert.throws(() => splitGraph(x));
});
test("Sphere polygons follow the radius in both hemispheres", () => {
  const faces = isoMesh((x, y, z) => x * x + y * y + z * z - 25, 6, 16);
  assert.ok(faces.length > 500);
  const pts = faces.flat();
  assert.ok(pts.some((p) => p[2] < -4.8) && pts.some((p) => p[2] > 4.8));
  for (const p of pts) near(Math.hypot(...p), 5, 0.06);
});
test("First derivative and partials check against known values", () => {
  for (const [a, t, x, y, res] of [
    ["x²*y+3y²", "y", 2, 1, 10],
    ["sin(x)*x²", "x", Math.PI / 2, 0, Math.PI],
    ["exp(2x)", "x", 0, 0, 2],
    ["(x+1)/(x-1)", "x", 2, 0, -2],
  ])
    near(fn14(der(tree(a), t))({ x, y }), res);
});
test("Single, double and triple integrals with bounds", () => {
  near(+run("solve").metrics[0][1], 26 / 3);
  near(+run("solve", { op: 0, lox: 2, hix: 0 }).metrics[0][1], -26 / 3);
  near(+run("solve", { op: 4 }).metrics[0][1], 1);
  near(+run("solve", { op: 5 }).metrics[0][1], 0.5);
  assert.throws(() => primitive(tree("sin(x²)"), "x"));
});
test("All solver modes, matrix determinant, curl and divergence", () => {
  for (let op = 0; op <= 10; op++) assert.ok(run("solve", { op }).metrics.length);
  assert.equal(run("solve", { op: 7 }).metrics[0][1], "0, 0, 2");
  assert.equal(run("solve", { op: 8 }).metrics[0][1], "3");
  near(+run("solve", { op: 10 }).metrics[0][1], 10);
});
test("CSV headers, invalid inputs and sample correlation", () => {
  assert.equal(csv14("x,y\n1,2\n2,4").cols[1][1], 4);
  for (let x of ["abc", "1,2\n3,", "x,y\n1,2\n3,z"]) assert.throws(() => csv14(x));
  near(+run("data", { csv: "x,y\n1,2\n2,4\n3,6" }).metrics[3][1], 1);
});
test("Physical quantities match known values", () => {
  near(parseFloat(run("physics-0", { angle: 45, speed: 10, g: 10 }).metrics[0][1]), 10);
  near(parseFloat(run("physics-7", { mode: 1, count: 2, r0: 10, r1: 10 }).metrics[0][1]), 5);
  near(parseFloat(run("physics-16", { time: 10, h: 4, N: 1000 }).metrics[1][1]), 500);
});
test("Data structure endpoints", () => {
  for (let i = 0; i < walkCount(); i++) {
    const { body14, svg } = run("walk-" + i, { frame: 3000 });
    assert.doesNotMatch(body14 + svg, /undefined|NaN/);
    if ([8, 9].includes(i)) assert.match(body14, /Total cost = 10/);
    if ([15, 16, 17].includes(i)) assert.match(body14, /Solved/);
  }
  function walkCount() {
    return Object.keys(labs).filter((k) => k.startsWith("walk-")).length;
  }
});
test("Learning lowers linear regression error", () => {
  let error = (n) => +run("ml-8", { epochs: n }).metrics[0][1];
  assert.ok(error(50) < error(0));
});
test("K-map tautology, accumulator wraparound and bisection", () => {
  assert.equal(run("cs-3", { mask: 255 }).metrics[0][1], "1");
  assert.equal(run("cs-4", { program: "LDI 255\nADD 2\nHLT", step: 8 }).metrics[2][1], 1);
  near(+run("cs-7", { method: 1, steps: 16 }).metrics[0][1], 1.52138, 0.0001);
});
test("Selection counts distinguish order and include the empty choice", () => {
  const count = (r) =>
    run("cs-6", { discreteMode: 1, n: 8, r })
      .metrics.map((pair) => pair[1])
      .join(",");
  assert.equal(count(3), "336,56");
  assert.equal(count(0), "1,1");
});
test("Scientific notation is a number token and Euler e is preserved", () => {
  near(fn14(tree("1e-3"))({}), 0.001);
  near(fn14(tree("2E3"))({}), 2000);
  near(fn14(tree("2*e"))({}), Math.E * 2);
  near(fn14(der(tree("1e-3*x"), "x"))({ x: 3 }), 0.001);
  near(fn14(der(tree("asin(x)"), "x"))({ x: 0 }), 1);
});
test("Bounds, reciprocal integrals and discontinuity reporting", () => {
  near(+run("solve", { op: 0, eq0: "x", lox: 0, hix: 20 }).metrics[0][1], 200);
  near(+run("solve", { op: 0, eq0: "1/x", lox: 1, hix: 2 }).metrics[0][1], Math.LN2);
  assert.throws(() => run("solve", { op: 0, eq0: "1/x", lox: -1, hix: 1 }), /zero/);
});
test("Scale-aware singularity check handles rounding and tiny diagonal matrices", () => {
  let m = (matrix) => run("solve", { op: 10, matrix });
  assert.match(m("0.1,0.3,0.3,0.9").body14, /No inverse/);
  assert.match(m("1,1,1,1.0000000000001").body14, /Ill-conditioned/);
  assert.doesNotMatch(m("0.0000000001,0,0,0.0000000001").body14, /withheld|No inverse/);
});
test("All axis slices use the displayed point when reporting residuals", () => {
  for (let [view, px, py, pz] of [
    [2, 0, 4, 0],
    [3, 4, 0, 0],
    [4, 4, 0, 0],
  ]) {
    const m = run("studio", { expr: "x^2+y^2+z^2=25", view, level: 3, px, py, pz });
    near(+m.metrics[1][1], 0);
  }
});
test("Old bookmarks still identify original labs, including ode and descent", () => {
  require("../docs/engineering.js");
  for (const x of Engineering.labs) assert.equal(Object.hasOwn(labs, x.id), false, x.id);
});
test("Bisection respects scale and rejects undefined endpoints",()=>{
  near(+run("cs-7",{method:1,exprN:"(x-1.25)*1e-12",a:1,b:2,steps:12}).metrics[0][1],1.25);
  assert.throws(()=>run("cs-7",{method:1,exprN:"sqrt(x)-1",a:-2,b:2}),/bracket|finite|domain/i);
});
test("Clustering rejects empty samples and fractional class labels",()=>{
  for(const dots of ["[]","[[0,0,0],[1,1,0.5]]"])assert.throws(()=>run("ml-2",{dots}),/training data/);
});
