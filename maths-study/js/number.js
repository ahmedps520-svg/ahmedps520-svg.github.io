/* Number: L7.4 Recurring decimals */
window.SUBJECTS = window.SUBJECTS || [];
window.SUBJECTS.push({
  id: 'number', name: 'Number', color: 'num', units: 'Unit 7 · Fractions and decimals',
  lessons: [
  {
    id: 'n74', code: '7.4', unit: 'Unit 7 Number', title: 'Recurring decimals',
    intro: 'Decimals that repeat for ever, how to write them, and how to tell which fractions make them.',
    notes: String.raw`
<h3>Two kinds of decimal</h3>
<ul>
<li>A <b>terminating</b> decimal stops: $\frac{3}{8}=0.375$</li>
<li>A <b>recurring</b> decimal has a digit or a group of digits that repeats for ever: $\frac{1}{3}=0.333\ldots$</li>
</ul>
<p>Every fraction gives one or the other.</p>

<h3>Dot notation</h3>
<p>Put a dot over the digit that repeats. If a group repeats, put a dot over the <b>first</b> and the <b>last</b> digit of the group.</p>
<table class="tbl">
<tr><th>Decimal</th><th>Write it as</th></tr>
<tr><td>0.3333…</td><td>$0.\dot{3}$</td></tr>
<tr><td>0.272727…</td><td>$0.\dot{2}\dot{7}$</td></tr>
<tr><td>0.1666…</td><td>$0.1\dot{6}$</td></tr>
<tr><td>0.142857142857…</td><td>$0.\dot{1}4285\dot{7}$</td></tr>
</table>
<div class="tip"><b>Watch out</b> In $0.1\dot{6}$ only the 6 repeats. The 1 has no dot because it appears once.</div>

<h3>Fraction to decimal</h3>
<p>Divide the top by the bottom. Stop when you see a remainder you have already had, because the digits repeat from there.</p>
{{fig:bus:5:11:5|5 ÷ 11. The remainders go 5, 6, 5, 6, … so the digits 4 and 5 repeat}}
<div class="eg">$\frac{5}{11}=0.\dot{4}\dot{5}$</div>

<h3>Terminating or recurring? Tell without dividing</h3>
<ol>
<li>Write the fraction in its <b>simplest form</b>.</li>
<li>Write the denominator as a product of prime factors.</li>
<li>If the only primes are <b>2 and 5</b>, it terminates. If there is any other prime, it recurs.</li>
</ol>
<table class="tbl">
<tr><th>Fraction</th><th>Denominator</th><th>Result</th></tr>
<tr><td>$\frac{7}{40}$</td><td>$2^3*5$</td><td>Terminates (0.175)</td></tr>
<tr><td>$\frac{5}{12}$</td><td>$2^2*3$</td><td>Recurs $(0.41\dot{6})$</td></tr>
<tr><td>$\frac{6}{15}=\frac{2}{5}$</td><td>5</td><td>Terminates (0.4)</td></tr>
</table>
<p>It works because decimals are built from tenths, hundredths and thousandths, and 10 = 2 × 5.</p>
<div class="tip"><b>Watch out</b> Simplify first. $\frac{6}{15}$ looks like it recurs because of the 3 in 15, but the 3 cancels.</div>

<h3>Useful ones to know</h3>
<table class="tbl">
<tr><th>Family</th><th>Pattern</th></tr>
<tr><td>Ninths</td><td>$\frac{1}{9}=0.\dot{1}$, $\q\frac{2}{9}=0.\dot{2}$, $\q\frac{7}{9}=0.\dot{7}$</td></tr>
<tr><td>Thirds</td><td>$\frac{1}{3}=0.\dot{3}$, $\q\frac{2}{3}=0.\dot{6}$</td></tr>
<tr><td>Sixths</td><td>$\frac{1}{6}=0.1\dot{6}$, $\q\frac{5}{6}=0.8\dot{3}$</td></tr>
<tr><td>Elevenths</td><td>$\frac{1}{11}=0.\dot{0}\dot{9}$, $\q\frac{2}{11}=0.\dot{1}\dot{8}$, $\q\frac{3}{11}=0.\dot{2}\dot{7}$</td></tr>
</table>

<h3>Comparing decimals</h3>
<p>Write out enough digits to see the difference.</p>
<div class="eg">$0.\dot{4}=0.4444\ldots$<br>$0.44=0.4400$<br>So $0.\dot{4}$ is bigger.</div>

<h3>Going further: recurring decimal to fraction</h3>
<p>Call the decimal $x$. Multiply so that one whole block moves in front of the decimal point, then subtract.</p>
<div class="eg">$x=0.\dot{4}$<br>$10x=4.\dot{4}$<br>Subtract: $9x=4$<br>$x=\frac{4}{9}$</div>
<p>For a block of two digits, multiply by 100.</p>
<div class="eg">$x=0.\dot{2}\dot{7}$<br>$100x=27.\dot{2}\dot{7}$<br>Subtract: $99x=27$<br>$x=\frac{27}{99}=\frac{3}{11}$</div>`,
    terms: [
      ['Terminating decimal', 'A decimal that stops, such as 0.375.'],
      ['Recurring decimal', 'A decimal with a digit or block of digits that repeats for ever.'],
      ['Dot notation', 'Dots over the first and last digits of the block that repeats: $0.\\dot{2}\\dot{7}=0.2727\\ldots$'],
      ['Equivalent', 'Equal in value, such as $\\frac{1}{4}$ and 0.25.'],
      ['Prime factor', 'A factor that is a prime number. The prime factors of 40 are 2 and 5.'],
      ['Simplest form', 'A fraction whose top and bottom have no common factor except 1.']
    ],
    cards: [
      ['When does a fraction in simplest form give a terminating decimal?', 'When the only prime factors of the denominator are 2 and 5.'],
      ['Write 0.181818… in dot notation', '$0.\\dot{1}\\dot{8}$'],
      ['Write 0.5777… in dot notation', '$0.5\\dot{7}$. Only the 7 repeats.'],
      ['$\\frac{5}{9}$ as a decimal?', '$0.\\dot{5}$'],
      ['What must you do first when testing a fraction?', 'Write it in its simplest form.'],
      ['To change $0.\\dot{2}\\dot{7}$ to a fraction, multiply by what?', '100, because two digits repeat.']
    ],
    mcq: [
      ['What does $0.\\dot{3}$ mean?', ['0.3333…', '0.3 exactly', '0.3030…', '0.03'], 0, 'The dot shows that the 3 repeats for ever.'],
      ['Which decimal equals $\\frac{5}{9}$?', ['$0.\\dot{5}$', '$0.59$', '$0.\\dot{5}\\dot{9}$', '$0.95$'], 0, 'Ninths repeat the numerator: 5 ÷ 9 = 0.555…'],
      ['How do you write 0.1666… in dot notation?', ['$0.1\\dot{6}$', '$0.\\dot{1}\\dot{6}$', '$0.\\dot{1}6$', '$0.\\dot{6}$'], 0, 'Only the 6 repeats, so only the 6 gets a dot.'],
      ['Which fraction gives a <b>recurring</b> decimal?', ['$\\frac{5}{6}$', '$\\frac{3}{8}$', '$\\frac{7}{20}$', '$\\frac{9}{25}$'], 0, '6 = 2 × 3, and the 3 makes it recur.'],
      ['Which fraction gives a <b>terminating</b> decimal?', ['$\\frac{7}{40}$', '$\\frac{2}{3}$', '$\\frac{5}{12}$', '$\\frac{4}{15}$'], 0, '40 = 2³ × 5, so only 2s and 5s.'],
      ['Which fraction equals $0.\\dot{2}\\dot{7}$?', ['$\\frac{3}{11}$', '$\\frac{27}{100}$', '$\\frac{2}{7}$', '$\\frac{27}{90}$'], 0, '$\\frac{27}{99}=\\frac{3}{11}$.'],
      ['Which fraction equals $0.\\dot{4}$?', ['$\\frac{4}{9}$', '$\\frac{4}{10}$', '$\\frac{4}{90}$', '$\\frac{1}{4}$'], 0, 'One repeating digit goes over 9.'],
      ['Why does $\\frac{6}{15}$ terminate?', ['It simplifies to $\\frac{2}{5}$', '15 is an odd number', '6 is an even number', '15 has 3 as a factor'], 0, 'The 3 cancels, leaving only 5 in the denominator.'],
      ['Which number is the <b>largest</b>?', ['$0.\\dot{4}$', '$0.44$', '$0.4$', '$0.404$'], 0, '$0.\\dot{4}=0.4444\\ldots$, which is just more than 0.44.'],
      ['What is $\\frac{7}{11}$ as a decimal?', ['$0.\\dot{6}\\dot{3}$', '$0.\\dot{7}\\dot{1}$', '$0.6\\dot{3}$', '$0.\\dot{7}$'], 0, '7 ÷ 11 = 0.636363…'],
      ['To change $0.\\dot{7}\\dot{2}$ to a fraction, you let $x=0.\\dot{7}\\dot{2}$. What do you multiply by?', ['100', '10', '99', '72'], 0, 'Two digits repeat, so move the decimal point two places.']
    ],
    exam: [
      { cmd: 'Write', q: 'Write each decimal using dot notation.<br>(a) 0.8888… &emsp; (b) 0.636363… &emsp; (c) 0.4222…', marks: 3, ms: ['(a) $0.\\dot{8}$', '(b) $0.\\dot{6}\\dot{3}$', '(c) $0.4\\dot{2}$'] },
      { cmd: 'Work out', q: 'Use division to write $\\frac{4}{11}$ as a recurring decimal.', msfig: 'bus:4:11:5', marks: 2, ms: ['Divides 4 by 11, at least two correct digits', '$0.\\dot{3}\\dot{6}$'] },
      { cmd: 'State', q: 'Without dividing, state whether each fraction gives a terminating or a recurring decimal.<br>$\\frac{3}{16}$, $\\q\\frac{7}{15}$, $\\q\\frac{9}{12}$, $\\q\\frac{5}{22}$', marks: 4, ms: ['$\\frac{3}{16}$ terminates (16 = 2⁴)', '$\\frac{7}{15}$ recurs (15 = 3 × 5)', '$\\frac{9}{12}=\\frac{3}{4}$ terminates', '$\\frac{5}{22}$ recurs (22 = 2 × 11)'], tip: 'Simplify first. $\\frac{9}{12}$ is the trap here.' },
      { cmd: 'Explain', q: 'Explain how you know that $\\frac{11}{30}$ is a recurring decimal without working it out.', marks: 2, ms: ['It is in its simplest form and 30 = 2 × 3 × 5', 'The denominator has a prime factor (3) that is not 2 or 5'] },
      { cmd: 'Write', q: 'Write these in order of size, smallest first.<br>$0.6$, $\\q 0.\\dot{6}$, $\\q 0.66$, $\\q 0.\\dot{6}\\dot{0}$', marks: 2, ms: ['Writes out digits: 0.6000, 0.6666, 0.6600, 0.6060', '$0.6$, $\\q 0.\\dot{6}\\dot{0}$, $\\q 0.66$, $\\q 0.\\dot{6}$'] },
      { cmd: 'Write', q: '$\\frac{1}{11}=0.\\dot{0}\\dot{9}$. Use this to write $\\frac{8}{11}$ as a decimal.', marks: 1, ms: ['$8*0.0909\\ldots=0.\\dot{7}\\dot{2}$'] },
      { cmd: 'Show that', q: 'Show that $0.\\dot{1}\\dot{5}=\\frac{5}{33}$.', marks: 3, ms: ['$x=0.\\dot{1}\\dot{5}$ and $100x=15.\\dot{1}\\dot{5}$', '$99x=15$', '$x=\\frac{15}{99}=\\frac{5}{33}$'] }
    ]
  }
  ]
});
