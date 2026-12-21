"use strict";
function guide7(en,title,ur){
 addLesson(...en);
 urduTitles.push(title);
 urdu.push([...ur.slice(0,5),en[6],ur[5]]);
}
guide7(['∮ P dx + Q dy = ∬ (Qₓ − Pᵧ) dA',
 'Green’s theorem relates counterclockwise circulation around a simple closed curve to the sum of local rotation over its interior. The field needs continuous first partial derivatives throughout the region. Here P = −ay and Q = ax, so the curl is 2a.',
 'Follow the gold path. Double the radius and check the full integrals. Reversing the path also reverses the signed area element. Progress only moves the tracer.',
 'At a = 1 and R = 2, curl × area gives 2 × 4π = 8π. Along the circle, F · dr = 4 dt, giving the same result from 0 to 2π.',
 'What happens when the radius doubles at fixed nonzero a?','Doubles|Quadruples|Stays fixed',1,'Disk area scales with the square of the radius.'],
 'گرین کا قضیہ',['بند منحنی پر میدان کی گردش اندرونی حصے میں کرل کے تکمل کے برابر ہے۔ مثبت سمت گھڑی کی سوئیوں کے الٹ ہے۔','رداس دوگنا کریں اور دونوں تکمل دیکھیں۔','جب رداس دو اور قوت ایک ہو تو رقبہ چار پائی اور گردش آٹھ پائی ہے۔','رداس دوگنا کرنے سے گردش کتنی ہو گی؟','دوگنی|چار گنا|وہی','رقبہ رداس کے مربع کے مطابق بڑھتا ہے۔']);
guide7(['∮ F · dr = ∬ (∇ × F) · n dS',
 'Stokes’ theorem connects circulation along the boundary to the flux of curl through an oriented surface. Use the right-hand rule to pair the path with its normal. Here curl F = (0,0,2a). Its component along the tilted normal is 2a cos θ.',
 'Tilt the disk to 90°. Drag to rotate the view. Compare the full integrals, then flip both orientations.',
 'With R = 2, a = 1 and θ = 60°, the normal component is 1. The flux and circulation both equal 4π.',
 'At a tilt of 90°, what is the circulation?','Zero|2π|4π',0,'The curl is perpendicular to the normal.'],
 'سٹوکس کا قضیہ',['سطح کے کنارے پر گردش اس سطح سے گزرنے والے کرل کے بہاؤ کے برابر ہے۔ سمت دائیں ہاتھ کے اصول سے چنیں۔','سطح کو نوے درجے تک جھکائیں۔','دو رداس اور ساٹھ درجے پر، قوت ایک ہو تو گردش چار پائی ہے۔','نوے درجے پر گردش کتنی ہے؟','صفر|دو پائی|چار پائی','کرل اور عمود ایک دوسرے پر قائمہ ہیں۔']);
guide7(['∯ F · n dS = ∭ div F dV',
 'For a smooth field on a solid, the net outward flux across its closed surface equals the integral of divergence inside. For F = a(x,y,z), each coordinate contributes a, so divergence is 3a.',
 'Make a negative to see a sink. Double the radius. The boundary grows in area and the field gets stronger at the boundary.',
 'On the unit sphere with a = 1, outward normal flux per unit area is 1. Hence flux = 4π. Inside, 3 × 4π/3 = 4π.',
 'If a is negative, the net outward flux is…','Positive|Zero|Negative',2,'The vectors point into the sphere.'],
 'ڈائیورجنس کا قضیہ',['بند سطح سے باہر بہاؤ، اندرونی حجم میں ڈائیورجنس کے تکمل کے برابر ہے۔','قوت منفی کریں اور تیروں کی سمت دیکھیں۔','اکائی کرہ پر قوت ایک ہو تو بہاؤ چار پائی ہے۔','منفی قوت پر باہر کا بہاؤ کیسا ہے؟','مثبت|صفر|منفی','تیر اندر کی طرف ہیں۔']);
guide7(['h(k) = k mod 10',
 'Store a key in its remainder slot. When another key occupies it, probe the next slot, wrapping from 9 to 0. This table keeps one copy of each key.',
 'Enter 19, 29, 39 and step forward. Watch the probe wrap around.',
 '12, 25, 15 occupy slots 2, 5, 6. A second 25 is already present and does not take another slot.',
 'After 19, where does 29 go?','0|9|1',0,'Slot 9 is occupied, so the next slot is 0.'],
 'ہیش ٹیبل',['باقی ماندہ عدد سے جگہ چنیں۔ اگر جگہ بھری ہو تو اگلی دیکھیں۔','انیس اور انتیس داخل کریں۔','بارہ کی جگہ دو اور پچیس کی جگہ پانچ ہے۔','انیس کے بعد انتیس کہاں ہو گا؟','صفر|نو|ایک','نو کے بعد پہلی جگہ صفر ہے۔']);
guide7(['d(v) ← min(d(v), d(u) + w)',
 'Dijkstra’s algorithm finds shortest paths with nonnegative edge weights. Settle the vertex with the smallest tentative distance and try to improve its neighbors. The distance becomes final when the vertex is settled.',
 'Change the C–E edge cost from 3 to 12. Look for a new route to F.',
 'A to C costs 2 and C to B costs 1. Their sum 3 beats the direct cost 4.',
 'Which unsettled vertex is chosen next?','Largest degree|Smallest distance|Last discovered',1,'With nonnegative costs, a later detour cannot lower that minimum.'],
 'مختصر ترین راستہ',['ڈائکسٹرا غیر منفی وزن والے گراف میں کم ترین فاصلہ تلاش کرتا ہے۔','راستے کی قیمت تین سے بارہ کریں۔','دو اور ایک کا مجموعہ تین ہے جو چار سے کم ہے۔','اگلی چوٹی کیسے چنیں؟','زیادہ روابط|کم ترین فاصلہ|آخری دریافت','منفی وزن نہ ہو تو یہ فاصلہ حتمی ہے۔']);
