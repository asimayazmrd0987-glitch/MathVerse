# MathVerse 24 release review

V24 builds on V23. The engineering home screen and prior lab URLs are retained. A course library, nine study guides and 54 topic pages bring the route count to 211. See README.md for the course map.

| Issue | Change |
| --- | --- |
| Sparse course outlines and scattered labs | Add subject guides, MS filters, adjustable examples, reasoning prompts, lab links and nine seminar problems. |
| Revision required manually locating previous mistakes | Add course bookmarks, guided attempt tracking, a review filter, notes and profile-aware backups. |
| Bisection could accept the midpoint solely because a function had very small scale | Preserve opposite endpoint signs without multiplying residuals, reject nonfinite endpoints and keep bisecting unless a zero is reached or the requested steps finish. |
| Normal probabilities were forced to zero at nine standard deviations | Compute small tails directly and use symmetry for upper intervals. Floating-point range and display precision still apply. |
| Empty or malformed training samples and too many clusters | Require at least two points with binary labels. Limit the cluster count by sample size. |
| Timed quiz input could land between expiry and the display refresh | Check the clock on answer selection, guard repeat grading and use local calendar dates for daily study. |
| A slow CSV import could change the next screen | Ignore file reads after navigation and report read errors. |

The new content supports undergraduate practice and selected MS extensions. Instructors should review the methods, assumptions and examples before adopting them in a graded syllabus. No automated test evaluates the quality of a student's written proof.

## V23 release history

This project is based on the supplied V22 application. All original routes are retained. The internal file name platform22.js stays in place for continuity. The two new routes are #missions and #portfolio.

| Finding from V22 | Change in V23 | How to check |
| --- | --- | --- |
| Oscillatory integrals could alias on two regular grids | Composite Gauss–Legendre quadrature with independent panel counts, bounded refinement, domain sampling and explicit uncertainty | Integrate cos(3200*pi*x) and sin(1600*pi*x)^2 from 0 to 1. Expect approximately 0 and 0.5 |
| A scaled determinant could silently become zero | Calculate determinants with decimal guard digits and separate the inverse conditioning check | Use diag(100000000,1,1). Expect 100000000 |
| Reading a model result earned independent credit | Store guided work separately and offer a fresh question. Advanced practice requires a second, directional prediction | Try an incorrect answer in Beam bending, then copy the revealed reading |
| Oscilloscope RMS never varied | Intermediate tasks now vary peak voltage | Try New question twice |
| Pasted readings and comparisons vanished | Save pins by model and drafts by input and output pair. Include them in backups | Leave a lab, return and select Measurements |
| Shared computers retained the previous learner’s workspace | Separate guest and signed-in profiles, add disposable sessions, include an upload preview and notify other signed-in tabs of logout | Register two accounts and compare their notes |
| Teacher selector omitted two new tools | Add graded DC and IPv4 tasks with a model link, worksheet and resumable answer | Publish a mixed circuit and a subnet problem |
| Mobile pins were small | Enlarge the pin hit regions and provide a separate 20-button pin pad | Select Probe, then choose H and M with the large controls |
| Translation gaps | Add a complete four-language circuit activity including feedback and exported results, expand navigation labels | Switch language under Account and repeat the guided lesson |

## First pilot

Invite two teachers and 20–30 volunteers. Use the mixed network with S1 closed and open. At 12 V, the current changes from 40 to 30 mA. At 9 V, ask for a prediction before showing the model. A week later use 6 V and ask students to explain the remaining path. The 9 V answers are 30 and 22.5 mA. The 6 V answers are 20 and 15 mA.

Record aggregate counts and attendance with consent. Score one point for each current with units and one for explaining the rise in resistance. Suggested pilot targets are 80% finishing in five minutes and 70% of starters scoring three points unaided at follow-up. Check for lost work, accessibility barriers and teacher setup time before expanding. These targets have not been measured.

## Scope

Coursework models simplify physics and use finite precision. Numerical estimates can miss isolated spikes, discontinuities and other difficult functions. The optional server is for a small teaching pilot. A production university deployment still needs institutional access controls, operational monitoring, recovery and privacy review. There is no identity verification or exam proctoring. No live site or API credentials are included.
