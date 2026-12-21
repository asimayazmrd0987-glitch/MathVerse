# Ten visual experiments

Work in pairs. One student predicts what will change. The other moves one control. Write down the prediction before pressing Play.

## Calculus I · How do rectangles become area?

Open Riemann sums. Select the quadratic, set the upper bound to 2 and use two rectangles. Compare left endpoints, right endpoints and midpoints. Which estimate is closest? Repeat with eight rectangles. Explain why the left rule underestimates this increasing function.

## Calculus II · When does a polynomial resemble a wave?

In Taylor series, select sine and degree 3. Compare the absolute errors at x = 1 and x = 3. Increase the degree to 4, then 5. What changes at each step? Sketch the gold curve before and after.

## Calculus III · Does a flat tangent mean a minimum?

Open Tangent planes, choose Saddle Tangent and set both coordinates to zero. Record the slopes. Rotate the graph. Compare the heights at (1,0) and (0,1). Can you classify the origin using only the first derivatives?

## Physics · Where did the energy go?

Open Mass and spring. Set m = 1 kg, k = 9 N/m and A = 0.70 m. Start at time zero. Pause near 0.52 s and again near 1.05 s. Record kinetic, potential and total energy at each instant. Which quantity stays constant? Repeat with m = 4 kg.

<details>
<summary>Check your reasoning</summary>

1. At n = 2 the sums are 0.25, 1.25 and 0.625. The exact integral is 2/3. Midpoints are closest here. Each left height is the smallest in its subinterval.
2. The cubic is x − x³/6. At x = 1 the error is about 0.00814. At x = 3 it is about 1.64112. Degree 4 leaves the sine polynomial unchanged. Degree 5 adds x⁵/120.
3. Both slopes vanish. The two heights are 1/12 and −1/12, so the origin is a saddle. A zero gradient alone does not establish a minimum.
4. The ideal spring has total energy ½kA² = 2.205 J. At equilibrium it is kinetic. At the extremes it is potential. Quadrupling the mass doubles the period. Displayed values are rounded.

</details>

## Differential equations · How does step size change the error?

Use **Exponential Growth** with initial value 1, rate 0.50 and progress 100%. Try 4 and 40 Euler steps. Predict which estimate is closer to the mint curve at t = 3. Read off both absolute errors and explain why the segments miss the curve.

## Triple integrals · Does more slicing always help?

Set the side to 3 and the filled height to 100%. With uniform density compare two and four slices. Then try quadratic density. What happens to the absolute error when you double the slice count?

## Electricity and optics · Can you predict a change in advance?

1. Choose a 10 V source and two 10 Ω resistors. Predict the total current for each connection. Inspect the two voltage readings.
2. In Magnetic field, start at 4 A and 4 cm. Change the current to −4 A. Which observation changes?
3. In Refraction, choose Glass to Air. Increase the angle from 40° to 45°. Note the critical angle and what happens to the transmitted ray.

## Algebra · When does a vector keep its line?

In Eigenvectors, start with Symmetric Map. Find both directions using **Find eigenvector**. For each, write down the input vector, output vector and scale factor. Switch to Quarter Turn. In Dot product, set the angle to 90°. Use that observation to explain why the quarter turn has no real eigenvector.

## Vector fields · What changes the distance from the center?

In Vector fields set strength to 1 and time to 0. Compare Rotation, Source and Sink at t = 1. Each preset can start at a different radius, so compare the final distance with its own starting value. For each, identify the sign of the divergence.

## DSA · Which item comes next?

1. In Sorting, enter `3, 1, 2` and select **Apply**. Trace the first pass of Bubble Sort with **Next step**. Predict the final order before the last comparison. Run Merge Sort on the same list and inspect its buffer.
2. Start Graph traversal at A. Which node comes third in breadth-first search? Which comes third in depth-first search?
3. Open Stacks and queues. At step 3, predict the item removed next. Try both data structures. Use **Previous** to check the state before removal.

<details>
<summary>Check experiments 5 through 10</summary>

