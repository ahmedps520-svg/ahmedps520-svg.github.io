/* The questions in the school's own Grade 8 maths revision pack (AGS Mathematics Department, 2026-27).
   The pack has no answers in it, so every answer here was worked out and then checked a second time.
   The pack does not print marks per question either: the marks are a guide, one for each step. */
window.PACK = (function () {
  const r = String.raw, A = 'algebra', G = 'geometry', N = 'number';
  const m = (s, l, q, o, a, why) => ({ s, l, type: 'mcq', q, o, a, why });
  const w = (s, l, cmd, q, ms, x) => Object.assign({ s, l, type: 'written', cmd, q, ms, marks: ms.length }, x);
  const tf = rows => '<table class="tbl tf"><tr><th>Statement</th><th>True</th><th>False</th></tr>' + rows.map(x => `<tr><td>${x}</td><td></td><td></td></tr>`).join('') + '</table>';
  return [
    /* 2.1 */
    m(A, 'a21', 'Simplify $x^4*x^5$', ['$x^{20}$', '$2x^9$', '$x^9$', '$x^1$'], 2, 'Add the powers: 4 + 5 = 9.'),
    m(A, 'a21', r`Simplify $18a^6\div 3a^2$`, ['$6a^4$', '$6a^3$', '$15a^4$', '$6a^8$'], 0, '18 ÷ 3 = 6 and 6 − 2 = 4.'),
    m(A, 'a21', 'Simplify $(y^3)^4$', ['$y^7$', '$y^{81}$', '$4y^3$', '$y^{12}$'], 3, 'Multiply the powers: 3 × 4 = 12.'),
    w(A, 'a21', 'Simplify', 'Simplify. Write your answer with a <b>positive</b> index.<br>$a^{-3}*a^{-4}*a^5$', ['$a^{-2}$', r`$\frac{1}{a^2}$`]),
    w(A, 'a21', 'True or false', 'Check True or False for each statement.' + tf(['$7^0=1$', '$x^{-3}=-x^3$', '$(2a^3)^2=4a^6$', r`$a^8\div a^2=a^4$`]), ['$7^0=1$ is <b>true</b>', r`$x^{-3}=-x^3$ is <b>false</b>. It is $\frac{1}{x^3}$`, '$(2a^3)^2=4a^6$ is <b>true</b>', r`$a^8\div a^2=a^4$ is <b>false</b>. It is $a^6$`]),
    w(A, 'a21', 'Simplify', r`Simplify, leaving each answer in index form.<br>(a) $4p^3*5p^2$<br>(b) $24m^7\div 6m^3$<br>(c) $(3x^4)^2$<br>(d) $a^5*a^{-2}\div a$`, ['(a) $20p^5$', '(b) $4m^4$', '(c) $9x^8$', '(d) $a^2$']),
    w(A, 'a21', 'Collect like terms', 'Collect like terms together and simplify.<br>(a) $3x+2y+4x+7y$<br>(b) $2xy+7pq-3xy+pq$<br>(c) $3x^2-x^3-2x^2-x^3$', ['(a) $7x+9y$', '(b) $8pq-xy$', '(c) $x^2-2x^3$']),
    w(A, 'a21', 'Explain', 'Here is Bilal’s homework. Each answer is <b>wrong</b>. Explain each mistake and write the correct answer.<br>(a) $5y^0=1$<br>(b) $(4x^3)^2=4x^6$<br>(c) $3a^2*2a^4=6a^8$', ['(a) Only the $y$ has the power 0, not the 5', '(a) 5', '(b) He did not square the 4', '(b) $16x^6$', '(c) He multiplied the powers. They must be added', '(c) $6a^6$']),
    w(A, 'a21', 'Match', r`Match each expression to the equivalent one on the right. One on the right is <b>not</b> used.<table class="tbl tf"><tr><th>Expression</th><th>Choose from</th></tr><tr><td>$a^4*a^3$</td><td>$a^9$</td></tr><tr><td>$(a^2)^5$</td><td>$a^4$</td></tr><tr><td>$a^{12}\div a^3$</td><td>$a^{10}$</td></tr><tr><td>$a^6*a^{-2}$</td><td>$a^{36}$</td></tr><tr><td></td><td>$a^7$</td></tr></table>`, ['$a^4*a^3$ and $a^7$', '$(a^2)^5$ and $a^{10}$', r`$a^{12}\div a^3$ and $a^9$`, '$a^6*a^{-2}$ and $a^4$'], { tip: '$a^{36}$ is the one not used.' }),
    /* 2.2 */
    m(A, 'a22', r`Simplify $\frac{a}{3}+\frac{a}{6}$`, [r`$\frac{2a}{9}$`, r`$\frac{a}{2}$`, r`$\frac{a}{9}$`, r`$\frac{a}{18}$`], 1, r`$\frac{2a}{6}+\frac{a}{6}=\frac{3a}{6}=\frac{a}{2}$`),
    m(A, 'a22', r`Simplify $\frac{5}{a}-\frac{2}{a}$`, [r`$\frac{3}{2a}$`, r`$\frac{7}{a}$`, r`$\frac{3}{a}$`, r`$\frac{3}{a^2}$`], 2, 'Same denominator, so 5 − 2 = 3 over a.'),
    m(A, 'a22', r`What is the lowest common denominator of $\frac{3}{2a}$ and $\frac{5}{4b}$?`, ['$8ab$', '$4ab$', '$2a+4b$', '$6ab$'], 1, 'The LCM of 2 and 4 is 4, and you need both letters.'),
    w(A, 'a22', 'Write', r`Write each of these as a single fraction.<br>(a) $\frac{x}{3}+\frac{y}{4}$<br><br>(b) $\frac{3}{a}+\frac{a}{2}$<br><br>(c) $3+\frac{2}{y}$`, [r`(a) $\frac{4x+3y}{12}$`, r`(b) $\frac{6+a^2}{2a}$`, r`(c) $\frac{3y+2}{y}$`]),
    w(A, 'a22', 'Simplify', r`Simplify.<br>(a) $\frac{20x+15y}{5}$<br><br>(b) $\frac{14x-21}{7}$<br><br>(c) $\frac{3(4a+2b)}{6}$`, ['(a) $4x+3y$', '(b) $2x-3$', '(c) $2a+b$']),
    w(A, 'a22', 'Write', r`Write as a single fraction in its simplest form.<br>$\frac{x+2}{3}+\frac{x+1}{4}$`, [r`$\frac{4(x+2)+3(x+1)}{12}$`, r`$\frac{7x+11}{12}$`]),
    w(A, 'a22', 'Explain', r`Omar writes $\frac{a}{3}+\frac{a}{5}=\frac{2a}{8}$. Explain Omar’s mistake and write the correct answer.`, ['He added the denominators. He needs a common denominator (15)', r`$\frac{8a}{15}$`]),
    w(A, 'a22', 'Choose', r`Which fractions are equivalent to $2x+3$?<table class="tbl tf"><tr><th>Fraction</th><th>Equivalent?</th></tr><tr><td>$\frac{4x+6}{2}$</td><td></td></tr><tr><td>$\frac{2x+6}{2}$</td><td></td></tr><tr><td>$\frac{6x+9}{3}$</td><td></td></tr><tr><td>$\frac{8x+3}{4}$</td><td></td></tr></table>`, [r`$\frac{4x+6}{2}$: yes`, r`$\frac{2x+6}{2}$: no, it is $x+3$`, r`$\frac{6x+9}{3}$: yes`, r`$\frac{8x+3}{4}$: no, 3 is not divisible by 4`]),
    /* 2.3 */
    m(A, 'a23', 'Expand and simplify $(x+2)(x+5)$', ['$x^2+10$', '$x^2+7x+7$', '$2x+7$', '$x^2+7x+10$'], 3, '2 + 5 = 7 and 2 × 5 = 10.'),
    m(A, 'a23', 'Expand and simplify $(x-3)(x+4)$', ['$x^2-x-12$', '$x^2+x-12$', '$x^2+7x-12$', '$x^2+x+12$'], 1, '−3 + 4 = 1 and −3 × 4 = −12.'),
    m(A, 'a23', 'Expand $(x+6)^2$', ['$x^2+36$', '$x^2+6x+36$', '$x^2+12x+36$', '$x^2+12x+12$'], 2, 'Write it twice: $x^2+6x+6x+36$.'),
    w(A, 'a23', 'Complete', r`Complete this statement.<br>$x^2-81=(x+\box)(x-\box)$`, ['9']),
    w(A, 'a23', 'Expand', 'Expand and simplify.<br>(a) $(x+4)(x+6)$<br>(b) $(x-5)(x-2)$<br>(c) $(x+3)(x-8)$<br>(d) $(x-9)^2$<br>(e) $(x+7)(x-7)$', ['(a) $x^2+10x+24$', '(b) $x^2-7x+10$', '(c) $x^2-5x-24$', '(d) $x^2-18x+81$', '(e) $x^2-49$']),
    w(A, 'a23', 'Write', 'Write down an expression for the area of this rectangle. Expand and simplify your answer.', ['$(x+8)(x-3)$', '$x^2+5x-24$'], { fig: 'rect:x + 8:x - 3' }),
    w(A, 'a23', 'Work out', '$(x-1)(x+1)=x^2-1$<br>Use this result to work out each product <b>without</b> a calculator. Show your method.<br>(a) 49 × 51<br>(b) 29 × 31<br>(c) 99 × 101', ['(a) $50^2-1=2499$', '(b) $30^2-1=899$', '(c) $100^2-1=9999$']),
    w(A, 'a23', 'True or false', 'Check True or False for each statement.' + tf(['$(x+3)^2=x^2+9$', '$(x-2)(x+2)=x^2-4$', '$(x+1)(x+5)=x^2+6x+5$', '$(x-4)^2=x^2-8x-16$']), ['<b>False.</b> The $6x$ is missing', '<b>True</b>', '<b>True</b>', '<b>False.</b> The end should be +16']),
    /* 3.2 */
    m(G, 'g32', 'To construct an angle of <b>30°</b>, you can first construct an angle of 60° and then', ['bisect it', 'double it', 'add 30°', 'draw a parallel line'], 0, 'Half of 60° is 30°.'),
    m(G, 'g32', 'Which angle do you make when you <b>bisect</b> a right angle?', ['30°', '90°', '45°', '60°'], 2, '90 ÷ 2 = 45.'),
    m(G, 'g32', 'To construct a 60° angle at X, you draw an arc centred at X that cuts the line at A. What do you do <b>next</b>?', ['Draw a longer arc centred at X', 'Measure 60° with a protractor', 'Join X to A', 'Keep the same radius and draw an arc centred at A'], 3, 'Equal radii make an equilateral triangle, so the angle is 60°.'),
    w(G, 'g32', 'Construct', 'Draw a line LM on paper (the pack’s line is about 8 cm).<br>Using a <b>ruler and compasses only</b>, construct the perpendicular bisector of LM. Do not rub out your construction arcs.', ['Two pairs of crossing arcs with the same radius, centred at L and at M', 'Straight line through both crossings'], { msfig: 'con:pb:LM' }),
    w(G, 'g32', 'Construct', 'Draw an angle ABC of about 80° on paper.<br>Using a <b>ruler and compasses only</b>, construct the bisector of angle ABC.', ['Arc centred at B across both arms, then two equal arcs that cross', 'Line from B through the crossing, making two equal halves'], { msfig: 'con:ab:ABC:80' }),
    w(G, 'g32', 'Construct', 'Draw a line and mark a point X on it.<br>Using a <b>ruler and compasses only</b>, construct an angle of <b>60°</b> at X.', ['Long arc centred at X, and an arc with the same radius centred where it cuts the line', 'Line from X through the crossing, at 60° (within 2°)'], { msfig: 'con:a60:X' }),
    w(G, 'g32', 'Explain', 'Huda wants to draw the perpendicular bisector of the line AB. She draws an arc of radius 5 cm centred at A and an arc of radius 6 cm centred at B. She joins the points where the arcs cross.<br>Explain why Huda’s line is <b>not</b> the perpendicular bisector of AB.', ['The arcs must have the same radius', 'Her crossing points are nearer to A than to B (5 cm and 6 cm), so the line does not pass through the midpoint'], { fig: 'huda' }),
    w(G, 'g32', 'Explain', 'Explain how to construct an angle of <b>30°</b> using only a ruler and compasses.', ['Construct an angle of 60°: an arc from the point, then an arc with the same radius from where it cuts the line', 'Bisect the 60° angle with two equal arcs'], { msfig: 'con:a30' }),
    /* 7.4 */
    m(N, 'n74', 'Which shows <b>0.272727…</b> correctly using dot notation?', [r`$0.2\dot{7}$`, r`$0.\dot{2}\dot{7}$`, r`$0.\dot{2}7$`, '$0.27$'], 1, 'Dots go over the first and last digits of the block 27.'),
    m(N, 'n74', 'Which fraction is equivalent to a <b>terminating</b> decimal?', [r`$\frac{5}{6}$`, r`$\frac{2}{9}$`, r`$\frac{4}{7}$`, r`$\frac{7}{40}$`], 3, '40 = 2 × 2 × 2 × 5, so only 2s and 5s.'),
    m(N, 'n74', r`$\frac{1}{9}=0.\dot{1}$. Which is equal to $\frac{5}{9}$?`, ['$0.5$', r`$0.\dot{0}\dot{5}$`, r`$0.\dot{5}$`, r`$0.\dot{1}\dot{5}$`], 2, '5 × 0.111… = 0.555…'),
    w(N, 'n74', 'Convert', r`Use these facts to convert each fraction to a recurring decimal.<br>$\frac{1}{99}=0.\dot{0}\dot{1}$ $\q\frac{1}{999}=0.\dot{0}0\dot{1}$<br><br>(a) $\frac{17}{99}$ &emsp; (b) $\frac{8}{99}$ &emsp; (c) $\frac{41}{999}$`, [r`(a) $0.\dot{1}\dot{7}$`, r`(b) $0.\dot{0}\dot{8}$`, r`(c) $0.\dot{0}4\dot{1}$`]),
    w(N, 'n74', 'Complete', r`Complete the table.<table class="tbl tf"><tr><th>Fraction</th><th>Simplest form</th><th>Denominator as a product of primes</th><th>Terminating or recurring?</th></tr><tr><td>$\frac{9}{24}$</td><td></td><td></td><td></td></tr><tr><td>$\frac{7}{50}$</td><td></td><td></td><td></td></tr><tr><td>$\frac{10}{66}$</td><td></td><td></td><td></td></tr></table>`, [r`$\frac{9}{24}=\frac{3}{8}$, 2 × 2 × 2, <b>terminating</b>`, r`$\frac{7}{50}$ is already in simplest form, 2 × 5 × 5, <b>terminating</b>`, r`$\frac{10}{66}=\frac{5}{33}$, 3 × 11, <b>recurring</b>`]),
    w(N, 'n74', 'Explain', r`Ahmed says, “$\frac{21}{28}$ is a recurring decimal because 28 = 2 × 2 × 7 has a factor of 7.”<br>Is Ahmed correct? Write Yes or No, and explain how you know.`, [r`No. He did not simplify first: $\frac{21}{28}=\frac{3}{4}$`, '4 = 2 × 2 has only 2s, so it terminates (0.75)']),
    w(N, 'n74', 'Find', r`$n$ is a whole number from 1 to 11.<br>$\frac{n}{12}$ is equivalent to a <b>terminating</b> decimal.<br>Find <b>one</b> possible value of $n$.`, ['12 = 2 × 2 × 3, so the 3 must cancel', 'Any one of 3, 6 or 9']),
    /* 9.1 */
    m(G, 'g91', 'What is the sum of the interior angles of a <b>hexagon</b>?', ['360°', '540°', '720°', '1080°'], 2, '(6 − 2) × 180° = 720°.'),
    m(G, 'g91', 'What is the size of each exterior angle of a <b>regular decagon</b>?', ['144°', '18°', '72°', '36°'], 3, '360° ÷ 10 = 36°.'),
    m(G, 'g91', 'Each exterior angle of a regular polygon is <b>40°</b>. How many sides does it have?', ['9', '40', '4', '140'], 0, '360 ÷ 40 = 9.'),
    w(G, 'g91', 'Complete', 'Complete the table.<table class="tbl tf"><tr><th>Polygon</th><th>Sides</th><th>Sum of exterior</th><th>Sum of interior</th><th>Exterior (regular)</th><th>Interior (regular)</th></tr>' + ['Pentagon', 'Hexagon', 'Nonagon', 'Decagon'].map(x => `<tr><td>${x}</td><td></td><td></td><td></td><td></td><td></td></tr>`).join('') + '</table>', ['Pentagon: 5, 360°, 540°, 72°, 108°', 'Hexagon: 6, 360°, 720°, 60°, 120°', 'Nonagon: 9, 360°, 1260°, 40°, 140°', 'Decagon: 10, 360°, 1440°, 36°, 144°']),
    w(G, 'g91', 'Work out', 'The diagram shows a pentagon. Work out the value of $x$.', ['$540-(110+100+95+125)$', '$x=110$'], { fig: 'irr:packpent' }),
    w(G, 'g91', 'True or false', 'Check True or False for each statement.' + tf(['The interior angles of a pentagon add up to 540°.', 'Each exterior angle of a regular hexagon is 120°.', 'A regular polygon can have an exterior angle of 25°.', 'The exterior angles of any polygon add up to 360°.']), ['<b>True</b>', '<b>False.</b> It is 60°. 120° is the interior angle', '<b>False.</b> 360 ÷ 25 = 14.4, not a whole number', '<b>True</b>']),
    w(G, 'g91', 'Explain', 'Can a regular polygon have an interior angle of <b>110°</b>? Write Yes or No, and explain how you know.', ['Exterior angle would be 180° − 110° = 70°', 'No, because 360 ÷ 70 is not a whole number (5.14…)'])
  ];
})();
/* the pack's questions also appear in each lesson's quiz and exam questions */
(function () {
  const byId = {};
  window.SUBJECTS.forEach(s => s.lessons.forEach(l => byId[l.id] = l));
  window.PACK.forEach(p => {
    if (p.type === 'mcq') byId[p.l].mcq.push([p.q, p.o, p.a, p.why, 'pack']); else byId[p.l].exam.push(Object.assign({ pack: true }, p));
  });
})();
