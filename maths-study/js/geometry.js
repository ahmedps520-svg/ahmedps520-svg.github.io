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
<p>Every point on the perpendicular bisector is the same distance from <i>A</i> as from <i>B</i>. That is why both arcs need the <b>same radius</b>. With 5 cm from <i>A</i> and 6 cm from <i>B</i>, the line would be in the wrong place.</p>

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
    ]
  }
  ]
});