5. The exact result is about 4.48169. Euler gives 3.57446 and 4.36038, with errors about 0.90723 and 0.12131. The growth rate increases throughout each step, so following only the starting slope underestimates the increase.
6. Uniform density gives 27 for either slice count. With quadratic density the exact mass is 81. Midpoint estimates are 75.9375 and 79.734375. Doubling the slice count reduces the error to one quarter.
7. Series draws 0.5 A with 5 V across each resistor. Parallel draws 2 A with 10 V across each. Reversing the wire current reverses circulation while the magnitude stays about 20 μT. The critical angle is about 41.81°. At 45° there is total internal reflection.
8. At 45° the scale is 3, and at 135° it is 1. A quarter turn maps every nonzero real vector to a perpendicular vector. A nonzero vector and a nonzero multiple of it cannot be perpendicular.
9. The distance stays fixed, grows by a factor of e and shrinks by a factor of 1/e, respectively. Divergence is 0, 2 and −2.
10. Bubble sort passes through [1, 3, 2] and [1, 2, 3]. Merge sort first combines 1 and 2, then merges that pair with 3. Starting at A and using alphabetical neighbors, BFS visits C third and DFS visits D third. The stack removes 34 and the queue removes 12.

</details>


## 7.0 investigations

1. Plot `f(x,y) = 6 - 3x - 2y`. Find two different points with the same height. Predict how far y must change if x increases by 2 to keep that height.
2. In Green’s theorem, use radius 2 and strength 1. Switch to Stokes’ theorem with the same settings and tilt the disk to 60°. What happens when you reverse its orientation? Explain using the normal.
3. In the divergence lab, double the radius from 1 to 2. Compare the change in flux with the change in surface area. Why do the factors differ?
4. In Hash tables insert 19, 29, 39, 19. Predict each slot before stepping. In Shortest paths use A to F and compare the route at costs 3 and 12 for C–E.
5. Enter 1, 2, 3, 4, 100 in Descriptive statistics. Replace 100 with 5. Which measure of center changes? Explain what the box plot shows.
6. In Conditional probability set prevalence to 20%, hit rate to 80% and false positive rate to 10%. Draw a table for 10,000 people. What fraction of positive results are true positives?

### Check your reasoning

1. Both (2, 0) and (0, 3) have height 0. The change in y is −3.
2. Circulation changes from 8π to 4π because cos(60°) = 1/2. Reversing the path and normal gives −4π.
3. Flux increases eightfold. Area increases fourfold and the outward field component doubles.
4. The slots are 9, 0 and 1. The repeated key stays at 9. The route changes from A–C–E–D–F (9) to A–C–B–D–F (10).
5. The mean drops from 22 to 3. The median stays at 3. The long upper whisker shrinks.
6. There are 1,600 true positives and 800 false positives. The fraction is 1,600 / 2,400 = 2/3.

## MathVerse 14 classroom challenges

Use the search button to find each tool. Predict the result before pressing Step or changing an input.

1. Plot `x²+y²+z²=25`. Select the z slice and set z to 3. What radius do you expect? At which z does the circle shrink to a point?
2. In Step solver choose the definite integral of `x²+3x`. Compare the result from 0 to 2 with the reversed limits.
3. Open AVL rotations. Enter `30 10 20` and step through the insertions before deletion. Which key becomes the root?
4. Build a parallel circuit with 10 Ω and 20 Ω resistors at 12 V. Predict the current through each resistor.
5. In CSV & inference, paste three rows with pairs (1,2), (2,4) and (3,6). Interpret the correlation. Can the plot establish causation?
6. In K-nearest neighbors add a single coral example inside the teal region. Increase k from 1 to 5. Explain what happens to the local boundary.
7. In CPU simulator enter LDI 255, ADD 2 and HLT on separate lines. Advance to the last step. Why is the answer different from 257?
8. In the three-variable K-map choose mask 255. Turn one cell off, then on again. How many input patterns now give a true output?

### Answer checks

1. The slice satisfies x²+y²=16. Its radius is 4. At z = ±5 the slice is a point that may be too small for the sampling grid.
2. 26/3 and −26/3.
3. The left-right rotation makes 20 the root.
4. 1.2 A and 0.6 A, giving 1.8 A total.
5. The three points have r = 1. The graph alone does not establish causation.
6. With k = 1 a single example controls its nearest region. Increasing k can let the local majority override it.
7. An 8-bit accumulator wraps modulo 256. It holds 1.
8. All eight input patterns are true, so the expression simplifies to 1.
