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

<h3>Several powers in a row</h3>
<p>Work along the line. Add for ×, subtract for ÷, and remember that $a$ means $a^1$.</p>
<div class="eg">$a^5*a^{-2}\div a=a^{5-2-1}=a^2$</div>
<p>If the question says “write your answer with a <b>positive</b> index”, do one more step:</p>
<div class="eg">$a^{-3}*a^{-4}*a^5=a^{-2}=\frac{1}{a^2}$</div>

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
<tr><td>$5y^0=1$</td><td>$5$</td><td>Only the $y$ has the power 0</td></tr>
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

<h3>Different letters, or a letter on the bottom</h3>
<p>The method is the same. The common denominator needs every number <b>and</b> every letter. For $\frac{3}{2a}$ and $\frac{5}{4b}$ it is $4ab$.</p>
<div class="eg">$\frac{x}{3}+\frac{y}{4}=\frac{4x+3y}{12}$<br><br>$\frac{3}{a}+\frac{a}{2}=\frac{6}{2a}+\frac{a^2}{2a}=\frac{6+a^2}{2a}$</div>
<p>Turn a whole number into a fraction with the same bottom first.</p>
<div class="eg">$3+\frac{2}{y}=\frac{3y}{y}+\frac{2}{y}=\frac{3y+2}{y}$</div>
<div class="tip"><b>Watch out</b> $x$ and $y$ are not like terms, so $4x+3y$ stays as it is.</div>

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
    ]
  }
  ]
});
