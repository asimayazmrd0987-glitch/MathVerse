# MathVerse 24

Explore math and engineering by changing a model, predicting what happens and checking the numbers. The project includes the original math, physics, algorithms, statistics and machine learning collection, plus 32 engineering experiments across eight departments, an IPv4 networking lab and a hands-on DC circuit laboratory.

**Start here.** Extract the ZIP and open [MathVerse-v24-Offline.html](MathVerse-v24-Offline.html) in a modern browser. Guest study needs no account, installer or network. The optional account and classroom server is described in [PUBLISH.md](PUBLISH.md).

## Start a university course

Open **Course library** in the sidebar or select **Explore courses** on the engineering home page. Search a concept such as *covariance*, filter by **MS**, or open a subject. The first four topics in each study guide focus on undergraduate work. The last two and the applied seminar introduce more advanced analysis. The new course content is in English.

**Try Machine Learning → Scaled dot-product attention.** Change the raw score with the slider and watch how the first attention weight changes. For the independent check, divide the new score by the square root of the key dimension before applying softmax. Type a decimal or a fraction and check your answer. Explain why the scaling matters and compare your argument with the model response.

| Subject | Topics in the study guide | Applied seminar |
| --- | --- | --- |
| Calculus I | Continuity, chain rule, implicit derivatives, optimization, epsilon–delta proofs, fixed points | Certify a sensor reading |
| Calculus II | Integration by parts, partial fractions, improper integrals, geometric tails, uniform convergence, Parseval | Bound filter truncation error |
| Calculus III | Directional derivatives, polar Jacobian, arc length, flux, multipliers, Hessians | Minimize tank cost |
| Physics | Work, rolling, thermodynamics, RC transients, normal modes, quantum wells | Estimate damping from measured peaks |
| Algebra | Roots, elimination, rank and nullity, projection, SVD, regularization | Diagnose an unstable inverse |
| Algorithms | Recurrences, amortization, critical paths, network flow, approximation, randomized quicksort | Prove a routing bottleneck |
| Probability & Statistics | Covariance, Poisson processes, confidence intervals, Bayesian updating, Fisher information, Markov chains | Interpret repeated screenings |
| Machine Learning | F1, cross-entropy, leakage, PCA, attention, ensemble variance | Select a deployment threshold |
| Computer Science | Cache time, CPU scheduling, joins, bandwidth, quorum overlap, queues | Budget service latency |

### Practice and teaching

- Each lesson contains a worked example, a nine-sample chart, a numerical question and an open reasoning prompt. Use **Related lab** to connect the topic to an existing visualization. Some related labs demonstrate a prerequisite.
- Use a decimal point, decimal comma or simple fraction. The absolute tolerance is 0.0005. **Show solution** or moving the example to the current question input before passing records guided work. **New case** gives a different input and answer. Use **Review** to revisit guided and incorrect checks.
- The course progress count reflects successful independent numerical checks. It is separate from the original 40 foundation questions and engineering levels. Reasoning prompts and seminars are self-assessed. A check is not an academic grade.
- Bookmark topics and keep a 1,200-character reasoning note per lesson. Local storage is scoped to the current profile. Course data is included in **Account & backups**. Export before changing browser, device, or offline file location. Shared links exclude personal answers and notes.
- Each study guide offers a printable problem set and a separate solution key. The project ZIP also contains them in [Course-materials](Course-materials/). Open an HTML sheet and use your browser’s Print option. Share only the problem file for independent work. Answer keys are public study materials.
- Use `#courses` for the library, `#course-ml` for Machine Learning or `#topic-attention` for a specific lesson. Course links work in the hosted and standalone editions.

## Engineering and classroom tools

- **Try a five-minute circuit lesson.** Open Circuit laboratory and expand the exercise above the board. Predict the two currents, explain what changes, and export the answer sheet. The lesson, hints, results and report are available in English, Urdu, Spanish and Arabic.
- **Solve a field challenge.** Each department has one design brief. Change the controls and check the design against its constraints. Open **3D comparison** to rotate the current and pinned models together and read numerical differences.
- **Build a portfolio.** Under Observations, write a reflection and select **Save to portfolio**. Reopen the exact parameters or export your collection as printable HTML. The journal supports 80 snapshots. The portfolio shows the inputs, model outputs and your reflection. Use a lab report to include experimental readings.
- **Return for review.** Learning path schedules independent answers for revision after 1, 3, 7, 14 and 30 days. Guided and missed attempts return immediately. The list updates inside the app. There are no push notifications.
- **Use the tutor.** Request a relationship hint or a worked example with the current parameters. The offline coach uses authored explanations and calculations. The optional live tutor requires an account and a server-side OpenAI API key.
- **Share an exercise.** Teachers can prepare worksheets offline and publish assignments with the optional server. There are 32 standard labs plus a mixed DC circuit with S1 open and an IPv4 subnet planning task. A student can load a task online, work offline and resume the most recent draft from Classroom on the same profile. Submit explicitly when reconnected.

