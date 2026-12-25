/* Algebra: Unit 2 (L2.1, L2.2, L2.3) */
window.SUBJECTS = window.SUBJECTS || [];
window.SUBJECTS.push({
  id: 'algebra', name: 'Algebra', color: 'alg', units: 'Unit 2 · Expressions',
  lessons: [
  /* ───────────── 2.1 ───────────── */
  {
    id: 'a21', code: '2.1', unit: 'Unit 2 Algebra', title: 'Simplifying and laws of indices',
    intro: 'Collect like terms, then use the index laws to multiply, divide and raise powers.',
    notes: String.raw`
<h3>Key words first</h3>
<p>In $a^5$, the letter $a$ is the <b>base</b> and 5 is the <b>index</b> (or power). It means $a*a*a*a*a$. The plural of index is <b>indices</b>.</p>

<h3>Collecting like terms</h3>
<p>Like terms have exactly the same letters with the same powers. Add or subtract the numbers in front and keep the letters the same.</p>
<div class="eg">$7x+4y-2x+y=5x+5y$<br>$3x^2+5x-x^2+2x=2x^2+7x$</div>
<div class="tip"><b>Watch out</b> $x^2$ and $x$ are not like terms, so $2x^2+7x$ cannot be simplified any further.</div>

<h3>The index laws</h3>
<table class="tbl">
<tr><th>Law</th><th>Rule</th><th>Example</th></tr>
<tr><td>Multiply: add</td><td>$a^m*a^n=a^{m+n}$</td><td>$x^3*x^5=x^8$</td></tr>
<tr><td>Divide: subtract</td><td>$a^m\div a^n=a^{m-n}$</td><td>$y^9\div y^4=y^5$</td></tr>
<tr><td>Power of a power: multiply</td><td>$(a^m)^n=a^{mn}$</td><td>$(p^3)^4=p^{12}$</td></tr>
<tr><td>Power zero</td><td>$a^0=1$</td><td>$8^0=1$</td></tr>
<tr><td>Negative power</td><td>$a^{-n}=\frac{1}{a^n}$</td><td>$5^{-2}=\frac{1}{25}$</td></tr>
</table>
<p>The first two laws only work when the <b>base is the same</b>. $x^3*y^2$ cannot be joined, so write $x^3y^2$.</p>

<h3>Why $a^0=1$ and what a negative power means</h3>
<p>$x^4\div x^4$ is 1, because anything divided by itself is 1. The dividing law gives $x^{4-4}=x^0$. So $x^0=1$.</p>
<p>Go down one more step each time and you divide by the base again:</p>
<div class="eg">$2^2=4$, $\q 2^1=2$, $\q 2^0=1$, $\q 2^{-1}=\frac{1}{2}$, $\q 2^{-2}=\frac{1}{4}$</div>
<div class="tip"><b>Watch out</b> A negative power does not make a negative number. $2^{-3}$ is $\frac{1}{8}$, not $-8$ or $-6$.</div>

<h3>When there are numbers in front</h3>
<ol>
<li>Multiply or divide the <b>numbers</b> as normal.</li>
<li>Use the <b>index laws</b> on each letter.</li>
</ol>
<div class="eg">$4x^2*3x^5=12x^7$<br>$20y^8\div 5y^2=4y^6$<br>$3a^2b*5ab^3=15a^3b^4$</div>
<p>A letter with no power has power 1, so $a^2*a=a^3$.</p>

<h3>Brackets with a number inside</h3>
<p>The power outside goes on <b>everything</b> inside, including the number.</p>
<div class="eg">$(2a^3)^4=2^4*a^{12}=16a^{12}$</div>

<h3>Worked example</h3>
<p>Simplify $\frac{6a^5*2a^2}{3a^4}$.</p>
<div class="eg">Top: $6a^5*2a^2=12a^7$<br>Divide: $\frac{12a^7}{3a^4}=4a^3$</div>

<h3>Common mistakes</h3>
<table class="tbl">
<tr><th>Wrong</th><th>Right</th><th>Why</th></tr>
<tr><td>$x^3*x^4=x^{12}$</td><td>$x^7$</td><td>Multiplying means add the powers</td></tr>
<tr><td>$(3x^2)^3=3x^6$</td><td>$27x^6$</td><td>The 3 must be cubed too</td></tr>
<tr><td>$x^3+x^4=x^7$</td><td>Leave it</td><td>No law for adding powers</td></tr>
<tr><td>$3^2*3^4=9^6$</td><td>$3^6$</td><td>The base does not change</td></tr>
</table>`,
    terms: [
      ['Base', 'The number or letter being multiplied by itself. In $4^3$ the base is 4.'],
      ['Index (power)', 'The small raised number. It says how many of the base are multiplied together.'],
      ['Indices', 'The plural of index.'],
      ['Coefficient', 'The number in front of a letter. In $7x^2$ the coefficient is 7.'],
      ['Like terms', 'Terms with exactly the same letters and powers, such as $3x^2$ and $5x^2$.'],
      ['Simplify', 'Write in the shortest form, with one term for each kind.']
    ],
    cards: [
      ['$a^m*a^n=?$', 'Add the powers: $a^{m+n}$'],
      ['$a^m\\div a^n=?$', 'Subtract the powers: $a^{m-n}$'],
      ['$(a^m)^n=?$', 'Multiply the powers: $a^{mn}$'],
      ['What is $a^0$?', '1, for any base except 0'],
      ['What is $a^{-n}$?', '$\\frac{1}{a^n}$, one over the positive power'],
      ['$(5x^3)^2=?$', '$25x^6$. Square the 5 as well.']
    ],
    mcq: [
      ['Simplify $x^3*x^4$', ['$x^7$', '$x^{12}$', '$2x^7$', '$x$'], 0, 'Multiplying powers of the same base: add the indices, 3 + 4 = 7.'],
      ['Simplify $y^9\\div y^3$', ['$y^6$', '$y^3$', '$y^{12}$', '$1$'], 0, 'Dividing: subtract the indices, 9 − 3 = 6.'],
      ['Simplify $(a^2)^5$', ['$a^{10}$', '$a^7$', '$a^{25}$', '$5a^2$'], 0, 'A power of a power: multiply the indices, 2 × 5 = 10.'],
      ['Work out $7^0$', ['$1$', '$0$', '$7$', '$70$'], 0, 'Any number except 0 to the power 0 is 1.'],
      ['Work out $2^{-3}$', ['$\\frac{1}{8}$', '$-8$', '$-6$', '$\\frac{1}{6}$'], 0, 'A negative power means one over: $\\frac{1}{2^3}=\\frac{1}{8}$.'],
      ['Simplify $5a^2*3a^4$', ['$15a^6$', '$8a^6$', '$15a^8$', '$8a^8$'], 0, 'Multiply the numbers (15) and add the powers (6).'],
      ['Simplify $(3x^2)^3$', ['$27x^6$', '$9x^6$', '$27x^5$', '$3x^6$'], 0, 'Cube the 3 to get 27, and 2 × 3 = 6.'],
      ['Simplify $\\frac{24b^7}{6b^2}$', ['$4b^5$', '$4b^9$', '$18b^5$', '$18b^9$'], 0, '24 ÷ 6 = 4 and 7 − 2 = 5.'],
      ['Simplify $4p+3q-p+2q$', ['$3p+5q$', '$8pq$', '$4p+5q$', '$5p+5q$'], 0, '4p − p = 3p and 3q + 2q = 5q. They are not like terms, so stop there.'],
      ['What number goes in the box? $3^{\\box}*3^2=3^8$', ['$6$', '$4$', '$16$', '$10$'], 0, 'The powers add: box + 2 = 8, so the box is 6.'],
      ['Simplify $3xy^2*2x^3y$', ['$6x^4y^3$', '$6x^3y^2$', '$5x^4y^3$', '$6x^4y^2$'], 0, 'Numbers: 6. Powers of x: 1 + 3 = 4. Powers of y: 2 + 1 = 3.'],
      ['Which of these <b>cannot</b> be written as a single term?', ['$x^3+x^2$', '$x^3*x^2$', '$x^3\\div x^2$', '$4x^2-x^2$'], 0, 'There is no law for adding different powers.'],
      ['Simplify $x^2\\div x^5$', ['$x^{-3}$', '$x^3$', '$x^{-7}$', '$-x^3$'], 0, '2 − 5 = −3, so the answer is $x^{-3}$, which is the same as $\\frac{1}{x^3}$.']
    ],
    exam: [
      { cmd: 'Simplify', q: 'Simplify fully.<br>(a) $h^5*h^2$ &emsp; (b) $k^{10}\\div k^4$ &emsp; (c) $(n^3)^6$', marks: 3, ms: ['(a) $h^7$', '(b) $k^6$', '(c) $n^{18}$'] },
      { cmd: 'Simplify', q: 'Simplify $5x^2+3x-2x^2+4x$.', marks: 2, ms: ['$3x^2$', '$+7x$'], tip: 'Do not try to join $3x^2$ and $7x$. They are not like terms.' },
      { cmd: 'Work out', q: 'Work out the value of each one. Give fractions where you need to.<br>(a) $6^0$ &emsp; (b) $3^{-2}$ &emsp; (c) $2^5\\div 2^2$', marks: 3, ms: ['(a) 1', '(b) $\\frac{1}{9}$', '(c) $2^3=8$'] },
      { cmd: 'Simplify', q: 'Simplify $(4m^2)^3$.', marks: 2, ms: ['$4^3=64$', '$m^6$, so the answer is $64m^6$'] },
      { cmd: 'Simplify', q: 'Simplify $\\frac{8c^6*3c^2}{6c^3}$.', marks: 3, ms: ['Top is $24c^8$', '24 ÷ 6 = 4', '$c^{8-3}=c^5$, so the answer is $4c^5$'], tip: 'Tidy the top first, then divide.' },
      { cmd: 'Find', q: 'Find the value of $n$.<br>(a) $5^n*5^4=5^{12}$ &emsp; (b) $(7^n)^3=7^{15}$', marks: 2, ms: ['(a) $n=8$', '(b) $n=5$'] },
      { cmd: 'Explain', q: 'Omar says $2^3*2^4=4^7$. Explain the mistake he has made and write the correct answer as a power of 2.', marks: 2, ms: ['He multiplied the bases. The base must stay the same (2)', '$2^7$'] },
      { cmd: 'Simplify', q: 'Simplify $12a^5b^3\\div 4a^2b$.', marks: 2, ms: ['3', '$a^3b^2$, so the answer is $3a^3b^2$'] }
    ]
  },
  /* ───────────── 2.2 ───────────── */
  {
    id: 'a22', code: '2.2', unit: 'Unit 2 Algebra', title: 'Algebraic fractions',
    intro: 'The same rules as ordinary fractions, with letters in them.',
    notes: String.raw`
<h3>The big idea</h3>
<p>An algebraic fraction has a letter in it, such as $\frac{3x}{4}$. Everything you know about number fractions still works.</p>

<h3>Simplifying</h3>
<p>Divide the top and the bottom by the same thing.</p>
<div class="eg">$\frac{6x}{9}=\frac{2x}{3}$ &ensp; (divide by 3)<br><br>$\frac{12a^2}{8a}=\frac{3a}{2}$ &ensp; (divide by 4 and by $a$)</div>
<p>If the top has more than one term, <b>factorise it first</b>.</p>
<div class="eg">$\frac{5x+10}{5}=\frac{5(x+2)}{5}=x+2$</div>
<div class="tip"><b>Watch out</b> You can only cancel something that multiplies the <b>whole</b> top. $\frac{x+4}{4}$ does not simplify. The 4 is added, not multiplied.</div>

<h3>Adding and subtracting: same denominator</h3>
<p>Keep the bottom. Add or subtract the tops.</p>
<div class="eg">$\frac{2x}{7}+\frac{3x}{7}=\frac{5x}{7}$<br><br>$\frac{9}{y}-\frac{4}{y}=\frac{5}{y}$</div>

<h3>Adding and subtracting: different denominators</h3>
<ol>
<li>Find the <b>lowest common multiple</b> of the bottoms.</li>
<li>Change each fraction. Multiply top and bottom by the <b>same number</b>.</li>
<li>Add or subtract the tops.</li>
<li>Simplify if you can.</li>
</ol>
<div class="eg">$\frac{x}{3}+\frac{x}{5}=\frac{5x}{15}+\frac{3x}{15}=\frac{8x}{15}$</div>

<h3>When the top has two terms</h3>
<p>Put the top in <b>brackets</b> before you multiply it.</p>
<div class="eg">$\frac{x+3}{2}+\frac{x-1}{3}$<br><br>$=\frac{3(x+3)+2(x-1)}{6}$<br><br>$=\frac{3x+9+2x-2}{6}=\frac{5x+7}{6}$</div>
<div class="tip"><b>Watch out</b> When you subtract, the minus changes <b>every</b> sign in the second bracket: $-2(x-1)=-2x+2$.</div>

<h3>Multiplying and dividing</h3>
<p>Multiply: top times top, bottom times bottom. Cancel first if you can.</p>
<div class="eg">$\frac{2a}{3}*\frac{6}{a}=\frac{12a}{3a}=4$</div>
<p>Divide: turn the second fraction upside down, then multiply.</p>
<div class="eg">$\frac{x}{4}\div\frac{x}{8}=\frac{x}{4}*\frac{8}{x}=2$</div>

<h3>Check with a number</h3>
<p>Pick an easy value and test both sides. For $\frac{x}{3}+\frac{x}{5}$ try $x=15$: 5 + 3 = 8, and $\frac{8*15}{15}=8$. They match.</p>`,
    terms: [
      ['Numerator', 'The top of a fraction.'],
      ['Denominator', 'The bottom of a fraction.'],
      ['Common denominator', 'A number that both denominators divide into. You need one to add or subtract.'],
      ['Lowest common multiple (LCM)', 'The smallest number that is in both times tables. The LCM of 4 and 6 is 12.'],
      ['Factorise', 'Put into brackets by taking out a common factor: $3x+6=3(x+2)$.'],
      ['Cancel', 'Divide the top and bottom by the same factor.']
    ],
    cards: [
      ['How do you add fractions with different denominators?', 'Change both to the lowest common denominator, then add the tops.'],
      ['Can you cancel the 4s in $\\frac{x+4}{4}$?', 'No. The 4 on top is added, so it is not a factor of the whole top.'],
      ['How do you divide by a fraction?', 'Turn the second fraction upside down and multiply.'],
      ['$\\frac{x}{2}+\\frac{x}{4}=?$', '$\\frac{2x}{4}+\\frac{x}{4}=\\frac{3x}{4}$'],
      ['First step to simplify $\\frac{4x+12}{4}$?', 'Factorise the top: $\\frac{4(x+3)}{4}=x+3$']
    ],
    mcq: [
      ['Simplify $\\frac{6x}{9}$', ['$\\frac{2x}{3}$', '$\\frac{3x}{2}$', '$\\frac{x}{3}$', '$\\frac{2}{3}$'], 0, 'Divide the top and bottom by 3.'],
      ['Work out $\\frac{x}{5}+\\frac{2x}{5}$', ['$\\frac{3x}{5}$', '$\\frac{3x}{10}$', '$\\frac{2x^2}{5}$', '$\\frac{3x^2}{25}$'], 0, 'The denominators match, so keep 5 and add the tops.'],
      ['Work out $\\frac{x}{2}+\\frac{x}{3}$', ['$\\frac{5x}{6}$', '$\\frac{2x}{5}$', '$\\frac{x}{5}$', '$\\frac{2x}{6}$'], 0, 'Use 6: $\\frac{3x}{6}+\\frac{2x}{6}=\\frac{5x}{6}$.'],
      ['Simplify $\\frac{12a^2}{4a}$', ['$3a$', '$3a^2$', '$8a$', '$3$'], 0, '12 ÷ 4 = 3 and $a^2\\div a=a$.'],
      ['Simplify $\\frac{3x+6}{3}$', ['$x+2$', '$x+6$', '$3x+2$', '$x+3$'], 0, 'Factorise: $\\frac{3(x+2)}{3}=x+2$. Both terms are divided by 3.'],
      ['Work out $\\frac{7}{y}-\\frac{3}{y}$', ['$\\frac{4}{y}$', '$4$', '$\\frac{4}{2y}$', '$\\frac{4}{y^2}$'], 0, 'Same denominator, so 7 − 3 = 4 over y.'],
      ['Work out $\\frac{2a}{3}*\\frac{6}{a}$', ['$4$', '$4a$', '$\\frac{a^2}{9}$', '$\\frac{8}{3}$'], 0, '$\\frac{12a}{3a}=4$. The $a$ cancels.'],
      ['Work out $\\frac{x}{4}\\div\\frac{x}{8}$', ['$2$', '$\\frac{1}{2}$', '$\\frac{x^2}{32}$', '$2x$'], 0, 'Flip and multiply: $\\frac{x}{4}*\\frac{8}{x}=2$.'],
      ['Work out $\\frac{3x}{4}-\\frac{x}{6}$', ['$\\frac{7x}{12}$', '$\\frac{2x}{12}$', '$\\frac{3x}{24}$', '$\\frac{7x}{24}$'], 0, 'Use 12: $\\frac{9x}{12}-\\frac{2x}{12}=\\frac{7x}{12}$.'],
      ['What is the lowest common denominator of $\\frac{x}{6}$ and $\\frac{x}{4}$?', ['12', '24', '10', '2'], 0, '12 is the smallest number in both the 6 and 4 times tables.'],
      ['Work out $\\frac{x+1}{2}+\\frac{x}{4}$', ['$\\frac{3x+2}{4}$', '$\\frac{2x+1}{6}$', '$\\frac{3x+1}{4}$', '$\\frac{2x+1}{4}$'], 0, '$\\frac{2(x+1)+x}{4}=\\frac{3x+2}{4}$. Multiply the whole bracket by 2.'],
      ['Which one <b>cannot</b> be simplified?', ['$\\frac{x+4}{4}$', '$\\frac{4x+4}{4}$', '$\\frac{4x}{4}$', '$\\frac{x^2}{x}$'], 0, 'In $\\frac{x+4}{4}$ the 4 is not a factor of the whole top.']
    ],
    exam: [
      { cmd: 'Simplify', q: 'Simplify fully.<br>(a) $\\frac{10x}{15}$ &emsp; (b) $\\frac{18ab}{6b}$', marks: 2, ms: ['(a) $\\frac{2x}{3}$', '(b) $3a$'] },
      { cmd: 'Work out', q: 'Write $\\frac{x}{4}+\\frac{2x}{5}$ as a single fraction.', marks: 2, ms: ['Common denominator: $\\frac{5x}{20}+\\frac{8x}{20}$', '$\\frac{13x}{20}$'] },
      { cmd: 'Work out', q: 'Write $\\frac{5y}{6}-\\frac{y}{4}$ as a single fraction in its simplest form.', marks: 2, ms: ['$\\frac{10y}{12}-\\frac{3y}{12}$', '$\\frac{7y}{12}$'] },
      { cmd: 'Simplify', q: 'Simplify $\\frac{6x-18}{6}$.', marks: 2, ms: ['Factorises the top: $6(x-3)$', '$x-3$'] },
      { cmd: 'Work out', q: 'Write $\\frac{x+2}{3}+\\frac{x-1}{4}$ as a single fraction.', marks: 3, ms: ['$\\frac{4(x+2)+3(x-1)}{12}$', '$\\frac{4x+8+3x-3}{12}$', '$\\frac{7x+5}{12}$'], tip: 'Show the brackets. You get marks for the method even if a sign goes wrong.' },
      { cmd: 'Work out', q: 'Write $\\frac{3x+1}{2}-\\frac{x-2}{5}$ as a single fraction.', marks: 3, ms: ['$\\frac{5(3x+1)-2(x-2)}{10}$', '$\\frac{15x+5-2x+4}{10}$', '$\\frac{13x+9}{10}$'], tip: '−2 × −2 is +4.' },
      { cmd: 'Explain', q: 'Lina writes $\\frac{x}{3}+\\frac{x}{4}=\\frac{2x}{7}$. Explain what she has done wrong and give the correct answer.', marks: 2, ms: ['She added the denominators. She should have used a common denominator (12)', '$\\frac{7x}{12}$'] },
      { cmd: 'Work out', q: 'Work out $\\frac{4x}{5}\\div\\frac{2x}{15}$. Give your answer in its simplest form.', marks: 2, ms: ['$\\frac{4x}{5}*\\frac{15}{2x}$', '6'] }
    ]
  },
  /* ───────────── 2.3 ───────────── */
  {
    id: 'a23', code: '2.3', unit: 'Unit 2 Algebra', title: 'Product of two linear expressions',
    intro: 'Expand two brackets: multiply everything in the first by everything in the second.',
    notes: String.raw`
<h3>What it means</h3>
<p><b>Product</b> means multiply. A <b>linear</b> expression has no power higher than 1, such as $x+3$ or $2x-5$. So the product of two linear expressions looks like $(x+3)(x+5)$.</p>

<h3>Method 1: the grid</h3>
<p>Put one bracket along the top and the other down the side. Fill in the four boxes.</p>
{{fig:grid:x:+3:x:+5:x^2:+3x:+5x:+15|(x + 3)(x + 5) on a multiplication grid}}
<p>Add the four boxes and collect like terms:</p>
<div class="eg">$x^2+3x+5x+15=x^2+8x+15$</div>

<h3>Method 2: FOIL</h3>
<p>Multiply the <b>F</b>irst terms, the <b>O</b>uter, the <b>I</b>nner and the <b>L</b>ast.</p>
<div class="eg">$(x+4)(x-2)$<br>First: $x*x=x^2$<br>Outer: $x*(-2)=-2x$<br>Inner: $4*x=4x$<br>Last: $4*(-2)=-8$<br>Answer: $x^2+2x-8$</div>

<h3>Getting the signs right</h3>
<ul>
<li>plus × plus = <b>plus</b></li>
<li>minus × minus = <b>plus</b></li>
<li>plus × minus = <b>minus</b></li>
</ul>
<div class="eg">$(x-3)(x-6)=x^2-6x-3x+18=x^2-9x+18$</div>

<h3>Squaring a bracket</h3>
<p>Write it out twice, then expand.</p>
<div class="eg">$(x+5)^2=(x+5)(x+5)=x^2+10x+25$</div>
<div class="tip"><b>Watch out</b> $(x+5)^2$ is not $x^2+25$. Do not lose the middle term $10x$.</div>

<h3>The difference of two squares</h3>
<p>When the brackets match except for the sign, the middle terms cancel.</p>
<div class="eg">$(x+6)(x-6)=x^2-6x+6x-36=x^2-36$</div>
<p>It helps with mental maths: $41*39=(40+1)(40-1)=1600-1=1599$.</p>

<h3>When $x$ has a number in front</h3>
<div class="eg">$(2x+3)(x+4)=2x^2+8x+3x+12=2x^2+11x+12$<br><br>$(3x-1)(2x+5)=6x^2+15x-2x-5=6x^2+13x-5$</div>

<h3>Area problems</h3>
<p>Area of a rectangle is length × width, so the area of this one is a product of two brackets.</p>
{{fig:rect:x + 5:x + 2|Area = (x + 5)(x + 2)}}
<div class="eg">$(x+5)(x+2)=x^2+7x+10$</div>`,
    terms: [
      ['Product', 'The answer when you multiply.'],
      ['Linear expression', 'An expression where the highest power of the letter is 1, such as $3x-2$.'],
      ['Expand', 'Multiply out the brackets.'],
      ['Quadratic expression', 'An expression where the highest power is 2, such as $x^2+5x+6$.'],
      ['Constant term', 'The number on its own, with no letter. In $x^2+5x+6$ it is 6.'],
      ['Difference of two squares', '$(x+a)(x-a)=x^2-a^2$']
    ],
    cards: [
      ['How many multiplications when you expand two brackets?', 'Four: first, outer, inner, last.'],
      ['$(x+3)^2=?$', '$x^2+6x+9$'],
      ['$(x+9)(x-9)=?$', '$x^2-81$'],
      ['$(x-2)(x-4)=?$', '$x^2-6x+8$'],
      ['In $(x+a)(x+b)$, where do the middle and last numbers come from?', 'Middle: $a+b$. Last: $a*b$.']
    ],
    mcq: [
      ['Expand $(x+2)(x+3)$', ['$x^2+5x+6$', '$x^2+6x+5$', '$x^2+6$', '$x^2+5x+5$'], 0, '2 + 3 = 5 for the middle and 2 × 3 = 6 for the end.'],
      ['Expand $(x-4)(x+1)$', ['$x^2-3x-4$', '$x^2+3x-4$', '$x^2-5x-4$', '$x^2-3x+4$'], 0, '$x^2+x-4x-4=x^2-3x-4$.'],
      ['Expand $(x-2)(x-5)$', ['$x^2-7x+10$', '$x^2-7x-10$', '$x^2+7x+10$', '$x^2-3x+10$'], 0, 'Minus times minus is plus, so the last term is +10.'],
      ['Expand $(x+6)^2$', ['$x^2+12x+36$', '$x^2+36$', '$x^2+6x+36$', '$x^2+12x+12$'], 0, 'Write it twice: $x^2+6x+6x+36$.'],
      ['Expand $(x+7)(x-7)$', ['$x^2-49$', '$x^2+49$', '$x^2-14x-49$', '$x^2-14$'], 0, 'The middle terms cancel: $-7x+7x=0$.'],
      ['Expand $(2x+1)(x+3)$', ['$2x^2+7x+3$', '$2x^2+5x+3$', '$2x^2+6x+3$', '$3x^2+7x+3$'], 0, '$2x^2+6x+x+3=2x^2+7x+3$.'],
      ['Expand $(3x-2)(2x+5)$', ['$6x^2+11x-10$', '$6x^2+19x-10$', '$6x^2-11x-10$', '$6x^2+11x+10$'], 0, '$6x^2+15x-4x-10=6x^2+11x-10$.'],
      ['A rectangle is $x+5$ long and $x+2$ wide. Which expression is its <b>area</b>?', ['$x^2+7x+10$', '$x^2+10x+7$', '$2x+7$', '$4x+14$'], 0, 'Area is length × width. $4x+14$ is the perimeter.'],
      ['What number goes in the box? $(x+3)(x+\\box)=x^2+8x+15$', ['$5$', '$8$', '$12$', '$3$'], 0, '3 × 5 = 15 and 3 + 5 = 8.'],
      ['Expand $(x-5)^2$', ['$x^2-10x+25$', '$x^2-25$', '$x^2+25$', '$x^2-10x-25$'], 0, '$x^2-5x-5x+25$.'],
      ['Use $(30+1)(30-1)$ to work out $31*29$', ['$899$', '$900$', '$901$', '$890$'], 0, '$30^2-1^2=900-1=899$.']
    ],
    exam: [
      { cmd: 'Expand', q: 'Expand and simplify $(x+7)(x+2)$.', marks: 2, ms: ['At least three of $x^2$, $2x$, $7x$, 14', '$x^2+9x+14$'] },
      { cmd: 'Expand', q: 'Expand and simplify $(y-5)(y+3)$.', marks: 2, ms: ['At least three of $y^2$, $3y$, $-5y$, $-15$', '$y^2-2y-15$'] },
      { cmd: 'Complete', q: 'Complete the grid for $(x+4)(x-6)$, then write the answer in its simplest form.', fig: 'grid:x:+4:x:-6:?:?:?:?', msfig: 'grid:x:+4:x:-6:x^2:+4x:-6x:-24', marks: 3, ms: ['Any two boxes correct', 'All four boxes correct', '$x^2-2x-24$'] },
      { cmd: 'Expand', q: 'Expand and simplify $(3x+2)(x-4)$.', marks: 2, ms: ['$3x^2-12x+2x-8$', '$3x^2-10x-8$'] },
      { cmd: 'Explain', q: 'Huda says $(x+8)^2=x^2+64$. Explain why she is wrong and write the correct expansion.', marks: 2, ms: ['$(x+8)^2$ means $(x+8)(x+8)$, so she has missed the middle terms $8x+8x$', '$x^2+16x+64$'] },
      { cmd: 'Show that', q: 'A rectangle measures $x+6$ by $x+5$. A square of side $x$ is cut out of it. Show that the area left is $11x+30$.', fig: 'frame:x + 6:x + 5:x', marks: 3, ms: ['$(x+6)(x+5)=x^2+11x+30$', 'Subtracts $x^2$', 'Reaches $11x+30$ with every step shown'], tip: '“Show that” gives you the answer, so the marks are all for the working.' },
      { cmd: 'Work out', q: 'Use the difference of two squares to work out $52*48$. Show your method.', marks: 2, ms: ['$(50+2)(50-2)$ or $50^2-2^2$', '2496'] },
      { cmd: 'Find', q: '$(x+a)(x+4)=x^2+bx+28$. Find the values of $a$ and $b$.', marks: 2, ms: ['$a=7$, because $4a=28$', '$b=11$'] }
    ]
  }
  ]
});
