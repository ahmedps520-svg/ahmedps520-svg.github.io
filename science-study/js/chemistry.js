/* Chemistry: Unit 10 Structure, bonding and properties (10.4 to 10.7) */
window.SUBJECTS = window.SUBJECTS || [];
window.SUBJECTS.push({
  id: 'chemistry',
  name: 'Chemistry',
  emoji: '⚗️',
  color: 'chem',
  units: 'Unit 10 Structure, bonding and properties',
  lessons: [
  /* ───────────────────────── 10.4 ───────────────────────── */
  {
    id: 'c104', code: '10.4', unit: 'Unit 10 Structure, bonding and properties',
    title: 'Inside ionic compounds',
    intro: 'Metals give electrons to non-metals, making ions that hold tightly together.',
    diagram: 'ionic',
    notes: `
<h3>What is an ion?</h3>
<ul>
<li>An <b>ion</b> is an atom (or group of atoms) with an electric <b>charge</b>, because it has gained or lost electrons.</li>
<li><b>Metal</b> atoms <b>lose</b> electrons → <b>positive</b> ions, e.g. Na<sup>+</sup>, Mg<sup>2+</sup>.</li>
<li><b>Non-metal</b> atoms <b>gain</b> electrons → <b>negative</b> ions, e.g. Cl<sup>−</sup>, O<sup>2−</sup>.</li>
<li>Atoms do this to get a <b>full outer shell</b> of electrons (like a noble gas), which is stable.</li>
</ul>

<h3>Ionic bonding: transfer of electrons</h3>
<p>Ionic compounds form between a <b>metal and a non-metal</b>. Electrons are <b>transferred</b> from the metal atom to the non-metal atom.</p>
<div class="eg">
<b>Sodium chloride, NaCl</b><br>
Na (2,8,<b>1</b>) loses 1 electron → Na<sup>+</sup> (2,8)<br>
Cl (2,8,7) gains 1 electron → Cl<sup>−</sup> (2,8,<b>8</b>)
</div>
<div class="eg">
<b>Magnesium oxide, MgO</b><br>
Mg (2,8,<b>2</b>) loses 2 electrons → Mg<sup>2+</sup> (2,8)<br>
O (2,6) gains 2 electrons → O<sup>2−</sup> (2,8)
</div>
<p>The <b>ionic bond</b> is the strong <b>electrostatic attraction</b> between oppositely charged ions (+ attracts −).</p>

<h3>The charge on an ion</h3>
<table class="tbl">
<tr><th>Group</th><th>1</th><th>2</th><th>3</th><th>6</th><th>7</th></tr>
<tr><td>Electrons in outer shell</td><td>1</td><td>2</td><td>3</td><td>6</td><td>7</td></tr>
<tr><td>Ion charge</td><td>+1</td><td>+2</td><td>+3</td><td>−2</td><td>−1</td></tr>
</table>

<h3>Remember</h3>
<ul>
<li>Ions form by gaining or losing <b>electrons</b>, never protons. E.g. copper atom → Cu<sup>2+</sup>: it <b>loses 2 electrons</b>.</li>
<li>A <b>negative</b> ion has <b>more electrons than protons</b>. A <b>positive</b> ion has <b>more protons than electrons</b>.</li>
</ul>
<h3>Writing formulae</h3>
<p>The charges must <b>add up to zero</b>.</p>
<ul>
<li>Na<sup>+</sup> + Cl<sup>−</sup> → <b>NaCl</b></li>
<li>Mg<sup>2+</sup> + O<sup>2−</sup> → <b>MgO</b></li>
<li>Ca<sup>2+</sup> + 2 Cl<sup>−</sup> → <b>CaCl<sub>2</sub></b></li>
<li>2 Na<sup>+</sup> + O<sup>2−</sup> → <b>Na<sub>2</sub>O</b></li>
</ul>

<h3>Dot-and-cross diagrams to learn</h3>
<p>Draw each ion in square brackets with its charge at the top right. Use dots for one atom's electrons and crosses for the other's, so you can see where the electron went.</p>
{{dg:lif}}{{dg:nacl}}{{dg:mgcl2}}
<h3>Structure: a giant ionic lattice</h3>
<ul>
<li>Millions of ions are arranged in a regular, repeating 3D pattern called a <b>giant ionic lattice</b>.</li>
<li>In sodium chloride, each Na<sup>+</sup> is surrounded by 6 Cl<sup>−</sup> ions, and each Cl<sup>−</sup> by 6 Na<sup>+</sup> ions.</li>
<li>This is why salt forms <b>cube-shaped crystals</b>.</li>
</ul>

<h3>Properties of ionic compounds (and why)</h3>
<table class="tbl">
<tr><th>Property</th><th>Explanation</th></tr>
<tr><td><b>High melting and boiling points</b></td><td>Lots of strong attractions between ions in every direction need lots of energy to break</td></tr>
<tr><td><b>Do not conduct electricity when solid</b></td><td>Ions are held in fixed positions and cannot move</td></tr>
<tr><td><b>Conduct when melted or dissolved in water</b></td><td>The ions are free to move and carry the charge</td></tr>
<tr><td>Often <b>dissolve in water</b></td><td>Water molecules can pull the ions apart</td></tr>
<tr><td><b>Hard but brittle</b></td><td>A knock shifts layers so like charges line up and repel, and the crystal shatters</td></tr>
</table>
`,
    terms: [
      ['Ion', 'An atom or group of atoms with a charge, because it has lost or gained electrons.'],
      ['Positive ion', 'Formed when an atom (usually a metal) loses electrons.'],
      ['Negative ion', 'Formed when an atom (a non-metal) gains electrons.'],
      ['Ionic bond', 'Strong electrostatic attraction between oppositely charged ions.'],
      ['Giant ionic lattice', 'Regular 3D arrangement of a huge number of positive and negative ions.'],
      ['Electrostatic attraction', 'The force pulling positive and negative charges together.']
    ],
    mcq: [
      ['Ionic bonds form between…', ['two non-metals', 'a metal and a non-metal', 'two metals', 'noble gases'], 1, 'Electrons transfer from a metal to a non-metal.'],
      ['What happens to a sodium atom when it forms an ion?', ['Gains 1 electron', 'Loses 1 electron', 'Gains 1 proton', 'Shares 1 electron'], 1, 'Na (2,8,1) loses its single outer electron → Na⁺.'],
      ['What is the charge on an oxide ion?', ['+2', '−1', '−2', '+1'], 2, 'Oxygen (2,6) gains 2 electrons → O²⁻.'],
      ['What is the formula of calcium chloride? (Ca²⁺, Cl⁻)', ['CaCl', 'Ca₂Cl', 'CaCl₂', 'Ca₂Cl₂'], 2, 'You need two Cl⁻ to balance one Ca²⁺.'],
      ['Why does solid sodium chloride NOT conduct electricity?', ['It has no ions', 'Its ions cannot move', 'It has free electrons', 'It is a gas'], 1, 'In the solid the ions are fixed in the lattice.'],
      ['Why do ionic compounds have high melting points?', ['Weak forces between molecules', 'Many strong attractions between ions need lots of energy to break', 'They contain metals', 'They are small molecules'], 1, 'Strong electrostatic forces act in all directions in the lattice.'],
      ['The electron arrangement of a chloride ion, Cl⁻, is…', ['2,8,7', '2,8,8', '2,8', '2,7'], 1, 'Chlorine (2,8,7) gains one electron.'],
      ['Which property do ionic compounds show?', ['Conduct when molten', 'Very low melting points', 'Soft and bendy', 'Conduct when solid'], 0, 'When molten the ions are free to move.']
    ],
    cards: [
      ['Ionic bonding happens between…', 'A metal and a non-metal. Electrons are TRANSFERRED from metal to non-metal.'],
      ['Metals form ___ ions', 'Positive ions (they lose electrons).'],
      ['Non-metals form ___ ions', 'Negative ions (they gain electrons).'],
      ['Ionic bond =', 'Strong electrostatic attraction between oppositely charged ions.'],
      ['Na → Na⁺', '2,8,1 → 2,8 (loses 1 electron).'],
      ['Cl → Cl⁻', '2,8,7 → 2,8,8 (gains 1 electron).'],
      ['Mg + O', 'Mg gives 2 electrons to O → Mg²⁺ and O²⁻ → MgO.'],
      ['When do ionic compounds conduct?', 'When molten or dissolved: ions are free to move.'],
      ['Why high melting point?', 'Giant lattice with many strong attractions between ions: lots of energy to break.']
    ],
    exam: [
      { cmd: 'Describe', marks: 3, q: 'Describe what happens to the electrons when sodium reacts with chlorine to form sodium chloride.', ms: ['sodium atom loses one electron / outer electron', 'chlorine atom gains one electron', 'electron is transferred from sodium to chlorine', 'forming Na⁺ and Cl⁻ ions / both get full outer shells'], max: 3, tip: 'Say who loses, who gains, and the charges of the ions.' },
      { cmd: 'Explain', marks: 2, q: 'Explain why solid sodium chloride does not conduct electricity, but sodium chloride solution does.', ms: ['in the solid the ions are fixed in place / cannot move', 'in solution the ions are free to move (and carry charge)'], tip: 'Talk about IONS, not electrons. Saying “electrons move” scores 0.' },
      { cmd: 'Explain', marks: 2, q: 'Explain why magnesium oxide has a very high melting point.', ms: ['giant (ionic) lattice', 'strong (electrostatic) attraction between oppositely charged ions', 'lots of energy needed to overcome the attractions'], max: 2, tip: 'Structure + strong forces + lots of energy.' },
      { cmd: 'Write', marks: 2, q: 'Write the formula for (a) magnesium chloride (Mg²⁺, Cl⁻) and (b) sodium oxide (Na⁺, O²⁻).', ms: ['(a) MgCl₂', '(b) Na₂O'], tip: 'Balance the charges so they add up to zero.' },
      { cmd: 'Draw', marks: 2, q: 'Draw diagrams to show the electron arrangement of a magnesium ion and an oxide ion. Show the charges.', ms: ['Mg²⁺ drawn with 2,8 electrons and charge 2+', 'O²⁻ drawn with 2,8 electrons and charge 2−'], tip: 'Draw it on paper, then check. Put each ion in square brackets with the charge at top right.' }
    ]
  },
  /* ───────────────────────── 10.5 ───────────────────────── */
  {
    id: 'c105', code: '10.5', unit: 'Unit 10 Structure, bonding and properties',
    title: 'Covalent bonding',
    intro: 'Non-metal atoms share pairs of electrons to fill their outer shells.',
    diagram: 'covalent',
    notes: `
<h3>Sharing, not transferring</h3>
<ul>
<li>Covalent bonds form between <b>non-metal atoms</b>.</li>
<li>Atoms <b>share a pair of electrons</b>. One shared pair = one <b>covalent bond</b>.</li>
<li>Sharing lets each atom get a <b>full outer shell</b>.</li>
<li>Covalent bonds are <b>strong</b>.</li>
<li>A group of atoms joined by covalent bonds is a <b>molecule</b>.</li>
</ul>

<h3>How many bonds does each atom make?</h3>
<p>An atom makes as many bonds as the number of electrons it needs to fill its outer shell.</p>
<table class="tbl">
<tr><th>Atom</th><th>H</th><th>Cl</th><th>O</th><th>N</th><th>C</th></tr>
<tr><td>Outer electrons</td><td>1</td><td>7</td><td>6</td><td>5</td><td>4</td></tr>
<tr><td>Bonds made</td><td>1</td><td>1</td><td>2</td><td>3</td><td>4</td></tr>
</table>

<h3>Molecules to know</h3>
<table class="tbl">
<tr><th>Molecule</th><th>Formula</th><th>Bonds</th></tr>
<tr><td>Hydrogen</td><td>H<sub>2</sub></td><td>1 single bond (H–H)</td></tr>
<tr><td>Chlorine</td><td>Cl<sub>2</sub></td><td>1 single bond</td></tr>
<tr><td>Hydrogen chloride</td><td>HCl</td><td>1 single bond</td></tr>
<tr><td>Water</td><td>H<sub>2</sub>O</td><td>2 single bonds (O–H)</td></tr>
<tr><td>Ammonia</td><td>NH<sub>3</sub></td><td>3 single bonds</td></tr>
<tr><td>Methane</td><td>CH<sub>4</sub></td><td>4 single bonds</td></tr>
<tr><td>Oxygen</td><td>O<sub>2</sub></td><td>1 <b>double</b> bond (O=O): 2 shared pairs</td></tr>
<tr><td>Carbon dioxide</td><td>CO<sub>2</sub></td><td>2 double bonds (O=C=O)</td></tr>
<tr><td>Nitrogen</td><td>N<sub>2</sub></td><td>1 <b>triple</b> bond (N≡N): 3 shared pairs</td></tr>
</table>

<h3>Dot-and-cross diagrams</h3>
<ul>
<li>Draw the <b>outer shells</b> as circles that <b>overlap</b>.</li>
<li>Electrons from one atom are drawn as <b>dots</b>, from the other atom as <b>crosses</b>.</li>
<li>The <b>shared pairs</b> go in the overlap.</li>
<li>Check: every atom ends with a full outer shell (H = 2, others = 8).</li>
</ul>

<h3>More dot-and-cross diagrams to learn</h3>
{{dg:co2}}{{dg:ch4}}

<h3>Molecules or single atoms?</h3>
<ul>
<li><b>Hydrogen (H<sub>2</sub>), chlorine (Cl<sub>2</sub>), oxygen (O<sub>2</sub>), nitrogen (N<sub>2</sub>)</b> are stable as <b>molecules</b>: their atoms share electrons to fill their outer shells.</li>
<li><b>Noble gases</b> (helium, neon, argon) already have <b>full outer shells</b>, so they are stable as <b>single atoms</b> and don't bond.</li>
<li>Example: nitrogen (atomic number 7) is <b>2,5</b>. It needs to gain <b>3</b> electrons, so in ammonia (NH<sub>3</sub>) it shares with 3 hydrogen atoms. Each hydrogen needs <b>1</b> more electron.</li>
</ul>
<h3>Ionic vs covalent at a glance</h3>
<table class="tbl">
<tr><th></th><th>Ionic</th><th>Covalent</th></tr>
<tr><td>Elements</td><td>Metal + non-metal</td><td>Non-metals only</td></tr>
<tr><td>Electrons</td><td>Transferred</td><td>Shared</td></tr>
<tr><td>Particles made</td><td>Ions (+ and −)</td><td>Molecules (no charge)</td></tr>
</table>
`,
    terms: [
      ['Covalent bond', 'A shared pair of electrons between two non-metal atoms.'],
      ['Molecule', 'Two or more atoms joined by covalent bonds.'],
      ['Single bond', 'One shared pair of electrons.'],
      ['Double bond', 'Two shared pairs of electrons (e.g. O=O).'],
      ['Triple bond', 'Three shared pairs of electrons (e.g. N≡N).'],
      ['Dot-and-cross diagram', 'Diagram showing outer-shell electrons; dots from one atom, crosses from another.']
    ],
    mcq: [
      ['A covalent bond is…', ['a transferred electron', 'a shared pair of electrons', 'attraction between ions', 'a shared proton'], 1, 'Covalent = sharing a pair of electrons.'],
      ['Covalent bonds form between…', ['metal and non-metal', 'non-metal and non-metal', 'metal and metal', 'ions only'], 1, 'Non-metals share electrons.'],
      ['How many covalent bonds does a carbon atom usually make?', ['1', '2', '3', '4'], 3, 'Carbon has 4 outer electrons and needs 4 more.'],
      ['How many covalent bonds are in a water molecule?', ['1', '2', '3', '4'], 1, 'Two O–H single bonds.'],
      ['Which molecule contains a double bond?', ['H₂', 'HCl', 'O₂', 'CH₄'], 2, 'O=O: two shared pairs.'],
      ['Which molecule contains a triple bond?', ['N₂', 'Cl₂', 'H₂O', 'NH₃'], 0, 'N≡N: three shared pairs.'],
      ['Which compound is covalent?', ['NaCl', 'MgO', 'CO₂', 'CaCl₂'], 2, 'Carbon and oxygen are both non-metals.'],
      ['In NH₃, how many bonds does the nitrogen atom make?', ['1', '2', '3', '4'], 2, 'N has 5 outer electrons and needs 3 more.']
    ],
    cards: [
      ['Covalent bond', 'A shared pair of electrons between two non-metal atoms.'],
      ['Bonds made by H, O, N, C', 'H = 1, O = 2, N = 3, C = 4.'],
      ['Water', 'H₂O: 2 single O–H bonds.'],
      ['Methane', 'CH₄: 4 single C–H bonds.'],
      ['Oxygen gas', 'O₂: one double bond (2 shared pairs).'],
      ['Carbon dioxide', 'CO₂: two double bonds, O=C=O.'],
      ['Nitrogen gas', 'N₂: a triple bond (3 shared pairs).'],
      ['Ionic vs covalent', 'Ionic: metal + non-metal, electrons transferred. Covalent: non-metals, electrons shared.']
    ],
    exam: [
      { cmd: 'State', marks: 1, q: 'State what is meant by a covalent bond.', ms: ['a shared pair of electrons (between two atoms)'], tip: 'Must say PAIR and SHARED.' },
      { cmd: 'Draw', marks: 2, q: 'Draw a dot-and-cross diagram for a molecule of hydrogen chloride, HCl. Show outer shells only.', ms: ['one shared pair (dot + cross) in the overlap', 'chlorine has 6 other electrons (3 non-bonding pairs) so 8 in total'], tip: 'Count: H must have 2, Cl must have 8.' },
      { cmd: 'Explain', marks: 2, q: 'Explain why a carbon atom forms four covalent bonds.', ms: ['carbon has 4 electrons in its outer shell', 'needs 4 more to get a full outer shell (of 8) / shares 4 electrons'], tip: 'Link outer electrons → electrons needed.' },
      { cmd: 'Compare', marks: 2, q: 'Compare how bonds form in sodium chloride and in water.', ms: ['sodium chloride: electrons are transferred (from Na to Cl), forming ions', 'water: electrons are shared (between O and H) in covalent bonds'], tip: 'One point for each compound, and use “whereas”.' },
      { cmd: 'Identify', marks: 2, q: 'Identify which of these substances are covalent: KCl, CH₄, MgO, NH₃.', ms: ['CH₄', 'NH₃'], tip: 'All non-metals = covalent. A metal present = ionic.' }
    ]
  },
  /* ───────────────────────── 10.6 ───────────────────────── */
  {
    id: 'c106', code: '10.6', unit: 'Unit 10 Structure, bonding and properties',
    title: 'Covalent structures',
    intro: 'Small molecules vs giant covalent structures like diamond and graphite.',
    diagram: 'carbon',
    notes: `
<h3>Two kinds of covalent structure</h3>
<table class="tbl">
<tr><th></th><th>Simple molecular</th><th>Giant covalent</th></tr>
<tr><td>Examples</td><td>Water, oxygen, carbon dioxide, methane</td><td>Diamond, graphite, silicon dioxide (sand)</td></tr>
<tr><td>Structure</td><td>Small separate molecules</td><td>Huge network: every atom covalently bonded to others</td></tr>
<tr><td>Melting / boiling point</td><td><b>Low</b>: often gases or liquids at room temperature</td><td><b>Very high</b></td></tr>
<tr><td>Why</td><td>Only <b>weak forces between molecules</b> need to be overcome (the covalent bonds inside do NOT break)</td><td><b>Many strong covalent bonds</b> must be broken</td></tr>
<tr><td>Conduct electricity?</td><td>No (no ions or free electrons)</td><td>No, except <b>graphite</b></td></tr>
</table>
<p class="tip">Common mistake: when water boils, the O–H covalent bonds do <b>not</b> break. Only the weak forces <b>between</b> water molecules are overcome.</p>

<h3>Diamond</h3>
<ul>
<li>Pure <b>carbon</b>. Each carbon atom forms <b>4 strong covalent bonds</b> to other carbon atoms, in a rigid 3D network.</li>
<li><b>Very hard</b> (hardest natural substance) and <b>very high melting point</b>.</li>
<li><b>Does not conduct</b> electricity: all outer electrons are used in bonds.</li>
<li>Uses: <b>cutting tools and drill tips</b>, jewellery.</li>
</ul>

<h3>Graphite</h3>
<ul>
<li>Pure <b>carbon</b>. Each carbon atom forms <b>3 covalent bonds</b>, making flat <b>layers of hexagons</b>.</li>
<li>Only <b>weak forces between the layers</b>, so layers <b>slide</b> over each other: graphite is <b>soft and slippery</b>.</li>
<li>Each carbon has <b>one spare (delocalised) electron</b> that can move along the layers, so graphite <b>conducts electricity</b>.</li>
<li>Very high melting point (strong covalent bonds within layers).</li>
<li>Uses: <b>pencil “lead”</b>, <b>lubricant</b>, <b>electrodes</b>.</li>
</ul>

<h3>Allotropes</h3>
<p>Diamond and graphite are <b>allotropes</b> of carbon: different structural forms of the <b>same element</b>. Graphene (a single layer of graphite) and fullerenes are other carbon allotropes.</p>

<h3>Silicon dioxide (silica, sand, quartz)</h3>
<ul>
<li>Giant covalent structure: each silicon atom is bonded to 4 oxygen atoms, each oxygen to 2 silicon atoms.</li>
<li>Hard, very high melting point, does not conduct, insoluble in water.</li>
</ul>
`,
    terms: [
      ['Simple molecular substance', 'Made of small separate molecules; low melting/boiling point.'],
      ['Intermolecular forces', 'Weak forces between molecules.'],
      ['Giant covalent structure', 'A huge network of atoms all joined by strong covalent bonds.'],
      ['Diamond', 'Carbon, each atom 4 bonds; very hard, no conduction.'],
      ['Graphite', 'Carbon, each atom 3 bonds in layers; soft, slippery, conducts.'],
      ['Allotropes', 'Different structural forms of the same element (e.g. diamond and graphite).'],
      ['Delocalised electron', 'An electron free to move through the structure (in graphite, along the layers).']
    ],
    mcq: [
      ['Why does water have a low boiling point?', ['Its covalent bonds are weak', 'Only weak forces between molecules must be overcome', 'It contains ions', 'It is a giant structure'], 1, 'The covalent bonds inside the molecules don\'t break; only the weak forces between molecules.'],
      ['How many covalent bonds does each carbon atom form in diamond?', ['2', '3', '4', '6'], 2, 'Each C bonds to 4 others: very rigid.'],
      ['Why does graphite conduct electricity?', ['It contains ions', 'Each carbon has a spare electron that can move', 'It is a metal', 'Its layers slide'], 1, 'Delocalised electrons move along the layers.'],
      ['Why is graphite slippery?', ['Weak forces between layers let them slide', 'It is wet', 'It has free ions', 'Its covalent bonds are weak'], 0, 'Layers are held by weak forces.'],
      ['Which substance has a giant covalent structure?', ['Carbon dioxide', 'Silicon dioxide', 'Methane', 'Water'], 1, 'Silicon dioxide (sand) is a giant network.'],
      ['Diamond and graphite are both forms of carbon. They are called…', ['isotopes', 'allotropes', 'ions', 'compounds'], 1, 'Allotropes = different structures of the same element.'],
      ['Why is diamond used on drill tips?', ['It conducts', 'It is very hard', 'It is slippery', 'It is cheap'], 1, 'Strong 3D network of covalent bonds makes it extremely hard.'],
      ['A substance melts at −182 °C and does not conduct. It is most likely…', ['giant covalent', 'ionic', 'simple molecular', 'a metal'], 2, 'Very low melting point = small molecules.']
    ],
    cards: [
      ['Simple molecular: properties', 'Low melting/boiling points, don\'t conduct. Weak forces between molecules.'],
      ['Giant covalent: properties', 'Very high melting points, hard, usually don\'t conduct. Many strong covalent bonds.'],
      ['Diamond structure', 'Each C makes 4 bonds; rigid 3D network.'],
      ['Diamond properties and use', 'Very hard, high melting point, no conduction. Cutting tools, jewellery.'],
      ['Graphite structure', 'Each C makes 3 bonds; layers of hexagons with weak forces between layers.'],
      ['Graphite properties and use', 'Soft, slippery, conducts. Pencils, lubricant, electrodes.'],
      ['Why graphite conducts', 'One spare (delocalised) electron per carbon moves along the layers.'],
      ['Allotropes', 'Different forms of the same element, e.g. diamond, graphite, graphene.'],
      ['Silicon dioxide', 'Sand. Giant covalent; hard, high melting point.']
    ],
    exam: [
      { cmd: 'Explain', marks: 2, q: 'Carbon dioxide is a gas at room temperature. Explain why.', ms: ['simple molecular / made of small molecules', 'weak forces between molecules', 'little energy needed to separate the molecules'], max: 2, tip: 'Say the forces BETWEEN molecules are weak, not that the bonds are weak.' },
      { cmd: 'Explain', marks: 3, q: 'Use ideas about structure to explain why graphite is used as a lubricant and as an electrode.', ms: ['layers of carbon atoms', 'weak forces between layers so layers can slide (lubricant)', 'each carbon has a delocalised/spare electron', 'electrons can move so it conducts (electrode)'], max: 3, tip: 'Two uses = make sure you explain BOTH.' },
      { cmd: 'Compare', marks: 3, q: 'Compare the structures and properties of diamond and graphite.', ms: ['diamond: each carbon bonded to 4 others; graphite: each carbon bonded to 3 others', 'graphite is in layers; diamond is a rigid 3D network', 'diamond is hard; graphite is soft/slippery', 'graphite conducts; diamond does not', 'both have high melting points / both giant covalent'], max: 3, tip: 'Each point should mention both substances.' },
      { cmd: 'Suggest', marks: 1, q: 'Suggest why silicon dioxide (sand) is used to line furnaces.', ms: ['very high melting point (it will not melt at high temperatures)'], tip: 'Link the property to the use.' }
    ]
  },
  /* ───────────────────────── 10.7 ───────────────────────── */
  {
    id: 'c107', code: '10.7', unit: 'Unit 10 Structure, bonding and properties',
    title: 'More about structures',
    intro: 'Putting it all together: identify a structure from its properties.',
    diagram: 'structures',
    notes: `
<p class="tip">This lesson pulls the unit together. Learn this table: exam questions often give you data (melting point, conductivity) and ask you to <b>identify the type of structure</b>.</p>

<h3>The big comparison table</h3>
<table class="tbl">
<tr><th></th><th>Giant ionic</th><th>Simple molecular</th><th>Giant covalent</th><th>Metallic</th></tr>
<tr><td>Made from</td><td>Metal + non-metal</td><td>Non-metals</td><td>Non-metals (C, Si, SiO<sub>2</sub>)</td><td>Metals</td></tr>
<tr><td>Particles</td><td>+ and − ions</td><td>Small molecules</td><td>Atoms in a giant network</td><td>+ ions in a “sea” of free electrons</td></tr>
<tr><td>Melting point</td><td>High</td><td><b>Low</b></td><td><b>Very high</b></td><td>Usually high</td></tr>
<tr><td>Conducts as solid?</td><td>No</td><td>No</td><td>No (graphite yes)</td><td><b>Yes</b></td></tr>
<tr><td>Conducts when molten/dissolved?</td><td><b>Yes</b></td><td>No</td><td>No</td><td>Yes (molten)</td></tr>
<tr><td>Dissolves in water?</td><td>Often</td><td>Some do</td><td>No</td><td>No</td></tr>
<tr><td>Examples</td><td>NaCl, MgO</td><td>H<sub>2</sub>O, CO<sub>2</sub>, O<sub>2</sub>, CH<sub>4</sub></td><td>Diamond, graphite, SiO<sub>2</sub></td><td>Copper, iron</td></tr>
</table>

<h3>Metallic bonding</h3>
{{dg:metallic}}
<ul>
<li>A metal is made of <b>positive metal ions</b> in a “sea” of <b>free (delocalised) electrons</b>. The electrons came from the metal atoms' outer shells.</li>
<li><b>Metallic bond</b>: the strong attraction between the positive ions and the moving electrons.</li>
<li>Metals <b>conduct electricity</b> because the <b>electrons can move</b>.</li>
<li>Metals are <b>malleable</b>: layers of ions can <b>slide</b> over each other and the electrons keep holding them together.</li>
<li>Usually <b>high melting points</b>: strong metallic bonds.</li>
</ul>

<h3>Three types of strong bond</h3>
<table class="tbl">
<tr><th>Bond</th><th>Between</th><th>Description</th></tr>
<tr><td><b>Ionic</b></td><td>Metal + non-metal</td><td>Electrostatic attraction between positive and negative ions</td></tr>
<tr><td><b>Covalent</b></td><td>Non-metals</td><td>A shared pair of electrons joining two atoms</td></tr>
<tr><td><b>Metallic</b></td><td>Metal atoms only</td><td>Positive metal ions held together by moving electrons</td></tr>
</table>
<p class="tip">Sorting trick: NaCl, MgO, BaI<sub>2</sub> → ionic. CH<sub>4</sub>, O<sub>2</sub>, NH<sub>3</sub> → covalent. Mg, Al, Cs → metallic.</p>
<h3>How to identify a mystery substance</h3>
<ol>
<li><b>Low melting point</b> (often below 100 °C, or a gas/liquid at room temperature)? → <b>simple molecular</b>.</li>
<li><b>Conducts when solid</b>? → <b>metal</b> (or graphite).</li>
<li><b>Only conducts when molten or dissolved</b>, high melting point? → <b>ionic</b>.</li>
<li><b>Very high melting point, never conducts, insoluble</b>? → <b>giant covalent</b>.</li>
</ol>

<h3>Why is sodium chloride brittle?</h3>
<p>If you hit it, layers of ions shift so that ions with the <b>same charge line up</b> next to each other. They <b>repel</b>, and the crystal shatters. (Metals don't do this: the sea of electrons keeps holding the ions together.)</p>
<h3>Key explanations to learn</h3>
<ul>
<li><b>Structure decides properties.</b> The type of particles and the forces between them explain everything.</li>
<li>High melting point = <b>lots of strong bonds/attractions</b> must be broken.</li>
<li>Conducting = <b>charged particles that are free to move</b> (ions or electrons).</li>
<li>Metals conduct and can be bent into shape (<b>malleable</b>) because layers of metal ions can slide, while free electrons hold them together.</li>
</ul>
`,
    terms: [
      ['Structure', 'How the particles in a substance are arranged and held together.'],
      ['Property', 'A characteristic of a substance, e.g. melting point, conductivity, hardness.'],
      ['Metallic structure', 'Positive metal ions in a sea of free (delocalised) electrons.'],
      ['Malleable', 'Can be hammered into shape without breaking.']
    ],
    mcq: [
      ['Substance X melts at 801 °C and conducts only when molten. It is…', ['simple molecular', 'giant ionic', 'giant covalent', 'a metal'], 1, 'High melting point + conducts only when molten = ionic.'],
      ['Substance Y is a gas at room temperature and does not conduct. It is…', ['simple molecular', 'giant ionic', 'giant covalent', 'a metal'], 0, 'Low boiling point = small molecules.'],
      ['Substance Z melts at 1700 °C, never conducts and does not dissolve. It is…', ['ionic', 'simple molecular', 'giant covalent', 'a metal'], 2, 'Very high melting point, no conduction, insoluble = giant covalent (e.g. SiO₂).'],
      ['Which substance conducts electricity as a solid?', ['Sodium chloride', 'Copper', 'Sulfur', 'Diamond'], 1, 'Metals have free electrons.'],
      ['For a substance to conduct electricity it must have…', ['strong bonds', 'charged particles that can move', 'a high melting point', 'molecules'], 1, 'Moving charge = current.'],
      ['Which pair are both giant covalent?', ['Diamond and silicon dioxide', 'Water and diamond', 'NaCl and graphite', 'CO₂ and SiO₂'], 0, 'CO₂ is simple molecular even though SiO₂ is giant covalent!']
    ],
    cards: [
      ['Low melting point, no conduction', 'Simple molecular.'],
      ['High melting point, conducts only when molten/dissolved', 'Giant ionic.'],
      ['Very high melting point, never conducts, insoluble', 'Giant covalent (graphite is the exception: it conducts).'],
      ['Conducts when solid', 'Metal (or graphite).'],
      ['CO₂ vs SiO₂', 'CO₂ = simple molecular gas. SiO₂ = giant covalent solid (sand).'],
      ['What is needed to conduct electricity?', 'Charged particles (ions or electrons) that are free to move.'],
      ['Metallic structure', 'Positive ions in a sea of free electrons.']
    ],
    exam: [
      { cmd: 'Identify', marks: 3, q: 'Data: A melts at −7 °C, does not conduct. B melts at 2852 °C, conducts when molten but not as a solid. C melts at 1710 °C, never conducts, insoluble. Identify the structure of A, B and C.', ms: ['A: simple molecular', 'B: (giant) ionic', 'C: giant covalent'], tip: 'Use the identify flowchart: melting point first, then conductivity.' },
      { cmd: 'Explain', marks: 2, q: 'Carbon dioxide (CO₂) is a gas but silicon dioxide (SiO₂) is a hard solid. Explain the difference.', ms: ['CO₂ is made of small/simple molecules with weak forces between them', 'SiO₂ is a giant covalent structure / many strong covalent bonds must be broken'], tip: 'Name the structure of each AND the forces involved.' },
      { cmd: 'Suggest', marks: 2, q: 'A student finds a white solid that dissolves in water and the solution conducts electricity. Suggest the type of structure and give a reason.', ms: ['ionic', 'solution conducts because ions are free to move'], tip: 'Prediction + reason.' }
    ]
  }
  ]
});
