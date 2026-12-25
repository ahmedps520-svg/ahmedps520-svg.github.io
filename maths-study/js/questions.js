/* Every quiz and exam question, by lesson. Written after the school's revision pack arrived (25 Dec):
   same question types as the pack with new numbers, plus a few that go a little further.
   mcq: [question, options, index of the right one, why]   exam: {cmd, q, marks, ms, fig, msfig, tip} */
(function () {
  const r = String.raw;
  const tf = rows => '<table class="tbl tf"><tr><th>Statement</th><th>True</th><th>False</th></tr>' + rows.map(x => `<tr><td>${x}</td><td></td><td></td></tr>`).join('') + '</table>';
  const Q = {};
  Q.a21 = {
    mcq: [
      [r`Simplify $m^7*m^2$`, ['$m^9$', '$m^{14}$', '$2m^9$', '$m^5$'], 0, 'Multiplying: add the powers, 7 + 2 = 9.'],
      [r`Simplify $30c^9\div 5c^3$`, ['$6c^6$', '$6c^3$', '$25c^6$', '$6c^{12}$'], 0, '30 ÷ 5 = 6 and 9 − 3 = 6.'],
      [r`Simplify $(k^5)^3$`, ['$k^{15}$', '$k^8$', '$k^{125}$', '$3k^5$'], 0, 'A power of a power: multiply, 5 × 3 = 15.'],
      [r`Simplify $(2y^4)^3$`, ['$8y^{12}$', '$2y^{12}$', '$6y^{12}$', '$8y^7$'], 0, 'Cube the 2 as well: $2^3=8$. Then 4 × 3 = 12.'],
      [r`Simplify $4n^0$`, ['$4$', '$1$', '$0$', '$4n$'], 0, 'Only the $n$ has the power 0, so it is 4 × 1 = 4.'],
      [r`Simplify $b^{-2}*b^{-3}*b^4$. Write your answer with a positive index.`, [r`$\frac{1}{b}$`, '$b$', '$b^9$', r`$\frac{1}{b^9}$`], 0, r`−2 − 3 + 4 = −1, and $b^{-1}=\frac{1}{b}$.`],
      [r`Simplify $a^7*a^{-3}\div a$`, ['$a^3$', '$a^4$', '$a^5$', '$a^{11}$'], 0, 'A letter on its own has power 1: 7 − 3 − 1 = 3.'],
      [r`Which is equal to $x^{-2}$?`, [r`$\frac{1}{x^2}$`, '$-x^2$', '$-2x$', r`$\frac{1}{2x}$`], 0, 'A negative index means one over the positive power.'],
      [r`Simplify $5xy+2pq-7xy+pq$`, ['$3pq-2xy$', '$3pq+2xy$', '$2pq-2xy$', '$12xy+3pq$'], 0, '5xy − 7xy = −2xy, and 2pq + pq = 3pq.'],
      [r`Simplify $4x^2-x^3-x^2-2x^3$`, ['$3x^2-3x^3$', '$3x^2-x^3$', '$3x^2+3x^3$', '$0$'], 0, '$x^2$ and $x^3$ are not like terms, so keep them apart.']
    ],
    exam: [
      { cmd: 'Simplify', q: r`Simplify. Write your answer with a <b>positive</b> index.<br>$n^{-6}*n^2*n^{-1}$`, marks: 2, ms: ['$n^{-5}$', r`$\frac{1}{n^5}$`] },
      { cmd: 'True or false', q: 'Write True or False for each statement.' + tf(['$9^0=1$', '$x^{-2}=-x^2$', '$(3a^4)^2=9a^8$', r`$a^{10}\div a^5=a^2$`]), marks: 4, ms: ['$9^0=1$ is <b>true</b>', r`$x^{-2}=-x^2$ is <b>false</b>. It is $\frac{1}{x^2}$`, '$(3a^4)^2=9a^8$ is <b>true</b>', r`$a^{10}\div a^5=a^2$ is <b>false</b>. Subtract the powers to get $a^5$`] },
      { cmd: 'Simplify', q: r`Simplify, leaving each answer in index form.<br>(a) $7t^2*3t^6$<br>(b) $36w^8\div 9w^2$<br>(c) $(4x^5)^2$<br>(d) $a^6*a^{-4}\div a$`, marks: 4, ms: ['(a) $21t^8$', '(b) $4w^6$', '(c) $16x^{10}$', '(d) $a$'], tip: 'In (d), ÷ $a$ means ÷ $a^1$, so take away one more.' },
      { cmd: 'Collect like terms', q: 'Collect like terms together and simplify.<br>(a) $5x+3y+x+4y$<br>(b) $4ab+6cd-5ab+2cd$<br>(c) $5x^2-x^3-2x^2-3x^3$', marks: 3, ms: ['(a) $6x+7y$', '(b) $8cd-ab$', '(c) $3x^2-4x^3$'] },
      { cmd: 'Explain', q: 'Here is Layla’s homework. Each answer is <b>wrong</b>. Explain each mistake and write the correct answer.<br>(a) $8k^0=1$<br>(b) $(2x^5)^3=6x^{15}$<br>(c) $5a^3*2a^2=10a^6$', marks: 6, ms: ['(a) Only the $k$ has the power 0, not the 8', '(a) 8', '(b) She multiplied 2 by 3. It must be cubed: $2^3=8$', '(b) $8x^{15}$', '(c) She multiplied the powers. They must be added', '(c) $10a^5$'], tip: 'Say what went wrong and give the right answer. They are separate marks.' },
      { cmd: 'Match', q: r`Match each expression on the left to its equivalent. One on the right is <b>not</b> used.<table class="tbl tf"><tr><th>Expression</th><th>Choose from</th></tr><tr><td>$a^5*a^3$</td><td>$a^{45}$</td></tr><tr><td>$(a^3)^4$</td><td>$a^5$</td></tr><tr><td>$a^{15}\div a^5$</td><td>$a^{12}$</td></tr><tr><td>$a^9*a^{-4}$</td><td>$a^8$</td></tr><tr><td></td><td>$a^{10}$</td></tr></table>`, marks: 4, ms: ['$a^5*a^3$ and $a^8$', '$(a^3)^4$ and $a^{12}$', r`$a^{15}\div a^5$ and $a^{10}$`, '$a^9*a^{-4}$ and $a^5$'] },
      { cmd: 'Find', q: 'Find the value of $n$.<br>$3^n*3^{-2}=3^5$', marks: 1, ms: ['$n=7$'] }
    ]
  };
  Q.a22 = {
    mcq: [
      [r`Simplify $\frac{a}{2}+\frac{a}{10}$`, [r`$\frac{3a}{5}$`, r`$\frac{2a}{12}$`, r`$\frac{a}{20}$`, r`$\frac{a}{12}$`], 0, r`$\frac{5a}{10}+\frac{a}{10}=\frac{6a}{10}=\frac{3a}{5}$`],
      [r`Simplify $\frac{9}{a}-\frac{4}{a}$`, [r`$\frac{5}{a}$`, r`$\frac{5}{2a}$`, r`$\frac{13}{a}$`, r`$\frac{5}{a^2}$`], 0, 'Same denominator, so keep it and subtract the tops.'],
      [r`What is the lowest common denominator of $\frac{1}{4x}$ and $\frac{3}{6y}$?`, ['$12xy$', '$24xy$', '$10xy$', '$4x+6y$'], 0, 'The LCM of 4 and 6 is 12, and you need both letters.'],
      [r`Simplify $\frac{x}{4}+\frac{y}{3}$`, [r`$\frac{3x+4y}{12}$`, r`$\frac{x+y}{7}$`, r`$\frac{4x+3y}{12}$`, r`$\frac{xy}{12}$`], 0, r`$\frac{3x}{12}+\frac{4y}{12}$. The top stays as two terms because $x$ and $y$ are different.`],
      [r`Simplify $\frac{12x+8y}{4}$`, ['$3x+2y$', '$3x+8y$', '$12x+2y$', '$5xy$'], 0, 'Divide <b>both</b> terms by 4.'],
      [r`Simplify $\frac{2}{b}+\frac{b}{3}$`, [r`$\frac{6+b^2}{3b}$`, r`$\frac{2+b}{b+3}$`, r`$\frac{2+b}{3b}$`, r`$\frac{2}{3}$`], 0, r`The common denominator is $3b$: $\frac{6}{3b}+\frac{b^2}{3b}$.`],
      [r`Simplify $2+\frac{5}{y}$`, [r`$\frac{2y+5}{y}$`, r`$\frac{7}{y}$`, r`$\frac{10}{y}$`, r`$\frac{5}{2y}$`], 0, r`Write 2 as $\frac{2y}{y}$ first.`],
      [r`Simplify $\frac{2(9a+6b)}{6}$`, ['$3a+2b$', '$18a+12b$', '$3a+6b$', '$9a+6b$'], 0, '18a + 12b divided by 6.'],
      [r`Which fraction is equivalent to $3x+2$?`, [r`$\frac{12x+8}{4}$`, r`$\frac{6x+2}{2}$`, r`$\frac{9x+2}{3}$`, r`$\frac{3x+6}{3}$`], 0, 'Divide each term by the denominator and see which gives $3x+2$.'],
      [r`Simplify $\frac{x}{2}+\frac{x+1}{3}$`, [r`$\frac{5x+2}{6}$`, r`$\frac{5x+1}{6}$`, r`$\frac{2x+1}{5}$`, r`$\frac{5x+3}{6}$`], 0, r`$\frac{3x+2(x+1)}{6}=\frac{5x+2}{6}$`]
    ],
    exam: [
      { cmd: 'Write', q: r`Write each of these as a single fraction.<br>(a) $\frac{x}{2}+\frac{y}{7}$<br><br>(b) $\frac{5}{a}+\frac{a}{3}$<br><br>(c) $4+\frac{3}{y}$`, marks: 3, ms: [r`(a) $\frac{7x+2y}{14}$`, r`(b) $\frac{15+a^2}{3a}$`, r`(c) $\frac{4y+3}{y}$`], tip: r`In (c), write 4 as $\frac{4y}{y}$.` },
      { cmd: 'Simplify', q: r`Simplify.<br>(a) $\frac{24x+18y}{6}$<br><br>(b) $\frac{15x-35}{5}$<br><br>(c) $\frac{2(10a+15b)}{5}$`, marks: 3, ms: ['(a) $4x+3y$', '(b) $3x-7$', '(c) $4a+6b$'] },
      { cmd: 'Write', q: r`Write as a single fraction in its simplest form.<br>$\frac{x+1}{3}+\frac{x+4}{5}$`, marks: 2, ms: [r`$\frac{5(x+1)+3(x+4)}{15}$`, r`$\frac{8x+17}{15}$`] },
      { cmd: 'Explain', q: r`Yusuf writes $\frac{a}{4}+\frac{a}{6}=\frac{2a}{10}$. Explain Yusuf’s mistake and write the correct answer.`, marks: 2, ms: ['He added the denominators. He needs a common denominator (12)', r`$\frac{5a}{12}$`] },
      { cmd: 'Choose', q: r`Which of these are equivalent to $4x+1$? Write Yes or No for each.<table class="tbl tf"><tr><th>Fraction</th><th>Equivalent?</th></tr><tr><td>$\frac{8x+2}{2}$</td><td></td></tr><tr><td>$\frac{4x+3}{3}$</td><td></td></tr><tr><td>$\frac{12x+3}{3}$</td><td></td></tr><tr><td>$\frac{20x+1}{5}$</td><td></td></tr></table>`, marks: 4, ms: [r`$\frac{8x+2}{2}$: yes`, r`$\frac{4x+3}{3}$: no`, r`$\frac{12x+3}{3}$: yes`, r`$\frac{20x+1}{5}$: no`] },
      { cmd: 'Explain', q: r`Sam writes $\frac{x+6}{6}=x$. Explain why Sam is wrong.`, marks: 1, ms: ['The 6 is only a factor of one part of the top. The x is not divided by 6 yet, so the 6s cannot be cancelled'] },
      { cmd: 'Write', q: r`Write as a single fraction.<br>$\frac{2x+3}{4}-\frac{x-1}{6}$`, marks: 3, ms: [r`$\frac{3(2x+3)-2(x-1)}{12}$`, r`$\frac{6x+9-2x+2}{12}$`, r`$\frac{4x+11}{12}$`], tip: 'This goes a little further than the pack. Watch −2 × −1 = +2.' }
    ]
  };
  Q.a23 = {
    mcq: [
      ['Expand and simplify $(x+3)(x+8)$', ['$x^2+11x+24$', '$x^2+24$', '$x^2+11x+11$', '$2x+11$'], 0, '3 + 8 = 11 for the middle and 3 × 8 = 24 for the end.'],
      ['Expand and simplify $(x-6)(x+2)$', ['$x^2-4x-12$', '$x^2+4x-12$', '$x^2-8x-12$', '$x^2-4x+12$'], 0, '−6 + 2 = −4 and −6 × 2 = −12.'],
      ['Expand $(x+9)^2$', ['$x^2+18x+81$', '$x^2+81$', '$x^2+9x+81$', '$x^2+18x+18$'], 0, 'Write it twice: $x^2+9x+9x+81$.'],
      ['Expand and simplify $(x-4)(x-7)$', ['$x^2-11x+28$', '$x^2-11x-28$', '$x^2+11x+28$', '$x^2-3x+28$'], 0, 'Minus times minus is plus, so the end is +28.'],
      ['Expand and simplify $(x+10)(x-10)$', ['$x^2-100$', '$x^2+100$', '$x^2-20x-100$', '$x^2-20$'], 0, 'The middle terms cancel.'],
      [r`What number goes in both boxes? $x^2-49=(x+\box)(x-\box)$`, ['7', '49', '24.5', '14'], 0, '7 × 7 = 49.'],
      ['A rectangle is $x+9$ by $x-2$. Which expression is its area?', ['$x^2+7x-18$', '$x^2-7x-18$', '$x^2+11x-18$', '$4x+14$'], 0, '$x^2-2x+9x-18$. The last option is the perimeter.'],
      ['Which statement is true?', ['$(x-5)(x+5)=x^2-25$', '$(x+5)^2=x^2+25$', '$(x-5)^2=x^2-10x-25$', '$(x+1)(x+5)=x^2+5x+5$'], 0, 'The other three have a wrong or missing term.'],
      ['Use $(x-1)(x+1)=x^2-1$ to work out 79 × 81', ['6399', '6400', '6401', '6319'], 0, '$80^2-1=6400-1$.'],
      ['Expand $(x-12)^2$', ['$x^2-24x+144$', '$x^2-144$', '$x^2+144$', '$x^2-24x-144$'], 0, '−12x twice, and −12 × −12 = +144.']
    ],
    exam: [
      { cmd: 'Expand', q: 'Expand and simplify.<br>(a) $(x+5)(x+7)$<br>(b) $(x-6)(x-3)$<br>(c) $(x+2)(x-9)$<br>(d) $(x-7)^2$<br>(e) $(x+11)(x-11)$', marks: 5, ms: ['(a) $x^2+12x+35$', '(b) $x^2-9x+18$', '(c) $x^2-7x-18$', '(d) $x^2-14x+49$', '(e) $x^2-121$'] },
      { cmd: 'Complete', q: r`Complete this statement. The same number goes in both boxes.<br>$x^2-144=(x+\box)(x-\box)$`, marks: 1, ms: ['12'] },
      { cmd: 'Write', q: 'Write down an expression for the area of this rectangle. Expand and simplify your answer.', fig: 'rect:x + 10:x - 4', marks: 2, ms: ['$(x+10)(x-4)$', '$x^2+6x-40$'] },
      { cmd: 'Work out', q: '$(x-1)(x+1)=x^2-1$<br>Use this result to work out each product <b>without</b> a calculator. Show your method.<br>(a) 39 × 41<br>(b) 69 × 71<br>(c) 199 × 201', marks: 3, ms: ['(a) $40^2-1=1599$', '(b) $70^2-1=4899$', '(c) $200^2-1=39999$'], tip: 'Find the number in the middle, square it, then take away 1.' },
      { cmd: 'True or false', q: 'Write True or False for each statement.' + tf(['$(x+6)^2=x^2+36$', '$(x-3)(x+3)=x^2-9$', '$(x+2)(x+7)=x^2+9x+14$', '$(x-5)^2=x^2-10x-25$']), marks: 4, ms: ['<b>False.</b> The $12x$ is missing', '<b>True</b>', '<b>True</b>', '<b>False.</b> The end should be +25'] },
      { cmd: 'Explain', q: 'Maha writes $(x-3)(x-4)=x^2-7x-12$. Explain Maha’s mistake and write the correct answer.', marks: 2, ms: ['−3 × −4 is +12, not −12', '$x^2-7x+12$'] },
      { cmd: 'Find', q: '$(x+a)(x+5)=x^2+8x+15$<br>Find the value of $a$.', marks: 1, ms: ['$a=3$'] },
      { cmd: 'Expand', q: 'Expand and simplify $(2x+1)(x+6)$.', marks: 2, ms: ['$2x^2+12x+x+6$', '$2x^2+13x+6$'], tip: 'This goes a little further than the pack.' }
    ]
  };
  Q.g32 = {
    mcq: [
      ['To construct an angle of <b>15°</b>, you can first construct an angle of 30° and then', ['bisect it', 'double it', 'add 15°', 'draw a perpendicular'], 0, 'Half of 30° is 15°.'],
      ['Which angle do you make when you <b>bisect</b> an angle of 60°?', ['30°', '45°', '120°', '15°'], 0, 'Bisect means cut into two equal parts.'],
      ['To construct 60° at X, you draw an arc centred at X that cuts the line at A. What radius do you use for the arc centred at A?', ['The same as the first arc', 'Half of the first arc', 'Double the first arc', 'Any radius'], 0, 'Equal radii make an equilateral triangle, so the angle is 60°.'],
      ['To construct the perpendicular bisector of LM, the arcs centred at L and at M must', ['have the same radius', 'have different radii', 'have a radius of 5 cm', 'meet on the line LM'], 0, 'Equal radii make each crossing the same distance from L and M.'],
      ['Line LM is 8 cm long. Which radius could you use to construct its perpendicular bisector?', ['5 cm', '4 cm', '3 cm', '2 cm'], 0, 'It must be more than half of 8 cm, or the arcs do not cross.'],
      ['Where does the perpendicular bisector of LM cross LM?', ['At the midpoint, at 90°', 'At L, at 90°', 'At the midpoint, at 60°', 'Anywhere on LM, at 90°'], 0, 'Bisector gives the midpoint and perpendicular gives 90°.'],
      ['You are bisecting angle ABC. Where is the <b>first</b> arc centred?', ['At B, the corner', 'At A', 'At C', 'In the middle of the angle'], 0, 'The first arc cuts both arms the same distance from the corner.'],
      ['Which angle do you make when you bisect an angle of 45°?', ['22.5°', '45°', '90°', '25°'], 0, '45 ÷ 2 = 22.5.'],
      ['Why must you <b>not</b> rub out your construction arcs?', ['They show your method and earn marks', 'They make the drawing neater', 'They show the length of the line', 'They are part of the answer line'], 0, 'With no arcs, the examiner cannot see that you used compasses.'],
      ['You draw a circle and step round it with the compasses to make a regular hexagon. What radius do you use for the steps?', ['The radius of the circle', 'The diameter of the circle', 'Half the radius of the circle', 'Any radius'], 0, 'The radius fits round the circle exactly six times.']
    ],
    exam: [
      { cmd: 'Construct', q: 'On paper, draw a line LM 7 cm long.<br>Using a <b>ruler and compasses only</b>, construct the perpendicular bisector of LM. Do not rub out your construction arcs.', msfig: 'con:pb:LM', marks: 2, ms: ['Two pairs of crossing arcs with the same radius, centred at each end', 'Straight line through both crossings (3.5 cm from each end, at 90°)'] },
      { cmd: 'Construct', q: 'On paper, use a protractor to draw an angle ABC of 76°.<br>Using a <b>ruler and compasses only</b>, construct the bisector of angle ABC.', msfig: 'con:ab:ABC:76', marks: 2, ms: ['Arc centred at B across both arms, then two equal arcs that cross', 'Line from B through the crossing. Each half measures 38° (within 2°)'] },
      { cmd: 'Construct', q: 'On paper, draw a line and mark a point X on it.<br>Using a <b>ruler and compasses only</b>, construct an angle of 60° at X.', msfig: 'con:a60:X', marks: 2, ms: ['Long arc centred at X, and an arc with the same radius centred where it cuts the line', 'Line from X through the crossing, at 60° (within 2°)'] },
      { cmd: 'Construct', q: 'Using a <b>ruler and compasses only</b>, construct an angle of 30°.', msfig: 'con:a30', marks: 3, ms: ['Arcs that give 60°', 'Arcs that bisect the 60°', 'Angle of 30° (within 2°)'] },
      { cmd: 'Construct', q: 'Using a <b>ruler and compasses only</b>, construct an angle of 45°.', msfig: 'con:a45', marks: 3, ms: ['Arcs that give 90°', 'Arcs that bisect the 90°', 'Angle of 45° (within 2°)'] },
      { cmd: 'Explain', q: 'Reem wants to bisect an angle. From the two points on the arms, she draws an arc of radius 3 cm and an arc of radius 4 cm. She joins the corner to the point where they cross.<br>Explain why Reem’s line is <b>not</b> the bisector of the angle.', marks: 2, ms: ['The two arcs must have the same radius', 'With different radii, the crossing is closer to one arm than the other, so the two halves are not equal'] },
      { cmd: 'Explain', q: 'Explain how to construct an angle of 45° using only a ruler and compasses.', marks: 2, ms: ['Construct an angle of 90° (a perpendicular)', 'Bisect the 90° angle'] },
      { cmd: 'Construct', q: 'Draw a circle of radius 4 cm. Using a ruler and compasses only, construct a regular hexagon with its corners on the circle.', msfig: 'con:hex', marks: 3, ms: ['Compasses kept at 4 cm, the radius', 'Six arcs marked round the circle', 'Six points joined with straight lines'], tip: 'The pack does not ask for this one, but it is in the lesson’s learning objective.' }
    ]
  };
  Q.n74 = {
    mcq: [
      ['Which shows 0.454545… correctly using dot notation?', [r`$0.\dot{4}\dot{5}$`, r`$0.4\dot{5}$`, r`$0.\dot{4}5$`, '$0.45$'], 0, 'Dots go over the first and last digits of the block that repeats.'],
      ['Which fraction is equivalent to a <b>terminating</b> decimal?', [r`$\frac{9}{20}$`, r`$\frac{5}{9}$`, r`$\frac{1}{12}$`, r`$\frac{3}{11}$`], 0, '20 = 2 × 2 × 5, so only 2s and 5s.'],
      [r`$\frac{1}{9}=0.\dot{1}$. Which is equal to $\frac{7}{9}$?`, [r`$0.\dot{7}$`, '$0.7$', r`$0.\dot{0}\dot{7}$`, r`$0.\dot{1}\dot{7}$`], 0, '7 × 0.111… = 0.777…'],
      [r`$\frac{1}{99}=0.\dot{0}\dot{1}$. Which is equal to $\frac{35}{99}$?`, [r`$0.\dot{3}\dot{5}$`, '$0.35$', r`$0.3\dot{5}$`, r`$0.\dot{0}3\dot{5}$`], 0, 'Over 99 means a block of two digits.'],
      [r`$\frac{1}{999}=0.\dot{0}0\dot{1}$. Which is equal to $\frac{6}{999}$?`, [r`$0.\dot{0}0\dot{6}$`, r`$0.\dot{6}$`, r`$0.\dot{0}\dot{6}$`, '$0.006$'], 0, 'Over 999 means a block of <b>three</b> digits, so fill with zeros: 006.'],
      ['Which shows 0.8333… correctly using dot notation?', [r`$0.8\dot{3}$`, r`$0.\dot{8}\dot{3}$`, r`$0.\dot{8}3$`, r`$0.\dot{3}$`], 0, 'Only the 3 repeats.'],
      ['What is 60 as a product of primes?', ['2 × 2 × 3 × 5', '2 × 3 × 10', '4 × 3 × 5', '2 × 2 × 2 × 5'], 0, '2 × 2 × 3 × 5 = 60, and every number is prime.'],
      ['Which fraction is equivalent to a <b>recurring</b> decimal?', [r`$\frac{14}{21}$`, r`$\frac{6}{24}$`, r`$\frac{9}{15}$`, r`$\frac{21}{35}$`], 0, r`Simplify first. $\frac{14}{21}=\frac{2}{3}$. The others become $\frac{1}{4}$, $\frac{3}{5}$ and $\frac{3}{5}$.`],
      [r`$\frac{n}{6}$ is equivalent to a terminating decimal. Which could be the value of $n$?`, ['3', '1', '2', '4'], 0, r`$\frac{3}{6}=\frac{1}{2}$. The 3 in 6 = 2 × 3 has to cancel.`],
      [r`Why is $\frac{27}{36}$ a terminating decimal?`, [r`It simplifies to $\frac{3}{4}$`, '36 is an even number', '36 has a factor of 9', '27 is less than 36'], 0, '4 = 2 × 2, so only 2s are left.']
    ],
    exam: [
      { cmd: 'Convert', q: r`Use these facts to convert each fraction to a recurring decimal.<br>$\frac{1}{99}=0.\dot{0}\dot{1}$ $\q\frac{1}{999}=0.\dot{0}0\dot{1}$<br><br>(a) $\frac{29}{99}$ &emsp; (b) $\frac{4}{99}$ &emsp; (c) $\frac{63}{999}$`, marks: 3, ms: [r`(a) $0.\dot{2}\dot{9}$`, r`(b) $0.\dot{0}\dot{4}$`, r`(c) $0.\dot{0}6\dot{3}$`], tip: 'Over 99, the block has two digits. Over 999, it has three. Fill the front with zeros.' },
      { cmd: 'Complete', q: r`Complete the table.<table class="tbl tf"><tr><th>Fraction</th><th>Simplest form</th><th>Denominator as primes</th><th>Terminating or recurring?</th></tr><tr><td>$\frac{14}{35}$</td><td></td><td></td><td></td></tr><tr><td>$\frac{11}{25}$</td><td></td><td></td><td></td></tr><tr><td>$\frac{15}{54}$</td><td></td><td></td><td></td></tr></table>`, marks: 3, ms: [r`$\frac{14}{35}=\frac{2}{5}$, denominator 5, <b>terminating</b>`, r`$\frac{11}{25}$ is already in simplest form, 5 × 5, <b>terminating</b>`, r`$\frac{15}{54}=\frac{5}{18}$, 2 × 3 × 3, <b>recurring</b>`] },
      { cmd: 'Explain', q: r`Fahad says, “$\frac{9}{12}$ is a recurring decimal because 12 = 2 × 2 × 3 has a factor of 3.”<br>Is Fahad correct? Explain how you know.`, marks: 2, ms: [r`No. He did not simplify first: $\frac{9}{12}=\frac{3}{4}$`, '4 = 2 × 2 has only 2s, so it terminates (0.75)'] },
      { cmd: 'Find', q: r`$n$ is a whole number from 1 to 13.<br>$\frac{n}{14}$ is equivalent to a <b>terminating</b> decimal.<br>Find the value of $n$.`, marks: 2, ms: ['14 = 2 × 7, so the 7 must cancel', '$n=7$'] },
      { cmd: 'Write', q: 'Write each decimal using dot notation.<br>(a) 0.2222… &emsp; (b) 0.909090… &emsp; (c) 0.7333…', marks: 3, ms: [r`(a) $0.\dot{2}$`, r`(b) $0.\dot{9}\dot{0}$`, r`(c) $0.7\dot{3}$`] },
      { cmd: 'Work out', q: r`Use division to write $\frac{5}{11}$ as a recurring decimal.`, msfig: 'bus:5:11:5', marks: 2, ms: ['Divides 5 by 11 and gets at least two correct digits', r`$0.\dot{4}\dot{5}$`] },
      { cmd: 'Explain', q: r`Without dividing, explain why $\frac{13}{40}$ terminates but $\frac{8}{21}$ recurs.`, marks: 2, ms: ['40 = 2 × 2 × 2 × 5 has only 2s and 5s', '21 = 3 × 7 has prime factors that are not 2 or 5, and nothing cancels'] }
    ]
  };
  Q.g91 = {
    mcq: [
      ['What is the sum of the interior angles of a <b>pentagon</b>?', ['540°', '360°', '720°', '900°'], 0, '(5 − 2) × 180° = 540°.'],
      ['What is the size of each exterior angle of a <b>regular nonagon</b> (9 sides)?', ['40°', '140°', '20°', '80°'], 0, '360° ÷ 9 = 40°.'],
      ['Each exterior angle of a regular polygon is <b>18°</b>. How many sides does it have?', ['20', '18', '10', '162'], 0, '360 ÷ 18 = 20.'],
      ['What is the size of each interior angle of a <b>regular octagon</b>?', ['135°', '45°', '1080°', '120°'], 0, 'Exterior: 360 ÷ 8 = 45. Interior: 180 − 45 = 135.'],
      ['Each interior angle of a regular polygon is <b>160°</b>. How many sides does it have?', ['18', '20', '9', '16'], 0, 'Exterior is 20°, and 360 ÷ 20 = 18.'],
      ['What is the sum of the exterior angles of a polygon with 15 sides?', ['360°', '2340°', '24°', '180°'], 0, 'It is 360° for every polygon.'],
      ['Which could be the exterior angle of a regular polygon?', ['72°', '70°', '50°', '25°'], 0, '360 ÷ 72 = 5. The others do not divide exactly into 360.'],
      ['Three angles of a quadrilateral are 100°, 95° and 70°. What is the fourth?', ['95°', '85°', '105°', '265°'], 0, '360 − 265 = 95.'],
      ['The interior angles of a polygon add up to 1800°. How many sides does it have?', ['12', '10', '11', '14'], 0, '1800 ÷ 180 = 10 triangles, so 10 + 2 = 12 sides.'],
      ['At one corner of a polygon, the interior angle is 112°. What is the exterior angle?', ['68°', '112°', '248°', '78°'], 0, 'They sit on a straight line: 180 − 112 = 68.']
    ],
    exam: [
      { cmd: 'Complete', q: 'Complete the table.<table class="tbl tf"><tr><th>Polygon</th><th>Sides</th><th>Sum of exterior</th><th>Sum of interior</th><th>Exterior (regular)</th><th>Interior (regular)</th></tr><tr><td>Square</td><td></td><td></td><td></td><td></td><td></td></tr><tr><td>Octagon</td><td></td><td></td><td></td><td></td><td></td></tr><tr><td>Dodecagon</td><td>12</td><td></td><td></td><td></td><td></td></tr></table>', marks: 3, ms: ['Square: 4, 360°, 360°, 90°, 90°', 'Octagon: 8, 360°, 1080°, 45°, 135°', 'Dodecagon: 12, 360°, 1800°, 30°, 150°'], tip: 'The sum of the exterior angles is 360° every time, so fill that column in first.' },
      { cmd: 'Work out', q: 'The diagram shows a pentagon. Work out the value of $x$.', fig: 'irr:newpent', marks: 2, ms: ['$540-(128+92+105+118)$', '$x=97$'] },
      { cmd: 'True or false', q: 'Write True or False for each statement.' + tf(['The interior angles of a hexagon add up to 720°.', 'Each interior angle of a regular pentagon is 72°.', 'A regular polygon can have an exterior angle of 45°.', 'The exterior angles of an octagon add up to 1080°.']), marks: 4, ms: ['<b>True</b>', '<b>False.</b> 72° is the exterior angle. The interior is 108°', '<b>True.</b> 360 ÷ 45 = 8 sides', '<b>False.</b> They add up to 360°'] },
      { cmd: 'Explain', q: 'Can a regular polygon have an interior angle of <b>100°</b>? Write Yes or No, and explain how you know.', marks: 2, ms: ['Exterior angle would be 180° − 100° = 80°', 'No, because 360 ÷ 80 = 4.5, which is not a whole number of sides'] },
      { cmd: 'Explain', q: 'Can a regular polygon have an interior angle of <b>162°</b>? Write Yes or No, and explain how you know.', marks: 2, ms: ['Exterior angle would be 180° − 162° = 18°', 'Yes, because 360 ÷ 18 = 20 sides'] },
      { cmd: 'Work out', q: 'Work out the size of angle $y$ in this hexagon.', fig: 'irr:hexa', marks: 2, ms: ['$120+110+135+125+130=620$, then $720-620$', r`$y=100\deg$`] },
      { cmd: 'Show that', q: 'Use the diagram to show that the interior angles of a pentagon add up to 540°.', fig: 'fan:5', marks: 2, ms: ['The pentagon splits into 3 triangles', r`Each triangle is 180°, so $3*180=540\deg$`] },
      { cmd: 'Work out', q: 'Two regular octagons and one more regular polygon meet at a point with no gaps. Work out angle $g$ and name the third polygon.', fig: 'tile:8:2', marks: 2, ms: [r`Each interior angle is 135°, so $g=360-270=90\deg$`, 'Square'] },
      { cmd: 'Work out', q: 'Work out the value of $x$.', fig: 'irr:alg', marks: 2, ms: ['$10x=360$', '$x=36$'], tip: 'This goes a little further than the pack.' }
    ]
  };
  window.SUBJECTS.forEach(s => s.lessons.forEach(l => Object.assign(l, Q[l.id])));
})();
