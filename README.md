# MathVerse 6.0

Explore calculus, physics, linear algebra, and data structures and algorithms (DSA) in **30 interactive labs**. Change a parameter, predict the result, and watch the graph. Open **Learn** for a short explanation, a worked example and a practice question with feedback. Switch between **English** and **اردو** in any lesson. Menus, live measurements and step descriptions use English.

## Start in a minute

Download the repository as a ZIP and extract it. Open [docs/index.html](docs/index.html) in a modern browser. Keep the other files in the same folders. There is no build step, subscription, login, server, external font service or API key.

To make one portable classroom file, run `node tools/offline.cjs` from the repository root. This optional command writes `MathVerse-v6-Offline.html` with the code, icons, fonts and font notices embedded. Rebuild it after changing the app.

For public hosting, follow [Publish from GitHub to Vercel](PUBLISH.md). For student activities, see the [classroom worksheet](WORKSHEET.md).

## Course map

| Course | Interactive labs | Try this |
| --- | --- | --- |
| Calculus I | Limits, derivatives and integrals, Riemann sums | Approach a missing point, move a tangent and compare rectangle rules. |
| Calculus II | Taylor series, differential equations, Fourier series | Compare Euler steps with exact solutions or draw a star with rotating vectors. |
| Calculus III | 3D graphing, tangent planes, double and triple integrals, vector fields, line integrals, gradient descent | Rotate a surface, inspect its slopes, measure volume and follow a helix. |
| Physics | Mass and spring, waves, circular motion, DC circuits, electric fields, magnetic field, refraction, thin lenses | Find a critical angle, compare currents or trace light through a lens. |
| Algebra & more | Dot product, matrices, eigenvectors, fractals | Find an invariant direction or explore the Mandelbrot boundary. |
| DSA | Sorting, searching, graph traversal, stacks and queues, tree traversal | Step through a merge, follow a search or compare two visit orders. |

These labs cover selected topics. Course sequences vary by university.

## What changed in versions 2 through 6

This download includes all five groups of additions in one version.

- **2.0** adds first-order differential equations with slope fields and Euler estimates, and triple integrals over a cube with three density models.
- **3.0** adds series and parallel circuits, point-charge fields, an ideal long wire, refraction, total internal reflection and thin lenses.
- **4.0** adds vector projections, real eigenvectors and planar vector fields with tracers, divergence and curl.
- **5.0** adds four sorting methods, linear and binary search, BFS and DFS, a stack and queue, and four binary tree traversals. Array indices start at zero.
- **6.0** adds right-to-left Urdu lessons, exercises, examples, quizzes and feedback in every lab. Choosing a language does not reset solved topics.

## Controls

- Choose a course, then a lab. On phones, swipe the course bar horizontally. The progress counter also lists every lab.
- In the 3D graphing lab, try `sin(x) * cos(y)` or `(x^2 - y^2) / 12` and press Enter. Trigonometry uses radians. Click a point for approximate coordinates.
- On graphs with zoom controls, drag to pan or rotate. Use the mouse wheel, pinch or zoom buttons to enlarge it. Select the home icon to restore the view, or **Reset** to restore all controls for the current lab.
- Use **Play**, the speed selector or a time slider where available. Press **F** for focus mode, **Esc** to exit and the camera button to export a PNG. When a graph is focused, use the arrow keys to move the view and Space to play or pause.
- In Sorting, enter 2–12 integers between 1 and 99 and press **Apply**. Repeated numbers work. Changing the algorithm keeps the original array. In DSA, use **Previous**, **Next step** or the step slider.
- Share the browser address after selecting a lab. For example, append `#double-integrals` or `#waves` to the published home address. A link identifies the topic. Custom formulas and slider values are session-only.
- Solve a question in **Learn**. Completed lesson IDs stay in this browser under `mathverse.completed.v1`. The language preference uses `mathverse.language.v1`. Clearing site data removes them. Storage may be temporary when opening a local file or using private browsing. The app does not transmit answers or load analytics.

## What the numbers mean

All dynamic calculations run locally with JavaScript numbers. The graphs use a custom Canvas renderer. A height field is sampled on a finite grid, so narrow features and discontinuities can be missed. The vertical scale can change between surfaces. Use the numerical readouts to compare values. The line integral uses 1,000 midpoint samples, the double integral compares midpoint boxes with an analytic integral, and the Fourier display uses a finite set of sampled coefficients. Fractals have finite iteration and zoom limits. Springs are undamped. Standing waves assume equal amplitudes and opposite propagation directions. Circular-motion vectors illustrate direction, with magnitudes shown in the controls.

The triple integral uses horizontal midpoint slices, including partial fills. Euler estimates interpolate linearly between steps. The circuit models have ideal sources and resistors. Moving dots indicate direction, without a physical time scale. Light diagrams use geometric optics and a thin-lens approximation. The electric field excludes the positions of the point charges. Field arrows may be shortened for readability. The stack and queue open at step 3 with the same input, so you can predict the first removal. Drag to step 0 to begin empty.

## Source and verification

| File | Purpose |
| --- | --- |
| `docs/index.html`, `docs/style.css` | App structure and responsive layout |
| `docs/math.js`, `docs/models.js`, `docs/extended-models.js` | Formula parser, mathematical functions, course map and physics models and algorithm traces |
| `docs/app.js` | Shared controls, view state, keyboard and animation loop |
| `docs/study.js`, `docs/new-lessons.js`, `docs/urdu.js` | Course navigation, theory, worked examples, quizzes and progress |
| `docs/render.js`, `docs/labs.js`, `docs/extended-labs.js` | Graph projection, shading, drawings and lab controls |
| `tests/math.test.cjs`, `tests/render.test.cjs` | Model checks, content checks and simulated Canvas render tests |
| `tools/offline.cjs`, `vercel.json` | Standalone HTML exporter and static hosting configuration |

For development, use a current Node.js installation to run `node --test` in the repository root. No package installation is needed. Read [CONTRIBUTING.md](CONTRIBUTING.md) for the manual checks.

## Credits

MathVerse is an educational project by ClickLytics. Inter, Space Grotesk and Noto Naskh Arabic are distributed with their SIL Open Font Licenses in [docs/fonts](docs/fonts). The font licenses apply to the font assets. No separate reuse license has been specified for the application code or lesson content.