## Try the circuit laboratory

Choose **Open circuit lab**. The initial circuit sends 40 mA through R1. Select S1, press **Open switch** and check R1 again. Why did the current fall by 10 mA?

Follow the [worked experiments](CIRCUITS.md) to connect a battery, change resistance, use the multimeter and solve Kirchhoff’s laws. Try all six examples, including an unbalanced bridge. Save a circuit as JSON, export branch readings as CSV or download a printable lab report. The new model covers ideal steady-state DC networks. The solver lives in docs/dc.js and the interactive board in docs/circuit-lab.js.

## Try a civil engineering design problem

Can a beam bend by 22.5 mm under the default load? Open **Civil engineering → Beam bending**. Reset the parameters and choose **Deflection** as the observed measurement.

1. Check the chart. **Change** should be Span and **Observe** should be Deflection. The default load is 1,000 N and the rigidity is 200 kN·m².
2. Check **Worked steps**. The 4 m span bends about 6.67 mm. Use **Pin current trial**.
3. Open **Find a target**, type `22.5` or `22,5` and select **Apply setting**. The span becomes 6 m.
4. Look at **Compare**. The span increased by 50% and deflection increased by 237.5%. The cubic term in the formula explains the difference. The support reactions stay fixed.
5. Choose **Measurements**. Try the sample or paste a span and deflection on each line, such as `4,7` and `6,22`. Crosses mark the readings. Compare the signed errors with the model.
6. Write a conclusion and choose **Lab report**. Open the downloaded HTML and print it to PDF if needed.

## What the tools do

| Tool | How to use it |
| --- | --- |
| Live experiment | Select any input and output. Move the graph slider with the keyboard, tap the graph or press Play. The other two inputs stay fixed. |
| Worked steps | Check the numeric substitution for each output, predict the direction of a change, then try it. Open the question below for a conceptual explanation. |
| Find a target | The solver checks each legal slider setting. It distinguishes matches, nearby settings, out-of-range values and flat responses. It chooses the nearest input when several settings tie. |
| Compare | Pin one setup to compare every input and output. For a longer record, save up to 12 trials per lab with **Record trial**. |
| Measurements | Paste up to 200 pairs without headings. Separate columns with tabs or commas, or use semicolons for decimal commas. The first column uses the selected input unit and the second uses the selected output unit. |
| IPv4 subnetting | Enter an address and prefix. Work through the binary mask, check a second address, allocate LANs by group size, export a plan or practise a random problem. |

**Draft recovery.** Pinned trials and pasted readings are saved per lab when browser storage works. Each input and output pair keeps its own readings. On storage failure keep the page open and export first. A lab report includes the current pair's valid readings and any active comparison. Export the full sweep or the residuals for a spreadsheet. Use the sample button only for demonstration. Saved lab links contain parameters and selected axes. Measurements and pins stay out of share links. Personal backups and optional manual sync include them.

These simplified models support coursework. Use validated tools and appropriate professional review for construction, equipment or safety decisions.

## Departments

| Department | Interactive experiments |
| --- | --- |
| Electrical | RC low-pass filter, AC impedance, oscilloscope, ideal transformer |
| Mechanical | Gear train, torque and leverage, engine displacement, Carnot thermodynamics |
| Civil | Beam bending, bridge loading, triangular truss, axial stress |
| Computer | CPU performance, cache memory, digital full adder, bus bandwidth |
| Aerospace | Wing lift, drag, circular orbit, glide range |
| Mathematics | Multivariable surface, differential equations, numerical integration, vector projection |
| AI and machine learning | Neural activation, gradient descent, linear model training, classification metrics |
| Robotics | Robotic arm, ultrasonic sensor, differential drive, feedback control |

Drag or use arrow keys with the 3D view focused. Zoom with a pinch, the mouse wheel or the plus and minus buttons. The viewing angle does not change the physics. **Play** sweeps the selected input. The chart initially uses the first input and reading unless a shortcut or saved link selects another pair. The table provides a text alternative. The model illustrations are schematic and some represent a device whose geometry stays fixed while its operating values change.

**Learning path** remembers the selected department and the levels completed in this browser. Each lab has three parameterized levels, for 96 level checks in total. The advanced prompt checks both a number and a prediction about a second setting. A written explanation is saved for human review. Nonzero answers allow a 0.5% tolerance and a zero answer allows 1e−10. A first correct attempt without help earns independent practice credit. Using a hint, opening the tutor, matching the question in the model or retrying a wrong answer makes the attempt guided. A fresh question can earn credit. Older completion records are kept separate. Practice is self-directed and unsupervised. The latest advanced reflection goes into the report. Use the separate **Practice & exams** area for the 40 foundation questions, timed attempts and revision. Use **Formula sheets** to browse, download or print equations and assumptions by department.