guide7(['μ = Σx / n   ·   σ² = Σ(x − μ)² / n',
 'The mean uses every value. The median is the middle of sorted data. Sample variance divides by n − 1. Quartiles interpolate at index (n − 1)p. Box whiskers show min and max. Histogram bins include their left edge and the last bin includes the maximum.',
 'Enter 1, 2, 3, 4, 100. Compare the mean and median, then try the box plot.',
 'The sum is 110. Divide by five for a mean of 22. The middle value is 3.',
 'Which is less affected by a single extreme value?','Mean|Range|Median',2,'The median depends on rank.'],
 'بیانی شماریات',['اوسط کے لیے مجموعے کو تعداد پر تقسیم کریں۔ میڈین ترتیب میں درمیانی عدد ہے۔','ایک بہت بڑا عدد شامل کریں۔','ایک، دو اور نو کا میڈین دو ہے۔','کس پر انتہائی عدد کا اثر کم ہے؟','اوسط|پھیلاؤ|میڈین','میڈین ترتیب پر منحصر ہے۔']);
guide7(['P(X=k) = C(n,k) pᵏ (1−p)ⁿ⁻ᵏ',
 'Count successes in n independent trials with the same probability p. The gold bar is exactly k. Add the bars to its left for the inclusive lower tail.',
 'Try ten fair coin flips and set k to five. Then change p.',
 'Two fair flips have four equally likely outcomes. Two give exactly one head, so P(X=1) = 1/2.',
 'Expected heads in 10 fair flips?','5|10|2',0,'The expected count is n times p.'],
 'دو حدی تقسیم',['آزاد تجربوں میں کامیابی کا امکان ہر بار برابر ہے۔','دس بار سکہ اچھالنے کی مثال آزمائیں۔','دو بار میں ایک چت کا امکان نصف ہے۔','دس بار میں کتنے چت متوقع ہیں؟','پانچ|دس|دو','تعداد کو امکان سے ضرب دیں۔']);
guide7(['z = (x − μ) / σ',
 'For a normal variable, probability is area under the density curve. Subtract the cumulative probabilities at the ordered limits. The display covers four standard deviations each way. The numerical probabilities include the tails.',
 'Start at μ = 0, σ = 1, limits −1 and 1. Double σ without changing the limits.',
 'With μ = 10 and σ = 2, x = 14 is two standard deviations above the mean.',
 'Approximately what fraction lies within one standard deviation?','50%|68%|95%',1,'The standard normal area between −1 and 1 is about 0.6827.'],
 'نارمل تقسیم',['منحنی کے نیچے رقبہ امکان بتاتا ہے۔','حدیں قائم رکھ کر معیاری انحراف بڑھائیں۔','اوسط دس اور انحراف دو ہو تو چودہ کا زیڈ سکور دو ہے۔','ایک معیاری انحراف کے اندر کتنا حصہ ہے؟','نصف|اڑسٹھ فیصد|پچانوے فیصد','دونوں حدوں کے درمیان رقبہ تقریباً اڑسٹھ فیصد ہے۔']);
guide7(['ŷ = mx + b   ·   residual = y − ŷ',
 'Least squares minimizes the sum of squared vertical errors. Pearson r describes linear association, not cause. Correlation and R² are unavailable for a constant response.',
 'Enter 1,2; 2,4; 3,6. Add 4,1 and compare the slope and residuals.',
 'For (1,2) and (3,6), slope = (6−2)/(3−1) = 2 and the intercept is zero.',
 'What does this line minimize?','Slope|Horizontal distance|Sum of squared residuals',2,'Each vertical error is squared before summing.'],
 'خطی رجعت',['بہترین لکیر عمودی فرق کے مربعوں کا مجموعہ کم کرتی ہے۔','ایک دور کا نقطہ شامل کریں۔','دو اکائی دائیں اور چار اوپر جائیں تو ڈھلوان دو ہے۔','کون سی مقدار کم ہوتی ہے؟','ڈھلوان|افقی فاصلہ|فرق کے مربعوں کا مجموعہ','ہر عمودی فرق کا مربع لیا جاتا ہے۔']);
guide7(['P(A | +) = P(+ | A) P(A) / P(+)',
 'Of all positive results, what share actually belong to group A? The first two bars show rates within each group. The last bar compares the two positive counts. These are hypothetical inputs.',
 'Lower the prevalence while keeping both rates fixed. Watch the share of false positives grow.',
 'Out of 10,000, let 20% have A. An 80% hit rate gives 1,600 true positives. A 10% false rate adds 800, so the answer is 1,600/2,400.',
 'Which count is the denominator?','All positives|All people|Only true positives',0,'Conditioning on a positive restricts the sample to that group.'],
 'بیز کا قضیہ',['تمام مثبت نتائج میں درست مثبت نتائج کا تناسب معلوم کریں۔','گروہ کا تناسب کم کریں۔','دو درست اور ایک غلط مثبت ہو تو جواب دو تہائی ہے۔','تقسیم کس سے کریں؟','تمام مثبت نتائج|تمام لوگ|صرف درست مثبت','شرط میں صرف مثبت نتائج شامل ہیں۔']);
paths.stats='M3 3v18h18M8 16v-4m5 4V6m5 10V9';
