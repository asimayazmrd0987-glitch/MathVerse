# MathVerse 14

A local-first workspace for visual mathematics, science and computing. Open `docs/index.html` in a modern browser or publish the entire `docs` directory. The app runs without npm packages, a login, a database or an external API. The version number groups the 8–14 roadmap into one release.

**Updating a live website?** Start with [PUBLISH.md](PUBLISH.md). The source is based on the v7 archive. Compare with any changes made separately since then. The GitHub ZIP and classroom HTML are separate deliverables.

## First five minutes

1. Replace the equation in Graph studio and press Enter. Drag in 3D, zoom, or change a parameter by typing its value.
2. Choose a projection for contours or a slice. The highlighted slice uses the selected coordinate. The other contour levels are references.
3. Press Ctrl + K (or ⌘ K) and search for a topic. On smaller screens use the menu button to see courses.
4. Open Learn alongside a new visualization. For a foundation lab use its own Learn button for the full bilingual lesson, worked example and quiz.
5. Save the experiment with the bookmark icon. The book icon opens the lesson and a separate topic bookmark. Export a diagram, or use print to save as PDF.

| Experiment | Input |
| --- | --- |
| Complete sphere | `x²+y²+z²=25` |
| Distort a wave | `z=a sin(bx)cos(cy)` |
| Curve crossings | `y=x²-2; y=sin(x)` |
| Surface intersection | `z=x²-y²; z=2` |
| Helix | `x=cos(t); y=sin(t); z=t/4` |
| Polar flower | `r=3cos(5θ)` |
| Evaluate a saddle | `f(x,y)=x²-y²`, then x = 2 and y = 3 gives −5 |
| Open the integration solver | `∫ x²+3x dx`, then set bounds 0 and 2 |

Use radians and parentheses. Variables are x, y and z. Parameter t also accepts θ. The sliders are a, b and c. Use pi or π, e, arithmetic, powers (^ or **), sqrt, cbrt, abs, exp, log, ln, log10, sin, cos, tan, asin, acos, atan, sinh, cosh and tanh. Use explicit multiplication to resolve ambiguous input. Each expression has a 180-character limit, with a 540-character bar and up to four layers. Separate parametric coordinates with semicolons in x, y, z order.

## What is included

There are **106 screens** including 40 original interactive labs, 63 new tools and visualizations, and three learning pages.

| Area | Tools |
| --- | --- |
| 8 • Graph studio | Explicit curves, level sets, implicit surfaces, polar and parametric shapes, layers, intersections, coordinate slices, contours, typed evaluation, live parameters, palettes, mesh styles and mathematical keyboard |
| 9 • Step solver | Differentiation, partials, limits, definite single, double and triple integrals, gradient, curl, divergence, exponential differential equations and 2 × 2 determinant and inverse |
| 10 • Algorithms | Three linked lists, BST, AVL, min and max heap, priority queue, Prim, Kruskal, Bellman–Ford, recursion, Fibonacci, knapsack, LCS, queens, maze, mini Sudoku, pointers, asymptotic growth and bubble sort |
| 11 • Physics | Projectile, collisions, pendulum, orbit, friction, center of mass, RC charging, configurable resistor networks, magnetic lines, induction, Kirchhoff, photoelectric effect, double slit, particle detections, relativity, hydrogen levels and decay |
| 12 • Statistics | Numeric CSVs, automatic charts, scatter, histogram, heatmap, correlations, mean confidence intervals, hypothesis testing, π sampling, central limit theorem, coins, dice, distribution comparison and probability trees |
| 12 • Machine learning | Neural network, logistic regression, k-means, decision tree, k-nearest neighbors, activation functions, backpropagation, polynomial fitting and linear gradient descent |
| 13 • Study | My learning, daily challenge, bookmarks, local experiments, streaks, revision, timed exams, achievements, notebook, notes download, feedback drafts, search and display settings |
| 14 • Computing | Gate composition, base conversion, truth tables, simplification, K-map, educational CPU, addressing, sets and relations, permutations and combinations, Newton and bisection |

