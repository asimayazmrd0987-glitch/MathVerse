"use strict";
// A topic is a small numerical experiment plus an independent reasoning prompt.
// The final two lessons in each unit assume the foundations listed in that unit.
globalThis.Curriculum24 = (() => {
  const courses=[], topics=[], ids={};
  const colors=['#62e1c3','#97acff','#f9b76e','#80ccff','#ec9fcb','#a8df80','#c3a4fd','#76e1e3','#ffd375'];
  let course;
  function unit(key,name,group,need,aim){
    course={key,name,group,need,aim,color:colors[courses.length],items:[]};courses.push(course);
  }
  function add(id,title,lab,concept,formula,input,task,run,method,why,reason){
    const i=course.items.length;
    const t={id:'topic-'+id,title,lab,concept,formula,input,task,run,method,why,reason,unit:course.key,i,ms:i>=4};
    topics.push(t);course.items.push(t);ids[t.id]=t;
  }
  unit('calc1','Calculus I','Calculus I','Functions, graphs and trigonometry','From local rates to rigorous error bounds');
  add('continuity','Continuity at a hole','limits',
    'A limit depends on nearby values. A function is continuous at a point only when its value there agrees with the two-sided limit.',
    '(x² − a²)/(x − a) = x + a   for x ≠ a','a','Which value must replace the hole at x = {n} in (x² − {n}²)/(x − {n})?',a=>2*a,
    'Factor the numerator into (x − a)(x + a). Cancel only for x ≠ a. Then let x approach a from either side to obtain a + a.',
    'Would the same repair work for |x − a|/(x − a)?','No. The limits from the left and right are −1 and 1. Changing one point cannot make them agree.');
  add('chain','Chain rule and sensitivity','derivatives',
    'When a sensor squares an input and a display cubes the shifted reading, the total sensitivity is a product of local rates.',
    'd(x² + 1)³/dx = 6x(x² + 1)²','x','Find the derivative of (x² + 1)³ at x = {n}.',x=>6*x*(x*x+1)**2,
    'Call x² + 1 the inner variable u. Differentiate u³ to get 3u², then multiply by du/dx = 2x. Evaluate only after differentiating.',
    'Why is the slope zero at the origin even though the outer derivative is positive there?','At x = 0 the inner derivative vanishes. The outer derivative is 3, so the product is zero.');
  add('implicit','Implicit differentiation','tangent-planes',
    'An equation can define a curve even when it fails to define one global function. Work on a branch where the partial derivative with respect to y is nonzero.',
    'x² + y² = R²   ⇒   y′ = −x/y','a','On x² + y² = R² with R² = {n}² + 4, find the slope at ({n}, 2).',a=>-a/2,
    'Hold R fixed and differentiate both sides. Solve 2x + 2yy′ = 0 for y′. The denominator is 2 at the specified point.',
    'What happens at (R, 0) when R is positive?','The tangent is vertical. Locally x is a function of y with dx/dy = 0, but y has no finite derivative with respect to x there.');
  add('extrema','Constrained design in one variable','derivatives',
    'A stationary point is a candidate. Compare boundaries and curvature before claiming a global optimum.',
    'A(x) = x(a − x),   0 ≤ x ≤ a','a','A rectangle has perimeter 2 × {n} m. Find its maximum area in m².',a=>a*a/4,
    'The side lengths sum to a. Solve A′ = a − 2x = 0. The second derivative is −2 and both endpoints give zero. Substitute x = a/2.',
    'What if the width x must be at most a/3?','The stationary point is infeasible. A increases up to a/2, so the constrained maximum occurs at x = a/3.');
  add('epsilon','Epsilon–delta bounds','limits',
    'A proof must work for every requested tolerance. For the limit of x² at 2, first restrict x to a neighborhood that bounds the second factor in the error.',
    'δ = min(1, ε/5)','ε','For ε = {n}, compute the sufficient δ using δ = min(1, ε/5) for x² at 2.',e=>Math.min(1,e/5),
    'If |x − 2| < 1 then |x + 2| < 5. Thus |x² − 4| < 5|x − 2| when x ≠ 2. Impose both restrictions simultaneously.',
    'Does this construct the largest possible δ?','No. For a symmetric interval the larger error is on the right. Solving (2 + δ)² − 4 = ε gives the sharp radius √(4 + ε) − 2.');
  add('contraction','Fixed points and convergence','cs-7',
    'A map from a closed interval into itself with Lipschitz constant q below one has a unique fixed point. Each iteration shrinks the error by at least the factor guaranteed by q.',
    '|eₙ| ≤ qⁿ |e₀|','n','For g(x) = 1 + x/2 on [0,4], give the error bound after {n} steps if the initial error is at most 2.',n=>2**(1-n),
    'The map sends [0,4] into [1,3]. Its slope is 1/2 everywhere. Apply the mean value theorem at each step and multiply the initial bound by (1/2)ⁿ.',
    'Does a unique fixed point alone guarantee convergence?','No. The map g(x) = 1 − x on [0,1] has one fixed point, but every other initial value alternates between two distinct points.');

  unit('calc2','Calculus II','Calculus II','Derivatives and definite integrals','Integration methods, infinite sums and convergence');
  add('parts','Integration by parts','riemann',
    'The product rule lets you move differentiation to a simpler factor. Use an improper endpoint limit when a logarithm appears at zero.',
    '∫₀¹ xᵃ ln(x) dx = −1/(a + 1)²','a','Evaluate the integral of x^{n} ln(x) from 0 to 1.',a=>-1/(a+1)**2,
    'Take u = ln x and dv = xᵃ dx. The boundary term vanishes because xᵃ⁺¹ ln x tends to zero for a > −1. What remains is −∫₀¹ xᵃ dx divided by a + 1.',
    'How can differentiation recover the formula?','Differentiate ∫₀¹ xᵃ dx = 1/(a + 1) with respect to a. On a compact parameter interval above −1 the derivative is dominated by an integrable power times |ln x|.');
  add('partial','Partial fractions','solve',
    'A rational integrand with distinct linear factors splits into terms with logarithmic antiderivatives. Keep track of poles before evaluating endpoints.',
    '1/[x(x+1)] = 1/x − 1/(x+1)','a','Evaluate ∫ from 1 to {n} + 1 of 1/[x(x+1)] dx.',a=>Math.log(2*(a+1)/(a+2)),
    'Clear denominators to get 1 = (x+1) − x. Integrate to ln|x| − ln|x+1|. Subtract the lower endpoint value −ln 2.',
    'Why would directly substituting endpoints fail on [−0.5,1]?','There is a pole at zero. Each side must converge separately for an ordinary improper integral. The logarithmic divergences do not qualify.');
  add('tail','Improper integrals and tails','riemann',
    'Replace infinity by a finite endpoint and then take a limit. Even a decreasing function approaching zero can accumulate infinite area.',
    '∫₁^∞ x⁻ᵖ dx = 1/(p − 1)   if p > 1','a','For p = 1 + {n}/10, compute the area under x⁻ᵖ from 1 to infinity.',a=>10/a,
    'Integrate to R to obtain (1 − R¹⁻ᵖ)/(p − 1). Since 1 − p is negative, the power tends to zero. Divide 1 by p − 1.',
    'When is the mean finite for a density proportional to x⁻ᵖ on [1,∞)?','Normalizing needs p > 1. The mean involves x¹⁻ᵖ, so it requires the stronger condition p > 2.');
  add('series','Geometric sums and truncation','taylor',
    'A finite sum leaves a tail. For a geometric expansion the first omitted term determines the entire remainder when the absolute ratio is below one.',
    'Rₙ = rⁿ/(1 − r)','n','Sum the terms of (1/2)ᵏ from k = 0 through k = {n} − 1. What absolute error remains?',n=>2**(1-n),
    'The omitted sum starts at exponent n. Factor out (1/2)ⁿ and recognize the remaining geometric sum as 2.',
    'Does convergence at every r in [0,1) imply a common truncation length?','No. As r approaches 1 the tail is unbounded for fixed n. Restricting r to [0,b] for b < 1 gives a uniform bound bⁿ/(1 − b).');
  add('uniform','Uniform convergence','taylor',
    'Pointwise convergence lets the required index depend on x. Uniform convergence needs a single index for the entire domain. Test this by maximizing the error.',
    'fₙ(x) = xⁿ(1 − x),   0 ≤ x ≤ 1','n','Find the maximum value of x^{n}(1 − x) on [0,1].',n=>(n/(n+1))**n/(n+1),
    'Differentiate to obtain xⁿ⁻¹[n − (n+1)x]. The interior peak lies at n/(n+1), while both endpoints vanish. Substitute the peak location.',
    'Why does this converge uniformly to zero when xⁿ alone does not on [0,1]?','The peak is at most 1/(n+1), which vanishes. The pointwise limit of xⁿ jumps at 1 and cannot be the uniform limit of continuous functions.');
  add('parseval','Fourier energy and Parseval','fourier',
    'Orthogonal harmonics have zero cross terms when averaged over a complete period. This converts mean-square signal power into a sum of squared coefficients.',
    'mean(f²) = c² + Σ(aₖ² + bₖ²)/2','a','Find mean-square power over [0,2π] for f = 2 + {n} cos x + 3 sin(2x).',a=>4+(a*a+9)/2,
    'The DC component contributes 4. Each sine or cosine has average square 1/2 and distinct harmonics are orthogonal. Add the contributions.',
    'What error remains if the second harmonic is dropped?','The residual is 3 sin(2x). Its mean square is 9/2, independent of the retained cosine amplitude. Orthogonal projection minimizes this error.');

  unit('calc3','Calculus III','Calculus III','Single-variable calculus and vectors','Geometry of change, coordinates and constrained extrema');
  add('direction','Directional derivatives','vector-fields',
    'The gradient encodes local rates of change. Normalize the direction first to measure change per unit distance.',
    'Dᵤ f = ∇f · u,   ‖u‖ = 1','a','For f(x,y) = x² + 3y at ({n},1), find the derivative toward direction (3,4).',a=>(6*a+12)/5,
    'The gradient is (2x,3). Divide (3,4) by its length 5. Take the dot product with (2a,3).',
    'Which direction gives the fastest increase?','The normalized gradient, by Cauchy–Schwarz. The maximum rate is the gradient norm. At a zero gradient every first-order directional rate is zero.');
  add('polar','Polar coordinates and the Jacobian','double-integrals',
    'A thin sector has width r times the angle increment. Changing variables in an area integral must account for that stretching.',
    'dA = r dr dθ','R','Integrate x² + y² over a disk centered at the origin with radius {n}.',r=>Math.PI*r**4/2,
    'Replace the integrand by r² and include the Jacobian factor r. Integrate r³ from 0 to R, then multiply by 2π.',
    'Why can the transformation be used when its determinant is zero at the origin?','The origin and the angular seam occupy zero area. The transformation is one-to-one with nonzero determinant away from those exceptional sets.');
  add('arc','Space curves and arc length','graphing',
    'A curve can wrap around an axis while advancing along it. Integrating the speed accumulates length regardless of how fast each segment is traversed.',
    'L = ∫ ‖r′(t)‖ dt','a','Find the length of r(t) = (3 cos t, 3 sin t, {n}t) for 0 ≤ t ≤ 2π.',a=>2*Math.PI*Math.hypot(3,a),
    'Differentiate componentwise. The squared horizontal speed is 9 by the trigonometric identity. Add a² for the vertical component and integrate the constant speed.',
    'Does doubling the parameter speed double the curve length?','Only if it doubles the traversed path. For the same segment, halving the time interval cancels the speed increase.');
  add('flux','Flux through a closed surface','divergence',
    'Outward flux counts the net flow leaving a volume. The divergence theorem converts a closed surface integral into an integral of local sources.',
    '∯ F · n dS = ∭ div F dV','R','Find outward flux of F = (x,y,z) through the sphere of radius {n} centered at zero.',r=>4*Math.PI*r**3,
    'Divergence equals 3. Multiply by sphere volume 4πR³/3. A direct check uses the constant outward normal component R times surface area.',
    'What fails for F = r/‖r‖³ on a ball containing zero?','The field is singular at zero. Its divergence vanishes away from zero, yet flux is 4π. Remove a small ball and include the inner boundary.');
  add('lagrange','Lagrange multipliers and sensitivity','tangent-planes',
    'At a regular constrained optimum, movement along the constraint has zero first-order effect. The objective gradient must be normal to the constraint.',
    '∇f = λ∇g   with g(x,y) = b','b','Minimize x² + 2y² subject to x + y = {n}. Give the minimum objective value.',b=>2*b*b/3,
    'Solve 2x = λ and 4y = λ together with x + y = b. This gives x = 2b/3 and y = b/3. Strict convexity ensures a unique minimum.',
    'How does the multiplier predict the cost of increasing b?','The optimal value is 2b²/3. Differentiating gives 4b/3, exactly λ under the convention f − λ(g − b).');
  add('hessian','Hessian curvature and conditioning','descent',
    'Second derivatives distinguish local curvature along different axes. For a positive definite quadratic, the ratio between extreme eigenvalues measures anisotropy.',
    'κ₂(H) = λmax/λmin   for H positive definite','a','For f = (x² + {n}y²)/2, find the largest stable step boundary for gradient descent. Give the upper endpoint, excluded.',a=>2/a,
    'The Hessian is diagonal with eigenvalues 1 and a. Both error multipliers 1 − ηλ must have magnitude below one. The largest eigenvalue limits the step.',
    'Why exclude the upper endpoint?','The steep component acquires multiplier −1. Unless initialized at zero along that axis it oscillates without decay.');

  unit('physics','Physics','Physics','Calculus, vectors and SI units','Energy, rotation, heat, quantum states and oscillations');
  add('work','Work by a variable force','spring','The force required to stretch an ideal spring grows with displacement. Work is the area under the force curve, measured in joules.',
    'W = ∫₀ˣ ks ds = kx²/2','x (m)','How much external work in joules stretches a 12 N/m spring quasistatically from rest length by {n} m?',x=>6*x*x,
    'Use F = 12s along the displacement. Integrate the triangular area from 0 to x. The spring stores the resulting energy.',
    'Why is final force times displacement too large?','The force starts at zero and rises linearly. Its average is half the final value. The spring itself does negative work.');
  add('inertia','Rotational inertia and rolling','circular-motion','A rolling body stores energy in translation and rotation. The contact condition ties the two speeds together.',
    'K = mv²/2 + Iω²/2','v (m/s)','A uniform 4 kg solid disk rolls without slipping at {n} m/s. Find total kinetic energy in joules.',v=>3*v*v,
    'Substitute I = mR²/2 and ω = v/R. The radius cancels. Add mv²/4 to the translational energy mv²/2.',
    'Why does a thin hoop move more slowly down the same incline?','At equal mass and radius its inertia is twice the disk’s. More of a fixed energy budget goes into rotation for the same speed.');
  add('thermal','Isothermal gas expansion','riemann','For a reversible expansion, gas pressure changes along the path. Work done by the gas is positive under the convention used here.',
    'W = nRT ln(V₂/V₁)','r','An ideal gas with nRT = 500 J expands reversibly at constant temperature to {n} + 1 times its initial volume. Find W in J.',r=>500*Math.log(r+1),
    'Integrate P = 500/V between the two volumes. The logarithm acts on their dimensionless ratio. Constant temperature keeps ideal-gas internal energy fixed.',
    'Would free expansion into a vacuum produce the same work?','No. External pressure is zero, so boundary work is zero. Work depends on the path even when endpoints agree.');
  add('capacitor','Capacitor charging time','physics-6','In a series RC circuit, the rising capacitor voltage reduces the voltage driving the current. The remaining voltage gap decays exponentially.',
    'V(t) = Vₛ(1 − exp(−t/RC))','t (s)','For an initially empty capacitor, a 10 V step and RC = 3 s, compute voltage after {n} s.',t=>10*(1-Math.exp(-t/3)),
    'Divide time by the time constant to get a dimensionless exponent. Calculate the remaining fraction, subtract it from one and scale by the source voltage.',
    'When does it reach 90% of the final voltage?','Set the remaining fraction to 0.1. Taking logarithms gives t = RC ln 10, about 6.91 s here.');
  add('modes','Normal modes of coupled masses','waves','Two identical masses between fixed walls, connected by three identical springs, can move together or oppositely. Symmetry supplies the eigenvectors.',
    'K = k [[2, −1], [−1, 2]],   Ku = mω²u','k (N/m)','Both masses are 2 kg and each spring has stiffness {n} N/m. Find the higher angular frequency in rad/s.',k=>Math.sqrt(1.5*k),
    'Apply K to (1,−1). Its eigenvalue is 3k because the middle spring stretches twice as far. Divide by mass and take the square root.',
    'Which mode is excited by equal initial displacements and zero velocities?','Only the symmetric mode (1,1). The central spring stays unstretched and the angular frequency is √(k/m).');
  add('well','Quantum confinement','physics-15','A particle in an infinite one-dimensional well must have zero amplitude at both walls. Only standing waves fitting an integer number of half wavelengths survive.',
    'Eₙ = n²π²ℏ²/(2mL²)','n','In units of ground state energy, find the gap from state {n} to the next state.',n=>2*n+1,
    'Divide the spectrum by E₁ and subtract n² from (n + 1)². The gap is dimensionless because each energy has the same prefactor.',
    'How does doubling the width affect the physical gap?','Every energy scales as L⁻². The gap in joules becomes one quarter as large while the ratio to E₁ stays the same.');

  unit('algebra','Algebra','Algebra & more','Equations and matrix multiplication','Linear systems, vector spaces and matrix approximation');
  add('quadratic','Roots and discriminants','studio','Completing the square separates a shift from a change in scale. A positive discriminant means two distinct real roots.',
    'x² − 6x + 9 − a = 0','a','Find the larger root of x² − 6x + 9 − {n} = 0.',a=>3+Math.sqrt(a),
    'Recognize (x − 3)² = a. Take both square roots and then translate by 3. The positive branch gives the larger root.',
    'What happens as a crosses zero?','At zero the two roots merge. For a negative real parameter the roots are complex conjugates.');
  add('gauss','Gaussian elimination','matrices','Elementary row operations preserve the solution set. An augmented row with all zero coefficients and a nonzero right side signals inconsistency.',
    'x + y = a,   2x − y = 3','a','Solve x + y = {n} and 2x − y = 3. Find x.',a=>(a+3)/3,
    'Add the equations to eliminate y. Divide the resulting 3x = a + 3 by the pivot 3. Back substitution gives y = a − x.',
    'What if the second equation were 2x + 2y = 3?','It would require 2a = 3 for consistency. Then a whole line solves the system. Otherwise no point satisfies both equations.');
  add('nullity','Rank and null spaces','matrices','Independent pivot columns count image dimensions. The remaining input directions form the degrees of freedom in the homogeneous solution.',
    'dim ker A + rank A = number of columns','a','A linear map has {n} + 5 input coordinates and rank 4. Find its nullity.',a=>a+1,
    'There are four pivots. Subtract them from the dimension of the domain. Each free coordinate generates one basis vector of the kernel.',
    'How are all solutions to Ax = b related when one exists?','Subtract any two solutions and their difference lies in the kernel. Add every kernel vector to a particular solution to obtain the entire affine solution set.');
  add('projection','Orthogonal projections','dot-product','The closest point on a line leaves a residual perpendicular to that line. This converts a distance minimization into a scalar equation.',
    'projᵤ v = u(uᵀv)/(uᵀu)','a','For v = ({n},2) and u = (2,1), find the first coordinate of the projection of v onto u.',a=>2*(2*a+2)/5,
    'Take the dot product 2a + 2 and divide by the squared length 5. Multiply that coefficient by the first component of u.',
    'Does rescaling the direction change the projection?','For nonzero scale c the numerator acquires c² including the outside vector, exactly canceling the denominator factor.');
  add('svd','SVD and low-rank compression','eigenvectors','Singular values order the energy captured by orthogonal rank-one components. Truncation gives a best low-rank approximation in Frobenius norm.',
    '‖A − Aᵣ‖F² = sum of σᵢ² for i > r','a','A matrix has singular values 12, {n}, 1. Find its minimum rank-one approximation error in Frobenius norm.',a=>Math.hypot(a,1),
    'Keep the largest singular value and its pair of vectors. Square both discarded values and sum them. Take the square root for the norm.',
    'How does spectral norm change the answer?','The spectral norm is the largest omitted singular value, a here. It measures worst-direction error rather than total squared residual energy.');
  add('ridge','Regularized least squares','regression','A quadratic penalty trades residual fit for sensitivity to noise. In each orthogonal direction the shifted normal matrix shrinks the solution.',
    '(XᵀX + λI)β = Xᵀy','λ','For XᵀX = diag(2,8), Xᵀy = (6,4) and λ = {n}, find the first coefficient.',a=>6/(2+a),
    'Differentiate squared residual plus λ times squared coefficient norm. Shift both diagonal entries by λ. Divide 6 by the shifted first diagonal entry.',
    'Why is the shifted matrix invertible even for rank-deficient X?','For every nonzero v, its quadratic form is ‖Xv‖² + λ‖v‖² > 0 when λ > 0. Positive definiteness rules out a nontrivial kernel.');

  unit('algo','Algorithms','Algorithms','Arrays, graphs and asymptotic notation','Recurrences, graph optimization and algorithmic guarantees');
  add('recurrence','Divide and conquer recurrences','walk-19','A balanced recursion tree exposes the work per level. Count internal work and leaf costs separately for an exact total.',
    'T(n) = 2T(n/2) + n,   T(1) = 1','k','For T(n) = 2T(n/2) + n and T(1) = 1, find T(2^{n}).',k=>(k+1)*2**k,
    'Each of k internal levels costs n in total. The n leaves each cost one. Substitute n = 2ᵏ into n(k + 1).',
    'What changes if the combine step costs one?','A full binary tree with n leaves has n − 1 internal nodes, giving total cost 2n − 1 and linear growth.');
  add('amortized','Amortized array growth','structures','A single append can trigger a full copy. Amortized analysis accounts for all copies across a sequence, without assuming random input.',
    '1 + 2 + ⋯ + 2ᵏ⁻¹ = 2ᵏ − 1','k','Starting from capacity one, double only when full. After 2^{n} appends, how many old elements have been copied?',k=>2**k-1,
    'The resizes copy arrays with sizes 1, 2, 4 and so on through half the final capacity. Sum this geometric progression. Exclude writes of new items.',
    'Why would growing by one slot be slower?','For n appends the copies sum to n(n − 1)/2. Average copy cost then grows linearly per append.');
  add('dag','Critical paths in a DAG','graphs','When tasks have prerequisites, earliest finish times follow a longest path recurrence in topological order. Independent branches can run concurrently.',
    'finish(v) = duration(v) + max finish(parent)','a','Task A takes 2 h. Then B and C take {n} and 4 h in parallel. D takes 3 h after both finish. Find total hours.',a=>5+Math.max(a,4),
    'Add the shared prefix and suffix once. At the join, wait for the slower branch. Assume enough workers to start both branches immediately.',
    'Can shortening B ever fail to shorten the project?','Yes. When B takes at most four hours, C already determines the join time. At a tie both branches are critical.');
  add('flow','Maximum flow and minimum cuts','graphs','Flow respects capacities and conservation at internal vertices. A cut bounds every feasible flow from above. Matching a cut proves optimality.',
    'max flow = min cut capacity','a','Two disjoint directed paths from s to t have edge capacities ({n},5) and (4,3). Find maximum total flow.',a=>Math.min(a,5)+3,
    'Each path can carry its smaller capacity. Route both amounts simultaneously. Cutting the smaller edge on each path proves no larger flow exists.',
    'Why can a greedy path choice fail in a general network?','A path may occupy edges needed by two others. Residual reverse edges let an augmenting path cancel previous choices and reroute flow.');
  add('approx','Approximation by maximal matching','graphs','In an unweighted undirected graph, take both endpoints of each edge of a maximal matching. This builds a vertex cover with an explicit performance guarantee.',
    '|C| = 2|M| ≤ 2 OPT','m','A maximal matching contains {n} edges. How many vertices does this endpoint algorithm select?',m=>2*m,
    'Matching edges share no endpoints, so each contributes exactly two vertices. Every cover needs at least one endpoint per matching edge. The algorithm uses at most twice that lower bound.',
    'Where does maximality enter the proof?','An uncovered edge would have both endpoints unmatched. Adding it would enlarge the matching, contradicting maximality. A maximum-cardinality matching is unnecessary.');
  add('random','Randomized quicksort','sorting','Uniformly random pivots let us count comparisons using indicator variables. For distinct sorted ranks i and j, the pair meets if an endpoint becomes the first pivot in its interval.',
    'E[Cₙ] = 2(n + 1)Hₙ − 4n','n','For {n} distinct keys, find the expected number of pivot comparisons in standard randomized quicksort.',n=>2*(n+1)*Array.from({length:n},(_,i)=>1/(i+1)).reduce((a,b)=>a+b,0)-4*n,
    'Compute the harmonic sum Hₙ = 1 + 1/2 + … + 1/n. Multiply by 2(n + 1) and subtract 4n. This sums the pair probabilities 2/(j − i + 1).',
    'Do comparison indicators need to be independent?','No. Linearity of expectation applies to dependent indicators as well. Independence would matter for a naive variance decomposition.');

  unit('stats','Probability & Statistics','Probability & stats','Counting, probability rules and basic calculus','From random variables to Bayesian and statistical inference');
  add('expectation','Expectation and covariance','statistics','Expectations add even under dependence. Variance of a sum also includes a cross term, so correlated measurement errors do not average away as quickly.',
    'Var(X + Y) = Var X + Var Y + 2 Cov(X,Y)','a','For variances 4 and 9 and covariance {n}/2, compute the variance of the sum.',a=>13+a,
    'Center both variables, expand the squared sum and take expectations. Add the two variances and twice the covariance.',
    'Does zero covariance imply independence?','No. For X uniform on [−1,1] and Y = X², symmetry gives zero covariance even though Y is determined by X.');
  add('poisson','Poisson event counts','prob-3','A homogeneous Poisson process has stationary independent increments. The expected event count in an interval is rate times duration.',
    'P(N ≥ 1) = 1 − exp(−λt)','t (min)','Arrivals follow a Poisson process at 0.2 per minute. Find the probability of at least one arrival in {n} minutes.',t=>1-Math.exp(-.2*t),
    'Multiply the rate by duration. The Poisson probability of zero arrivals is exp(−0.2t). Subtract that probability from one.',
    'Why can this model underestimate variability?','A random arrival rate adds variation in the conditional mean. Under a mixed Poisson model the unconditional variance exceeds the mean when the rate varies.');
  add('interval','Confidence intervals and precision','data','A confidence procedure concerns repeated sampling. For an independent normal sample with known population standard deviation the standardized sample mean is exactly normal.',
    'margin = 1.96 σ/√n','k','Using 1.96, find the 95% margin of error for σ = 5 and sample size {n}².',k=>9.8/k,
    'The standard error is 5/k. Multiply it by the two-sided normal critical value. A confidence interval extends this margin on either side of the sample mean.',
    'How should sample size change to halve this margin?','Quadruple it. The margin scales with the inverse square root of sample size at fixed confidence and variance.');
  add('bayesian','Beta–binomial updating','bayes','A beta prior multiplied by a Bernoulli likelihood stays in the beta family. The posterior predictive success probability averages over uncertainty in the parameter.',
    'E[p | data] = (α + s)/(α + β + s + f)','s','Use a Beta(2,3) prior. After {n} successes and 4 failures, find the predictive probability of success on the next trial.',s=>(2+s)/(9+s),
    'Add successes to the first shape and failures to the second. Divide the new first shape by the sum of both updated shapes.',
    'Why is this generally different from the sample fraction?','The posterior mean is a weighted average of the prior mean and sample fraction, with weights proportional to the prior shape sum and sample size.');
  add('mle','Likelihood and Fisher information','normal','The score is the derivative of log likelihood. For independent regular observations, expected negative curvature adds and measures precision about the parameter.',
    'Iₙ(μ) = n/σ²','n','For {n} independent normal observations with known variance 4, find the Cramér–Rao variance bound for an unbiased estimate of μ.',n=>4/n,
    'The second derivative of log likelihood is −n/4. Negate and take expectation to obtain information. Invert this scalar for the variance bound.',
    'Can the lower bound be attained in this model?','Yes. The sample mean is unbiased and its variance is 4/n by independence. The result depends on the parameterization and model assumptions.');
  add('markov','Stationary Markov chains','prob-4','A stationary probability distribution remains unchanged after a transition. In a two-state chain, probability flowing from A to B must balance the reverse flow.',
    'πA p = (1 − πA) q','a','Let P(A→B) = {n}/10 and P(B→A) = 0.3. Find the stationary probability of A.',a=>3/(a+3),
    'Replace πB by 1 − πA in the balance equation. Collect the πA terms and divide by p + q. The common factor 1/10 cancels.',
    'Does a stationary distribution guarantee convergence from every starting state?','No. A deterministic two-state alternation has a stationary distribution (1/2,1/2), yet a point mass oscillates. Aperiodicity matters.');

  unit('ml','Machine Learning','Machine learning','Linear algebra, derivatives and probability','Evaluate predictions, train models and reason about generalization');
  add('fscore','Precision, recall and F1','precision','Accuracy can hide missed rare events. Precision asks which positive predictions are correct. Recall asks which true positives were found.',
    'F1 = 2TP/(2TP + FP + FN)','TP','With {n} true positives, 2 false positives and 3 false negatives, compute F1.',n=>2*n/(2*n+5),
    'Double the number of true positives. Use that value as the numerator and add both error counts for the denominator. Report a fraction between zero and one.',
    'What happens if correct negatives are added?','F1 stays fixed because true negatives are absent from its formula. Accuracy can rise sharply even while positive-class performance stays unchanged.');
  add('loss','Cross-entropy and calibration','ml-1','Log loss evaluates probabilities, so it penalizes a confident wrong prediction much more than an uncertain one. Use natural logarithms to measure the loss in nats.',
    'L = −y ln p − (1 − y) ln(1 − p)','a','For a true positive label y = 1 and predicted probability {n}/10, compute binary cross-entropy.',a=>-Math.log(a/10),
    'The second term vanishes because 1 − y = 0. Divide a by 10 and take the negative natural logarithm.',
    'Which prediction minimizes expected loss if the true positive probability is q in (0,1)?','Differentiate the expected loss to get (p − q)/[p(1 − p)]. Its sign changes from negative to positive at p = q.');
  add('scaling','Scaling and data leakage','ml-4','Distance-based methods are sensitive to feature units. Fit preprocessing only to training data, then reuse the same transformation on held-out examples.',
    'z = (x − μtrain)/σtrain','x','A training feature has mean 5 and standard deviation 2. Find the standardized value of a test observation x = {n}.',x=>(x-5)/2,
    'Subtract the training mean. Divide the signed difference by the training standard deviation. Do not recompute statistics on the test set.',
    'Where should scaling happen in cross-validation?','Inside each fold, fit the scaler on that fold’s training subset. Applying a single scaler fitted to all folds leaks validation information.');
  add('pca','Principal component analysis','eigenvectors','PCA orders orthogonal directions by variance in centered data. The trace of the covariance matrix equals total variance.',
    'explained share = λ₁ / Σ λᵢ','a','A covariance matrix has eigenvalues 12, {n} and 1. What fraction of variance does the leading component explain?',a=>12/(13+a),
    'Identify the largest eigenvalue and divide it by the sum of all three. Return a fraction, not a percentage.',
    'Can a low-variance component still be useful for prediction?','Yes. PCA ignores labels. Two classes can be well separated along a low-variance direction while sharing a high-variance nuisance feature.');
  add('attention','Scaled dot-product attention','dot-product','Attention normalizes pairwise scores into weights. Scaling the dot products keeps score variance under control as key dimension grows.',
    'wᵢ = softmax(q·kᵢ / √d)','a','For d = 4 and raw scores ({n}, 0), compute the first attention weight.',a=>1/(1+Math.exp(-a/2)),
    'Divide the first score by 2. Divide its exponential by the sum of both exponentials. Subtracting the maximum score before exponentiating gives the same result.',
    'Why use a square root when scaling?','For independent centered unit-variance query and key components, the sum of d products has variance d. Dividing by √d gives variance one.');
  add('ensemble','Bias, variance and ensembles','ml-7','Averaging models reduces independent variation. Correlated errors persist, which limits the benefit of adding more models trained in similar ways.',
    'Var(mean) = σ²[ρ + (1 − ρ)/m]','m','Average {n} predictions, each with variance 4 and equal pairwise correlation 0.25 for distinct pairs. Find the variance of their mean.',m=>1+3/m,
    'Sum m diagonal variance terms and m(m − 1) off-diagonal covariances. Divide by m². Here each covariance is one.',
    'What remains as the ensemble grows without bound?','The common variance contribution ρσ² = 1 persists. Any bias shared by all learners also survives averaging.');

  unit('cs','Computer Science','Computer science','Binary representation, logic and basic programming','Systems, databases, networks and distributed computing');
  add('cache','Cache locality and access time','cs-5','A cache saves time when repeated or nearby addresses hit. Distinguish the cost paid on every access from the extra cost of a miss.',
    'AMAT = hit time + miss rate × miss penalty','a','A cache lookup takes 2 ns. Misses add 80 ns and occur on {n}% of accesses. Find mean access time in ns.',a=>2+.8*a,
    'Convert the percentage to a probability. Multiply by the extra delay, then add the base cost once.',
    'Can a larger cache slow down a workload?','Yes. If the extra hit latency exceeds the expected miss penalty saved, average access time increases.');
  add('cpu','Round-robin scheduling','cs-4','A round-robin scheduler cycles through ready tasks. A short time quantum improves responsiveness but increases switching overhead.',
    'useful fraction = q/(q + c)','q (ms)','A saturated processor completes full {n} ms quanta with a 0.5 ms switch after each. Find the useful fraction.',q=>q/(q+.5),
    'One full cycle contains a useful quantum plus one switch. Divide useful time by cycle length. Ignore startup and shutdown transients.',
    'Does a larger quantum always improve response time?','No. Other tasks may wait through more uninterrupted work before their next turn. Large quanta approach first-come scheduling for finite jobs.');
  add('joins','Relational joins and cardinality','cs-6','A matching pair produces one row in an inner join. Repeated join keys multiply counts, which can silently inflate aggregates.',
    '|R ⋈ S| = Σₖ countR(k) countS(k)','a','For keys A and B, table R has counts ({n}, 2) and S has (3, 4). Find the inner equijoin row count.',a=>3*a+8,
    'Multiply multiplicities within each key, then add across keys. Assume no nulls or other filters and retain duplicate rows.',
    'How does a uniqueness constraint on S change the bound?','Each R row can match at most one S row. The join cannot exceed the size of R, and a complete foreign-key match gives equality.');
  add('network','Bandwidth and latency','subnets','A link needs enough data in flight to stay busy while acknowledgments travel. The bandwidth–delay product estimates the required window.',
    'window in bytes = bits per second × RTT / 8','a','For a 10 Mbit/s link with a round trip time of {n} ms, find the bandwidth–delay product in bytes.',a=>1250*a,
    'Use decimal megabits. Multiply 10,000,000 by RTT divided by 1000, then convert bits to bytes. Ignore protocol overhead.',
    'If the sender window is half this product, what is the ideal throughput ceiling?','With a fixed RTT and no loss, throughput is at most window/RTT in bytes per second. This caps utilization near one half.');
  add('quorum','Quorums and replica overlap','cs-6','For N replicas, a read set and a write set must intersect if their sizes sum to more than N. Overlap is a set guarantee, not an ordering protocol.',
    'minimum overlap = max(0, R + W − N)','W','There are 10 replicas and every read contacts 7. A write reaches {n}. How many replicas must the two sets share at minimum?',w=>Math.max(0,w-3),
    'By inclusion–exclusion the union has R + W minus the overlap. Bound that union by N and clip the lower bound at zero.',
    'Why does intersection alone fail to guarantee linearizable reads?','A reader still needs rules for picking versions and handling concurrent or partial writes. An intersecting set can contain conflicting answers.');
  add('queue','Queueing and saturation','prob-3','In a stable M/M/1 queue, arrivals are Poisson, service times exponential and a single server handles requests. Mean delay grows rapidly near capacity.',
    'E[T] = 1/(μ − λ),   λ < μ','λ (jobs/s)','A server completes 10 jobs per second on average when busy. With {n} arrivals per second, find mean time in the system in seconds.',a=>1/(10-a),
    'Check that the arrival rate is below capacity. Invert the spare rate. This includes waiting and service. Subtract 1/μ for waiting alone.',
    'What happens at λ = μ?','There is no stationary queue-length distribution with finite mean. Plugging into the formula is invalid because the stability condition fails.');

  function parse(text){
    const s=String(text).trim().replaceAll('−','-').replaceAll(',','.');
    const parts=s.split('/');
    if(parts.length>2||!parts.every(x=>/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(x.trim())&&Number.isFinite(+x)))return NaN;
    return +parts[0]/(parts.length===2?+parts[1]:1);
  }
  function correct(x,y){return Number.isFinite(x)&&Number.isFinite(y)&&Math.abs(x-y)<=0.0005000001;}
  function valid(data){
    return !!data&&typeof data==='object'&&!Array.isArray(data)&&Object.entries(data).every(([id,r])=>
      Object.hasOwn(ids,id)&&r&&typeof r==='object'&&!Array.isArray(r)&&Object.entries(r).every(([k,v])=>
        k==='note'?typeof v==='string'&&v.length<=1200:(k==='star'||k==='guided')?typeof v==='boolean':
        k==='status'?['review','passed'].includes(v):k==='variant'?Number.isInteger(v)&&v>=1&&v<=9:false));
  }
  return {courses,topics,ids,valid,correct,parse};
})();
