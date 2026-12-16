"use strict";
// Each new lesson includes a model, an experiment, a worked example and a concept check.
function addLesson(equation,concept,experiment,example,question,choices,correct,why){
  lessons.push([equation,concept,experiment]);
  practice.push([example,question,choices.split('|'),correct,why]);
}
addLesson('yₙ₊₁ = yₙ + h f(tₙ, yₙ)',
  'An initial value fixes a starting point. The short marks show the slope there and at other points. Euler’s method follows each starting slope for one step h. The gold segments interpolate the estimates between steps. The mint curve is the exact solution.',
  'Select growth. Set progress to 100% and compare 4 steps with 40. Try logistic growth, where the rate falls toward zero as y approaches 5.',
  'For y′ = 0.5y, y(0) = 2 and h = 0.5, the initial slope is 1. The first estimate is 2 + 0.5 × 1 = 2.5.',
  'Starting at 2 with slope 1, what does a single step of size 0.25 predict?', '2.5|2.25|3',1,'Add the step size times the current slope.');
addLesson('M = ∭ ρ dV = L² ∫₀ᶻ ρ(u) du',
  'Each slice has base area L² and thickness Δz. Multiply its volume by the density at the middle, then add the masses. The colors show depth in the stack. The filled height sets the upper limit.',
  'Fill a cube with quadratic density. Change the number of slices while keeping the side and height fixed. Compare the midpoint estimate with the exact mass.',
  'With side 2, full height 2 and density ρ = z, the mass is 4 × [z²/2] from 0 to 2, which gives 8.',
  'What is the mass of a full cube with side 3 and density 1?', '9|27|81',1,'Multiply the three side lengths by the constant density.');
addLesson('V = IR  ·  P = VI',
  'Current is charge per second. In series both resistors carry the same current, and their voltage drops add. Parallel branches share a voltage, and their currents add. The moving dots show conventional current qualitatively.',
  'Choose two equal resistances and switch between series and parallel. Watch the equivalent resistance and the source current.',
  'Two 10 Ω resistors in series give 20 Ω. At 10 V the current is 10/20 = 0.5 A. In parallel the pair gives 5 Ω and draws 2 A.',
  'Which quantity is equal across parallel branches?', 'Current|Voltage|Power',1,'Each branch connects to the same pair of terminals.');
addLesson('B = μ₀ |I| / (2πr)',
  'An ideal infinitely long straight wire has a circular magnetic field. Point your right thumb along the current. Your fingers curl in the field direction. A dot means toward you and a cross means away. Motion illustrates direction.',
  'Move the probe from 2 cm to 4 cm, then reverse the current. Compare the magnitude and the arrows.',
  'At 4 A and 4 cm the magnitude is about 20 × 4/4 = 20 μT. The factor 20 converts the long-wire formula to these units.',
  'What happens to B when r doubles at fixed nonzero current?', 'It doubles|It stays fixed|It halves',2,'Field magnitude is inversely proportional to distance.');
addLesson('n₁ sin θ₁ = n₂ sin θ₂',
  'Angles are measured from the normal, perpendicular to the boundary. Light bends toward the normal when the second material has a larger index. Above the critical angle for n₁ greater than n₂, there is total internal reflection. Rays indicate geometry, not intensity.',
  'Select Glass to Air and move the incident angle from 40° to 45°. The transmitted ray disappears after the critical angle.',
  'With n₁ = 1, n₂ = 1.5 and incidence 30°, sin θ₂ = 1/3. The transmitted angle is about 19.47°.',
  'When can total internal reflection occur?', 'n₁ > n₂|n₁ = n₂|n₁ < n₂',0,'Only a transition to a lower index can make the required sine exceed 1.');
addLesson('r′(t) = F(r(t))  ·  F = (P, Q)',
  'Each arrow gives the local velocity direction. Its drawn length is compressed. Divergence Pₓ + Qᵧ measures local spreading and scalar curl Qₓ − Pᵧ measures local rotation. The axes rescale for growing paths.',
  'Compare a source, a sink and a rotating field. Set the same strength and watch how the tracer distance from the origin changes.',
  'For F = (−y, x), divergence is 0 + 0 = 0. Curl is 1 − (−1) = 2. At (1, 0) the velocity points up.',
  'Which field points directly toward the origin away from (0, 0)?', '(x, y)|(−y, x)|(−x, −y)',2,'Negating a position vector reverses it toward the origin.');
addLesson('Av = λv  ·  v ≠ 0',
  'An eigenvector stays on the same line through the origin after the matrix acts. The factor λ can change its length or reverse its direction. The dashed curve shows what happens to all unit vectors.',
  'Use Find eigenvector twice on the symmetric map. Compare the two scale factors. Try a quarter turn and look for an invariant real line.',
  'The matrix with rows (2, 1) and (1, 2) maps (1, 1) to (3, 3). This gives λ = 3.',
  'If Av = −2v for nonzero v, what is λ?', '−2|2|0',0,'The sign records the reversal.');
