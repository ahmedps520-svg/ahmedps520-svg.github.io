/* Geometry: L3.2 Constructions, L9.1 Angles in polygons */
window.SUBJECTS = window.SUBJECTS || [];
window.SUBJECTS.push({
  id: 'geometry', name: 'Geometry', color: 'geo', units: 'Unit 3 Constructions · Unit 9 Polygons',
  lessons: [
  /* ───────────── 3.2 ───────────── */
  {
    id: 'g32', code: '3.2', unit: 'Unit 3 Geometry', title: 'Constructions',
    intro: 'Accurate drawings with only a ruler and a pair of compasses. Tap through each one, then copy it on paper.',
    notes: String.raw`
<h3>The rules</h3>
<ul>
<li>“Construct” means use a <b>ruler and compasses only</b>. No protractor.</li>
<li><b>Never rub out your arcs.</b> They are the proof of your method, and they carry marks.</li>
<li>Use a sharp pencil and draw thin lines.</li>
<li>Tighten the compasses so the width does not slip.</li>
</ul>
<div class="key">Take real paper, a ruler and compasses, and do each one as you tap through the steps.</div>

<h3>Perpendicular bisector</h3>
<p>Perpendicular means at 90°. Bisect means cut into two equal parts. So this line cuts another line in half at a right angle.</p>
{{con:pb}}
<p>Every point on the perpendicular bisector is the same distance from <i>A</i> as from <i>B</i>.</p>

<h3>Angle bisector</h3>
{{con:ab}}
<p>Every point on the angle bisector is the same distance from both arms.</p>

<h3>Triangle from three sides</h3>
{{con:sss}}

<h3>60°</h3>
{{con:a60}}

<h3>30°: bisect 60°</h3>
{{con:a30}}

<h3>90° at a point on a line</h3>
{{con:a90}}

<h3>45°: bisect 90°</h3>
{{con:a45}}

<h3>Perpendicular from a point to a line</h3>
{{con:pp}}

<h3>Regular hexagon in a circle</h3>
<p>The radius fits round the circle exactly six times.</p>
{{con:hex}}

<h3>Equilateral triangle in a circle</h3>
{{con:tri}}

<h3>Square in a circle</h3>
{{con:sqr}}
<p>For a <b>regular octagon</b>, bisect the angles between the two diameters as well. That gives eight points to join.</p>

<h3>Which construction do I need?</h3>
<table class="tbl">
<tr><th>The question says</th><th>Do this</th></tr>
<tr><td>Same distance from two points</td><td>Perpendicular bisector</td></tr>
<tr><td>Same distance from two lines</td><td>Angle bisector</td></tr>
<tr><td>Find the midpoint</td><td>Perpendicular bisector</td></tr>
<tr><td>Shortest distance from a point to a line</td><td>Perpendicular from the point</td></tr>
<tr><td>30°</td><td>60°, then bisect</td></tr>
<tr><td>45°</td><td>90°, then bisect</td></tr>
</table>`,
    terms: [
      ['Construct', 'Draw accurately with a ruler and compasses, and leave the arcs showing.'],
      ['Bisect', 'Cut into two equal parts.'],
      ['Perpendicular', 'At a right angle (90°).'],
      ['Perpendicular bisector', 'A line that cuts another line in half at 90°.'],
      ['Midpoint', 'The point exactly halfway along a line.'],
      ['Arc', 'Part of the edge of a circle.'],
      ['Equidistant', 'The same distance away.'],
      ['Inscribed', 'Drawn inside a circle with every corner touching it.']
    ],
    cards: [
      ['How do you construct 30°?', 'Construct 60°, then bisect it.'],
      ['How do you construct 45°?', 'Construct 90°, then bisect it.'],
      ['How wide should the compasses be for a perpendicular bisector?', 'More than half the length of the line, or the arcs will not cross.'],
      ['Why does the 60° construction work?', 'It makes an equilateral triangle, and every angle in one is 60°.'],
      ['How do you construct a regular hexagon?', 'Draw a circle, keep the compasses at the radius, step round to get six points and join them.'],
      ['Should you rub out construction arcs?', 'No. They show your method and earn marks.']
    ],
    mcq: [
      ['What does a perpendicular bisector do to a line?', ['Cuts it in half at 90°', 'Cuts it in half at any angle', 'Makes it twice as long', 'Runs parallel to it'], 0, 'Perpendicular means 90° and bisector means two equal halves.'],
      ['Line <i>AB</i> is 10 cm. Which compass width works for its perpendicular bisector?', ['6 cm', '5 cm', '4 cm', '2.5 cm'], 0, 'It must be more than half of 10 cm, so the arcs cross twice.'],
      ['How do you construct an angle of 30°?', ['Construct 60°, then bisect it', 'Construct 90°, then bisect it', 'Construct 45°, then bisect it', 'Draw three arcs of 10°'], 0, 'Half of 60° is 30°.'],
      ['How do you construct an angle of 45°?', ['Construct 90°, then bisect it', 'Construct 60°, then bisect it', 'Construct 30° and add 10°', 'Use half of an equilateral triangle'], 0, 'Half of 90° is 45°.'],
      ['Why does the compass method for 60° work?', ['It makes an equilateral triangle', 'It makes a square', 'The arc is 60 mm long', 'It cuts a right angle in half'], 0, 'All three sides equal the compass width, so every angle is 60°.'],
      ['To construct a regular hexagon in a circle, what should the compass width be when you step round?', ['The radius', 'The diameter', 'Half the radius', 'Any width'], 0, 'The radius fits round the circle exactly six times.'],
      ['Every point on an angle bisector is the same distance from…', ['the two arms of the angle', 'the ends of a line', 'the corner', 'the compass point'], 0, 'Points on the bisector are equidistant from both arms.'],
      ['After a construction, what should you do with the arcs?', ['Leave them showing', 'Rub them out', 'Go over them in pen', 'Shade them'], 0, 'The arcs show your method.'],
      ['Triangle <i>ABC</i> has <i>AB</i> = 9 cm, <i>AC</i> = 6 cm, <i>BC</i> = 5 cm. You have drawn <i>AB</i>. How do you find <i>C</i>?', ['Arc of 6 cm from A and 5 cm from B', 'Arc of 5 cm from A and 6 cm from B', 'Arc of 9 cm from A and B', 'Bisect AB'], 0, '<i>C</i> is 6 cm from <i>A</i> and 5 cm from <i>B</i>.'],
      ['<i>AB</i> is 11 cm. How far from <i>A</i> does the perpendicular bisector cross it?', ['5.5 cm', '11 cm', '22 cm', '6 cm'], 0, 'It crosses at the midpoint: 11 ÷ 2 = 5.5.'],
      ['Six points are marked round a circle using the radius. You join every second point. What shape is it?', ['Equilateral triangle', 'Square', 'Regular pentagon', 'Regular hexagon'], 0, 'Three of the six points, equally spaced.'],
      ['An angle of 84° is bisected. How big is each part?', ['42°', '84°', '48°', '168°'], 0, '84 ÷ 2 = 42.'],
      ['Which set of sides <b>cannot</b> make a triangle?', ['3 cm, 4 cm, 8 cm', '3 cm, 4 cm, 5 cm', '5 cm, 5 cm, 8 cm', '6 cm, 7 cm, 8 cm'], 0, '3 + 4 is less than 8, so the arcs never meet.']
    ],
    exam: [
      { cmd: 'Construct', q: 'On paper, draw a line <i>AB</i> 7 cm long. Construct its perpendicular bisector. Leave in your arcs.', msfig: 'con:pb', marks: 2, ms: ['Two pairs of arcs, same width, centres A and B', 'Straight line through both crossings, 3.5 cm from A, at 90°'] },
      { cmd: 'Construct', q: 'On paper, draw any angle of about 70°. Construct its bisector. Then measure both halves to check.', msfig: 'con:ab', marks: 2, ms: ['Arc across both arms, then two equal arcs that cross', 'Line from the corner through the crossing. The halves match to within 2°'] },
      { cmd: 'Construct', q: 'On paper, construct triangle <i>ABC</i> with <i>AB</i> = 8 cm, <i>AC</i> = 6 cm and <i>BC</i> = 7 cm.', msfig: 'con:sss', marks: 3, ms: ['AB drawn 8 cm (within 2 mm)', 'Arcs of 6 cm from A and 7 cm from B, both showing', 'C at the crossing, joined to A and B'] },
      { cmd: 'Construct', q: 'Using ruler and compasses only, construct an angle of 30°.', msfig: 'con:a30', marks: 3, ms: ['Arcs that give 60°', 'Arcs that bisect the 60°', 'Angle of 30° (within 2°)'], tip: 'A 30° angle with no arcs gets no method marks, even if it is perfect.' },
      { cmd: 'Construct', q: 'Draw a circle of radius 4 cm. Construct a regular hexagon with its corners on the circle.', msfig: 'con:hex', marks: 3, ms: ['Circle of radius 4 cm', 'Six arcs round the circle with the compasses still at 4 cm', 'Six points joined with straight lines'] },
      { cmd: 'Explain', q: 'Why must the compasses be open to more than half the length of the line when you construct a perpendicular bisector?', marks: 1, ms: ['Otherwise the arcs from each end do not cross'] },
      { cmd: 'Describe', q: 'A water tap must be the same distance from two houses, <i>P</i> and <i>Q</i>. Describe how to construct all the places it could go.', marks: 2, ms: ['Join P and Q', 'Construct the perpendicular bisector of PQ. The tap can be anywhere on it'] },
      { cmd: 'Explain', q: 'Describe how to construct an angle of 15° using ruler and compasses only.', marks: 2, ms: ['Construct 60° and bisect it to get 30°', 'Bisect the 30° to get 15°'] }
    ]
  },
  /* ───────────── 9.1 ───────────── */
  {
    id: 'g91', code: '9.1', unit: 'Unit 9 Geometry', title: 'Angles in polygons',
    intro: 'Interior angles, exterior angles, and how to find the number of sides.',
    notes: String.raw`
<h3>Names</h3>
<p>A <b>polygon</b> is a closed shape with straight sides. It is <b>regular</b> when all the sides are equal <b>and</b> all the angles are equal.</p>
<table class="tbl">
<tr><th>Sides</th><th>Name</th><th>Interior sum</th><th>Each angle if regular</th></tr>
<tr><td>3</td><td>triangle</td><td>180°</td><td>60°</td></tr>
<tr><td>4</td><td>quadrilateral</td><td>360°</td><td>90°</td></tr>
<tr><td>5</td><td>pentagon</td><td>540°</td><td>108°</td></tr>
<tr><td>6</td><td>hexagon</td><td>720°</td><td>120°</td></tr>
<tr><td>7</td><td>heptagon</td><td>900°</td><td>128.6°</td></tr>
<tr><td>8</td><td>octagon</td><td>1080°</td><td>135°</td></tr>
<tr><td>9</td><td>nonagon</td><td>1260°</td><td>140°</td></tr>
<tr><td>10</td><td>decagon</td><td>1440°</td><td>144°</td></tr>
</table>

<h3>The sum of the interior angles</h3>
<p>Pick one corner and join it to all the others. A polygon with $n$ sides splits into $n-2$ triangles, and each triangle is 180°.</p>
{{fig:fan:6|A hexagon makes 4 triangles, so its angles add up to 4 × 180° = 720°}}
<div class="key">Sum of interior angles $=(n-2)*180\deg$</div>

<h3>Finding a missing angle</h3>
<ol>
<li>Count the sides and find the interior sum.</li>
<li>Add up the angles you know.</li>
<li>Subtract.</li>
</ol>
{{fig:irr:pent|A pentagon, so the angles add up to 540°}}
<div class="eg">$100+120+95+130=445$<br>$x=540-445=95\deg$</div>

<h3>Exterior angles</h3>
<p>Extend one side at a corner. The angle you turn through is the <b>exterior</b> angle.</p>
{{fig:turn|a + b + c + d + e = 360°}}
<div class="key">The exterior angles of <b>any</b> polygon add up to 360°.</div>
<p>If you walk all the way round the edge, you make one full turn.</p>
<p>At every corner, interior + exterior = 180°, because they sit on a straight line.</p>

<h3>Regular polygons</h3>
<div class="key">Each exterior angle $=360\deg\div n$</div>
{{fig:reg:8:i:e|A regular octagon, with interior angle i and exterior angle e}}
<div class="eg">Exterior: $e=360\div 8=45\deg$<br>Interior: $i=180-45=135\deg$</div>

<h3>Finding the number of sides</h3>
<p>Go through the exterior angle. It is the quickest way.</p>
<div class="eg">Each interior angle is 150°.<br>Exterior: $180-150=30\deg$<br>Sides: $360\div 30=12$</div>

<h3>Which regular shapes tessellate?</h3>
<p>Shapes tessellate when they fit together with no gaps. The angles that meet at a point must add up to 360°.</p>
{{fig:tile:5:3|Three regular pentagons: 3 × 108° = 324°, so there is a gap of 36°}}
<p>So the interior angle must divide exactly into 360. Only equilateral triangles (60°), squares (90°) and regular hexagons (120°) work on their own.</p>

<h3>Angles with algebra</h3>
{{fig:irr:alg|A quadrilateral, so the angles add up to 360°}}
<div class="eg">$2x+3x+2x+3x=360$<br>$10x=360$<br>$x=36\deg$</div>`,
    terms: [
      ['Polygon', 'A closed 2D shape with straight sides.'],
      ['Regular polygon', 'All sides equal and all angles equal.'],
      ['Interior angle', 'The angle inside the shape at a corner.'],
      ['Exterior angle', 'The angle between one side and the next side extended. Interior + exterior = 180°.'],
      ['Diagonal', 'A straight line joining two corners that are not next to each other.'],
      ['Tessellate', 'Fit together with no gaps and no overlaps.']
    ],
    cards: [
      ['Sum of the interior angles of a polygon with $n$ sides?', '$(n-2)*180\\deg$'],
      ['Sum of the exterior angles of any polygon?', '360°'],
      ['Each exterior angle of a regular polygon with $n$ sides?', '$360\\deg\\div n$'],
      ['How do you find $n$ from an interior angle?', 'Exterior = 180° − interior. Then $n=360\\div$ exterior.'],
      ['Interior angles of a regular pentagon, hexagon and octagon?', '108°, 120° and 135°'],
      ['Which regular polygons tessellate on their own?', 'Equilateral triangle, square and regular hexagon']
    ],
    mcq: [
      ['What do the interior angles of a hexagon add up to?', ['720°', '1080°', '540°', '360°'], 0, '(6 − 2) × 180° = 720°.'],
      ['What do the exterior angles of any polygon add up to?', ['360°', '180°', 'It depends on the number of sides', '720°'], 0, 'Going round the edge is one full turn.'],
      ['What is each interior angle of a regular pentagon?', ['108°', '72°', '120°', '540°'], 0, '540° ÷ 5 = 108°. (72° is the exterior angle.)'],
      ['What is each exterior angle of a regular octagon?', ['45°', '135°', '60°', '36°'], 0, '360° ÷ 8 = 45°.'],
      ['Each exterior angle of a regular polygon is 30°. How many sides does it have?', ['12', '6', '10', '30'], 0, '360 ÷ 30 = 12.'],
      ['Each interior angle of a regular polygon is 140°. How many sides does it have?', ['9', '7', '8', '40'], 0, 'Exterior = 180 − 140 = 40, and 360 ÷ 40 = 9.'],
      ['How many triangles do you get when you join one corner of a heptagon to all the others?', ['5', '7', '6', '4'], 0, 'It is always two fewer than the number of sides: 7 − 2 = 5.'],
      ['A quadrilateral has angles of 90°, 85° and 110°. What is the fourth angle?', ['75°', '85°', '95°', '255°'], 0, '360 − 285 = 75.'],
      ['The interior angles of a polygon add up to 1440°. How many sides does it have?', ['10', '8', '9', '12'], 0, '1440 ÷ 180 = 8 triangles, so 8 + 2 = 10 sides.'],
      ['What do the interior and exterior angles at one corner add up to?', ['180°', '360°', '90°', '100°'], 0, 'They make a straight line.'],
      ['Which regular polygon tessellates on its own?', ['Hexagon', 'Pentagon', 'Octagon', 'Decagon'], 0, '120° goes into 360° exactly three times.'],
      ['Which of these <b>cannot</b> be the exterior angle of a regular polygon?', ['50°', '40°', '45°', '60°'], 0, '360 ÷ 50 = 7.2, which is not a whole number of sides.']
    ],
    exam: [
      { cmd: 'Work out', q: 'Work out the size of angle $x$.', fig: 'irr:quad', marks: 2, ms: ['$90+85+110=285$', '$360-285=75\\deg$'] },
      { cmd: 'Work out', q: 'Work out the size of angle $y$ in this hexagon.', fig: 'irr:hexa', marks: 3, ms: ['Interior sum is $4*180=720\\deg$', '$120+110+135+125+130=620$', '$y=100\\deg$'] },
      { cmd: 'Calculate', q: 'Calculate the size of each interior angle of a regular nonagon (9 sides).', marks: 2, ms: ['$360\\div 9=40$, or $7*180=1260$', '$140\\deg$'] },
      { cmd: 'Find', q: 'Each interior angle of a regular polygon is 156°. Find the number of sides.', marks: 2, ms: ['Exterior angle is $180-156=24\\deg$', '$360\\div 24=15$ sides'] },
      { cmd: 'Work out', q: 'Work out the value of $x$.', fig: 'irr:alg', marks: 2, ms: ['$10x=360$', '$x=36\\deg$'] },
      { cmd: 'Explain', q: 'Explain why regular pentagons do not tessellate. Use the angle $g$ in your answer.', fig: 'tile:5:3', marks: 3, ms: ['Each interior angle is 108°', '$3*108=324$, so $g=36\\deg$', 'There is a gap, because 108 does not divide exactly into 360'] },
      { cmd: 'Show that', q: 'Show that the interior angles of a pentagon add up to 540°.', marks: 2, ms: ['Splits the pentagon into 3 triangles from one corner', '$3*180=540\\deg$'], tip: 'A quick sketch with the diagonals drawn in is part of a good answer.' },
      { cmd: 'Explain', q: 'Can a regular polygon have an interior angle of 130°? Explain your answer.', marks: 2, ms: ['Exterior angle would be 50°', 'No, because 360 ÷ 50 = 7.2 is not a whole number'] }
    ]
  }
  ]
});