## Calculator and mathematical keyboard

Open **Calculator** with the toolbar, menu or Alt+C. Enter a number, paste an expression or use the touch keys. Click **Calculate** or press Enter.

| Mode | Try it |
| --- | --- |
| Basic | Enter 2+3×4 to get 14. Try 5!, 25%, fractions, Ans, M+ and MR. |
| Scientific | Choose DEG and evaluate sin(30). Choose RAD and evaluate sin(π/6). Both give 0.5. |
| Calculus | Enter x^3+5 and select Integral with bounds 0 and 2. The result is approximately 14. Sum uses x as the integer index. |
| Engineering | Enter 3+4i in Polar mode for magnitude 5. In Rectangular mode enter 1 kΩ × 1 µF for 1 ms. |
| Matrix | Choose 2 × 2 or 3 × 3. Set each cell and find an inverse, determinant, transpose or trace. Select Solve Ax = b to supply a right-hand side. |
| Units | Choose a dimension and a pair of units. Convert time, pressure, temperature, electrical units, force, energy and more. |

Use the **keyboard** icon in the Graph Studio equation bar to edit an expression, including a focused Step Solver field or a notebook entry. The keyboard includes digits, variables, fractions, roots, powers, Greek symbols, SI units, undo, redo and cursor movement. Select the calculus tab to carry an expression into an integral, partial, limit or summation. Use the notebook for free-form notation. The graph grammar accepts x, y, z, t, θ, a, b, c, π, e and supported real functions. A Greek letter or engineering unit can be useful in a note even if the graph parser does not interpret it.

- Graph and Solver require radians. Use * for explicit multiplication and ^ for powers. Scientific numbers such as 1e-3 are supported. Write 2*e for twice Euler’s constant.
- Calculator decimal commas are accepted for a single scalar. Use a decimal point in graph, solver and CSV expressions, where a comma can separate components.
- The calculator uses numerical quadrature for definite integrals and sampling for limits. These assume regular inputs. Domain checks cannot detect every pole or discontinuity. Step Solver provides symbolic steps only for supported expressions.
- **Graph** and **Solve** transfer graphable scalar expressions. **Notes** copies a calculated result with its input. Complex values, matrices and physical quantities may need conversion before plotting. History stores up to 25 results locally.

## Graph Studio

Type x^2+y^2+z^2=25 and press Enter. Choose **Slice at z** and set the plane to 3. Set Evaluate x to 4 and Evaluate y to 0. The point (4, 0, 3) lies on the sphere, so the residual should be zero. Move the plane or try another axis. The controlled coordinate stays on that plane. Choose **Equal units** for a 1:1:1 axis scale. Saved Studio views carry zoom.

Find a topic with Ctrl+K or Command+K. Visit [the classroom worksheet](WORKSHEET.md) for more guided activities.

## Data and languages

**Account separation.** Guest work and signed-in work use distinct storage areas. When registering, you can explicitly copy personal guest work. Personal work stays on that device after sign-out, hidden from other accounts in the UI. This is local storage, without encryption. On a school computer, open a private window and choose **Account & backups → Start disposable session** before working. Export work before signing in, signing out or clearing a disposable session. Close all private windows when done.

Local storage is scoped to a browser profile and origin. Work in a file, on localhost and on a hosted site can be separate. In **Account & backups**, download JSON before moving to another device or changing the URL. Restore only your own backup. Restoring replaces the local study data. Saved experiments may include datasets. Protect exported files. Shared CSV lab links use sample data unless you choose to include the dataset. A link to a local file is not portable across devices.

English, Urdu, Spanish and Arabic are available for core navigation. Urdu and Arabic support right-to-left navigation. The original 40 lessons have English and Urdu explanations. The entire guided DC exercise supports all four languages. Many detailed technical explanations, challenge briefs and controls are still in English.

## Code and verification

- The static site is in [docs](docs/). The numerical models live in engineering.js. The new calculations, displays and networking exercises live in experiments.js, workbench.js and subnets.js. See [the release review](REVIEW.md) for coverage and limits.
- Node.js 24 or later can run the optional server and tests. Runtime libraries are bundled or built into Node. Run `npm test` for the Node suite. Run `node tools/offline.cjs` to regenerate the standalone file after changes.
- [Testing notes](TESTING.md) cover browser checks and known limits. [Contributor notes](CONTRIBUTING.md) explain how to add labs.
- The original MathVerse project credits ClickLytics. The bundled math.js 15.3.0 distribution includes [Apache 2.0 terms](docs/vendor/math-LICENSE.txt), the [notice](docs/vendor/math-NOTICE.txt) and [third-party notices](docs/vendor/math.js.LICENSE.txt). Font licenses are under [docs/fonts](docs/fonts/).

MathVerse is a teaching aid. Use a qualified engineering workflow to validate designs, materials, structures, circuits and other real-world systems.