addLesson('Time cost ≈ number of elementary operations',
  'Bubble sort swaps adjacent out-of-order values. Insertion sort grows a sorted prefix. Selection sort finds the smallest remaining value. Merge sort splits the array, then combines sorted halves. A swap counts as two array writes. The write counter excludes temporary buffer writes.',
  'Enter 3, 1, 2 and press Apply. Compare several algorithms on this same input. Compare comparisons and writes. Use Previous to revisit a swap.',
  'Bubble sort on [3, 1, 2] compares 3 and 1, swaps, then compares 3 and 2 and swaps. The first pass gives [1, 2, 3].',
  'Which method splits the input into halves here?', 'Selection|Merge|Bubble',1,'Merge sort sorts the halves recursively, then merges them.');
addLesson('Binary search halves the remaining interval',
  'Linear search checks one element at a time. Binary search requires a sorted array. Its middle comparison discards one half. The displayed interval includes both endpoints and shows the candidates before that comparison.',
  'Search for 17 and then 18. Compare the two methods when the value is absent.',
  'In [2, 5, 8, 11, 14] the middle value is 8. To find 11, keep indices 3 and 4. The next middle index is 3.',
  'What must hold for ordinary binary search?', 'Sorted input|Even length|Unique values',0,'The order makes discarding half the candidates valid.');
addLesson('Traversal time O(V + E) with adjacency lists',
  'Breadth-first search uses a queue and visits nodes in layers. Depth-first search follows a path until it must return. Seen nodes prevent cycles. The frontier shows the BFS queue or DFS call stack, with stack top on the right.',
  'Start at A. Compare the third visited node in each method. Watch the green discovery edges and the order under the graph.',
  'From A, BFS first schedules B and C. After visiting B, the queue is C, D, E. C still comes before the newly discovered nodes.',
  'Which method gives shortest paths by edge count in this graph?', 'DFS|BFS|Neither',1,'BFS reaches each layer before the next one in an unweighted graph.');
addLesson('Stack → LIFO  ·  Queue → FIFO',
  'A stack adds and removes at the top. A queue adds at the back and removes at the front. The gold item will leave next. Both examples replay the same sequence of insertions and removals.',
  'Stop at step 3. Predict the next value out before going to step 4. Repeat with the other structure.',
  'Insert 12, then 25, then 34. A stack pops 34 and a queue dequeues 12.',
  'After pushing 5, 7 and 9 onto a stack, what comes out first?', '5|7|9',2,'The most recent item is at the top.');
addLesson('Inorder → left, root, right',
  'The tree stores smaller keys on the left and larger keys on the right. In preorder the root comes first. In postorder it comes last. Inorder places it between subtrees. Level order uses a queue to visit one depth at a time.',
  'Compare the first and last nodes in each order. Notice that inorder lists the keys of this search tree in ascending order.',
  'For a root 4 with children 2 and 6, preorder gives 4, 2, 6. Postorder gives 2, 6, 4.',
  'Which traversal lists this search tree in ascending order?', 'Inorder|Preorder|Postorder',0,'The left subtree contains smaller keys and the right subtree larger keys.');
addLesson('1/f = 1/dₒ + 1/dᵢ  ·  m = −dᵢ/dₒ',
  'In the ideal thin-lens model a central ray travels straight. A parallel ray bends toward a focus or appears to come from one. Negative image distance means a virtual image. Dashed lines extend rays backward. The view rescales to fit the image.',
  'Use a converging lens and move the object across the focal distance. At the focal point the outgoing rays are parallel. Then try a diverging lens.',
  'For f = 10 cm and dₒ = 30 cm, 1/dᵢ = 1/10 − 1/30 = 1/15. The image is 15 cm away, inverted and half as tall.',
  'What is the magnification for dₒ = 20 cm and dᵢ = 20 cm?', '1|−1|−2',1,'Divide negative image distance by object distance.');
addLesson('E = Σ k q r̂ / r²',
  'An electric field is force per unit positive test charge. Add the vector contributions from both point charges. Arrows show direction and color marks the stronger regions. The probe travels along the perpendicular bisector.',
  'Set probe height to zero. Compare equal positive charges with the dipole. Check which components cancel.',
  'At the midpoint of charges +1 nC and −1 nC separated by 2 m, both fields point right. Each contributes about 8.99 N/C, giving about 17.98 N/C.',
  'What is the field at the midpoint of two equal positive charges?', 'Rightward|Leftward|Zero',2,'The two fields have equal magnitude and opposite directions.');
addLesson('a · b = |a| |b| cos θ',
  'The scalar projection is the signed length of b along the direction of a. Multiply it by the length of a to get the dot product. In physics, the dot product of a constant force and displacement gives work.',
  'Move the angle from 60° through 90° to 120°. The gold projection reverses as the dot product changes sign.',
  'For lengths 3 and 2 with angle 60°, the projection is 2 × 0.5 = 1 and the dot product is 3.',
  'When are two nonzero vectors perpendicular?', 'Dot product is 0|Angle is 0°|Lengths match',0,'At 90° the cosine is zero.');