The original labs include Calculus I–III, Green’s, Stokes’ and divergence theorems, Fourier series, gradient descent, matrix transforms, physics, data structures, sorting, probability and regression. Original route names and progress IDs remain intact.

## What the models mean

- Plots are sampled numerical approximations. The explicit 3D view rescales height for readability. Marching squares and tetrahedra approximate zero sets. Domain gaps, singularities, small components or tangencies can be missed. Use well-scaled equations and verify numerical readings. Curves use the first explicit layer as the crossing reference. Gold surface intersections compare the first explicit height function with subsequent ones. Intersection finding for arbitrary pairs of implicit surfaces is outside this release.
- The solver uses local expression trees and a limited rule set. Enter expressions directly in its controls. For integration use expanded sums of monomials with nonnegative integer powers and constant factors, or simple sin(x), cos(x), exp(x) terms. Multiple integrals use rectangular bounds in x, y, z order. The limit tool samples both sides. The ODE model solves y′ = ky with y(0) given. The solver does not establish continuity, convergence or every domain restriction. A sampled limit is evidence, not a proof. Check singularities separately.
- The algorithms run built-in deterministic traces with synchronized illustrative C++, Python and JavaScript snippets. Some lines use abstract helper calls. No arbitrary code is compiled or executed. Graph and backtracking exercises use example layouts. The CPU models a small 8-bit accumulator with its own six-instruction language. The memory exercise separately demonstrates 8086-style addressing.
- Physics labs use idealized models and illustrative scales. Circuit builder supports 1–5 series or parallel resistors. Kirchhoff uses a series resistor feeding two branches. The atom exercise shows hydrogen energy transitions. Probability experiments use seeded pseudorandom sampling. The CSV importer supports header rows and simple comma, tab or semicolon delimited numeric data up to 12 KB, 1,000 rows and 12 columns. The mean test assumes known population σ. ML examples train small models locally on teaching datasets. Training accuracy does not measure out-of-sample performance.
- Full bilingual lessons and the review bank cover the original 40 topics. New tools have shorter English and Urdu guidance. Controls and code steps use English. Exams and streaks track submitted sets. The language and progress are local to the browser. No cloud account sync is included.
- PNG and SVG export cover the diagram. Original Canvas labs embed the raster image in an SVG wrapper. Use the print dialog for PDFs. Feedback opens a draft or downloads a local report. No report is transmitted automatically. See PUBLISH.md for the optional public recipient.

## Local data

Storage is browser- and origin-specific, and may be temporary or disabled in private browsing and local files. Recent formulas, control values in saved experiments, bookmarks, notebook text and scores can persist on the device. Clearing browser site data removes local progress. Save text notes before clearing. Shared links may contain the full inputs, including CSV data. Long links may exceed limits in messaging apps. Offline file links are local to that file path. Never share sensitive data. The installable web version caches public app assets, subject to browser support.

## Development

- Run `node --test` from the repository root with a current Node.js release. See [CONTRIBUTING.md](CONTRIBUTING.md).
- Run `node tools/offline.cjs` to build `MathVerse-v14-Offline.html` with embedded code, fonts, logos and notices.
- Run `python -m http.server 8000 --directory docs` for local HTTP testing.
- `docs/studio.js` contains the workbench, expression tree, solver, new models and study features. Existing classic scripts share their original scope. Keep script order in `index.html`. The static asset list lives in `docs/sw.js`.
- Try the [classroom worksheet](WORKSHEET.md).

MathVerse is an educational project by ClickLytics. Inter, Space Grotesk and Noto Naskh Arabic include their SIL Open Font Licenses in [docs/fonts](docs/fonts). The font licenses apply to the font assets. The project owner has not specified a separate code or content license.
