/* Biology: Unit 9 Plant biology (9.7, 9.8) and Unit 10 Excretion and the kidney (10.1, 10.2) */
window.SUBJECTS = window.SUBJECTS || [];
window.SUBJECTS.push({
  id: 'biology',
  name: 'Biology',
  emoji: '🌿',
  color: 'bio',
  units: 'Unit 9 Plant biology · Unit 10 Excretion and the kidney',
  lessons: [
  /* ───────────────────────── 9.7 ───────────────────────── */
  {
    id: 'b97', code: '9.7', unit: 'Unit 9 Plant biology',
    title: 'Water and mineral transport in plants',
    intro: 'How water and minerals get from the soil, up the plant, and out of the leaves.',
    diagram: 'plantWater',
    notes: `
<h3>Why plants need water</h3>
<ul>
<li><b>Photosynthesis</b>: water is a raw material (carbon dioxide + water → glucose + oxygen).</li>
<li><b>Support</b>: water fills the vacuoles so cells are firm (turgid). Without enough water the plant <b>wilts</b>.</li>
<li><b>Transport</b>: minerals are carried dissolved in water.</li>
<li><b>Cooling</b>: water evaporating from leaves cools the plant.</li>
</ul>

<h3>Step 1: into the root</h3>
<ul>
<li><b>Root hair cells</b> have a long, thin extension that gives a very <b>large surface area</b> for absorbing water and minerals.</li>
<li>Water enters root hair cells by <b>osmosis</b> (from the soil, where there is more water, into the cell).</li>
<li><b>Mineral ions</b> (e.g. nitrates, magnesium) are taken in from the soil water, dissolved.</li>
<li>Root hair cells have <b>no chloroplasts</b>: they are underground, so there is no light for photosynthesis.</li>
</ul>

<h3>Step 2: up the stem</h3>
<ul>
<li>Water passes across the root to the <b>xylem</b> vessels.</li>
<li>Xylem carries water and minerals <b>up</b> through the root, stem and into the leaves, in a continuous column. This flow is called the <b>transpiration stream</b>.</li>
</ul>

<h3>Step 3: out of the leaves (transpiration)</h3>
<ul>
<li><b>Transpiration</b> is the loss of water vapour from the leaves.</li>
<li>Water <b>evaporates</b> from cells inside the leaf and the vapour <b>diffuses</b> out through tiny pores called <b>stomata</b> (mostly on the underside of the leaf).</li>
<li>Each stoma is opened and closed by two <b>guard cells</b>.</li>
<li>As water leaves the top of the plant, more water is <b>pulled up</b> the xylem to replace it.</li>
</ul>

<h3>What speeds up transpiration?</h3>
<table class="tbl">
<tr><th>Condition</th><th>Effect</th><th>Why</th></tr>
<tr><td>Higher temperature</td><td>Faster ↑</td><td>Water evaporates faster</td></tr>
<tr><td>More wind</td><td>Faster ↑</td><td>Water vapour is blown away from the leaf</td></tr>
<tr><td>Brighter light</td><td>Faster ↑</td><td>Stomata open wider for photosynthesis</td></tr>
<tr><td>More humid air</td><td>Slower ↓</td><td>Air is already full of water vapour</td></tr>
</table>

<h3>Where the water goes in the leaf</h3>
<ul>
<li>Water reaches the <b>palisade mesophyll</b> cells (and other leaf cells), where it is used in <b>photosynthesis</b> and for growth.</li>
<li>To make sugar (glucose) by photosynthesis a plant needs <b>water</b>, <b>carbon dioxide</b> and <b>light</b>, absorbed by <b>chlorophyll</b>.</li>
<li>In the celery experiment, the <b>dye spreads through the veins</b> and colours the leaves. Only the <b>water</b> evaporates out of the stomata; the <b>dye stays behind</b>.</li>
</ul>
<h3>Minerals plants need</h3>
<ul>
<li><b>Nitrates</b>: to make proteins for growth. Lack of nitrates → <b>stunted growth</b>, yellow older leaves.</li>
<li><b>Magnesium</b>: to make <b>chlorophyll</b>. Lack of magnesium → <b>yellow leaves</b> (not enough chlorophyll).</li>
<li>Farmers add <b>fertilisers</b> to replace minerals in the soil.</li>
</ul>

<h3>Classic experiment</h3>
<p>Stand a stick of celery (or a white flower) in water with <b>coloured dye</b>. After a few hours the dye shows up in the leaves/petals. Cut across the stalk: the dye is only in small dots, which are the <b>xylem</b> vessels. This shows water travels up the xylem.</p>
`,
    terms: [
      ['Root hair cell', 'Root cell with a long extension that gives a large surface area to absorb water and minerals.'],
      ['Osmosis', 'Movement of water through a partially permeable membrane from a dilute solution (lots of water) to a more concentrated solution.'],
      ['Xylem', 'Tubes that carry water and minerals up from the roots to the leaves.'],
      ['Transpiration', 'Loss of water vapour from the leaves (mainly through the stomata).'],
      ['Transpiration stream', 'The continuous flow of water from roots, up the xylem, to the leaves.'],
      ['Stoma (plural stomata)', 'A tiny pore in a leaf that lets gases and water vapour in and out.'],
      ['Guard cells', 'Pair of cells that open and close a stoma.'],
      ['Wilting', 'Drooping of a plant when its cells lose too much water.']
    ],
    mcq: [
      ['Which cells absorb most of the water a plant takes in?', ['Palisade cells', 'Root hair cells', 'Guard cells', 'Phloem cells'], 1, 'Root hair cells have a huge surface area for absorbing water from the soil.'],
      ['By which process does water enter a root hair cell?', ['Osmosis', 'Respiration', 'Photosynthesis', 'Transpiration'], 0, 'Water moves into the root hair cell by osmosis.'],
      ['What is transpiration?', ['Taking in carbon dioxide', 'Loss of water vapour from leaves', 'Moving sugar around a plant', 'Water entering the roots'], 1, 'Transpiration is water vapour evaporating and leaving the leaves through the stomata.'],
      ['Which change would SLOW DOWN transpiration?', ['A windy day', 'A hotter day', 'More humid air', 'Brighter light'], 2, 'Humid air already holds lots of water vapour, so less diffuses out of the leaf.'],
      ['Why do root hair cells not have chloroplasts?', ['They are too small', 'They are underground with no light', 'They are dead', 'They only store starch'], 1, 'No light reaches them, so they cannot photosynthesise.'],
      ['A plant has yellow leaves. Which mineral is it most likely short of?', ['Magnesium', 'Calcium', 'Iron oxide', 'Sodium chloride'], 0, 'Magnesium is needed to make chlorophyll, the green pigment.'],
      ['Celery is left in red dye. Where is the dye seen in a cut stalk?', ['Phloem', 'Xylem', 'Cell walls only', 'Stomata'], 1, 'Water (and dye) travels up the xylem vessels.'],
      ['What opens and closes the stomata?', ['Root hairs', 'Xylem', 'Guard cells', 'Chloroplasts'], 2, 'Two guard cells surround each stoma and control its size.']
    ],
    cards: [
      ['What does a root hair cell do?', 'Absorbs water (by osmosis) and minerals from the soil. Large surface area.'],
      ['Path of water through a plant', 'Soil → root hair cells → across root → xylem → stem → leaves → evaporates out of stomata.'],
      ['Define transpiration', 'Loss of water vapour from the leaves of a plant.'],
      ['4 things that speed up transpiration', 'Higher temperature, wind, bright light, low humidity (dry air).'],
      ['Why does humid air slow transpiration?', 'The air already has lots of water vapour, so less diffuses out of the leaf.'],
      ['Nitrates are needed for…', 'Making proteins, so the plant can grow. Shortage = stunted growth.'],
      ['Magnesium is needed for…', 'Making chlorophyll. Shortage = yellow leaves.'],
      ['4 uses of water in a plant', 'Photosynthesis, support (keeps cells firm), transporting minerals, cooling.']
    ],
    exam: [
      { cmd: 'State', marks: 1, q: 'State the name of the process by which water enters root hair cells.', ms: ['osmosis'], tip: '“State” = a short answer. One word is enough.' },
      { cmd: 'Explain', marks: 2, q: 'Explain how the shape of a root hair cell helps it do its job.', ms: ['long, thin extension / hair-like projection', 'gives a large surface area', 'so it can absorb more water and minerals (faster)'], max: 2, tip: 'Link the feature → what it gives → why that helps.' },
      { cmd: 'Describe', marks: 3, q: 'Describe the path that water takes from the soil to the air around a leaf.', ms: ['enters root hair cells (by osmosis)', 'moves up through the xylem (in the stem)', 'evaporates in the leaf', 'water vapour leaves through the stomata'], max: 3, tip: 'Describe = put the steps in order. Use the key words xylem and stomata.' },
      { cmd: 'Predict', marks: 2, q: 'A plant is moved from a cool, still room to a hot, windy balcony. Predict what happens to its rate of transpiration and give one reason.', ms: ['transpiration increases / gets faster', 'higher temperature makes water evaporate faster OR wind carries water vapour away from the leaf'], tip: 'Give the prediction first, then the reason.' },
      { cmd: 'Suggest', marks: 2, q: 'A farmer notices her crop plants are small with yellow older leaves. Suggest what the problem is and what she could do.', ms: ['lack of nitrates (or minerals) in the soil', 'add fertiliser (containing nitrates)'], tip: '“Suggest” means apply what you know to a new situation. Any sensible answer can score.' }
    ]
  },
  /* ───────────────────────── 9.8 ───────────────────────── */
  {
    id: 'b98', code: '9.8', unit: 'Unit 9 Plant biology',
    title: 'Xylem, phloem and plant pests',
    intro: 'The two transport tissues in plants, and the pests that attack them.',
    diagram: 'xylemPhloem',
    notes: `
<h3>Two transport tissues</h3>
<table class="tbl">
<tr><th></th><th>Xylem</th><th>Phloem</th></tr>
<tr><td>Carries</td><td><b>Water and minerals</b></td><td><b>Sugars</b> (sucrose) and other food made in the leaves</td></tr>
<tr><td>Direction</td><td><b>Upwards only</b> (roots → leaves)</td><td><b>Up and down</b> (from leaves to where it is needed)</td></tr>
<tr><td>Cells</td><td><b>Dead</b> cells, hollow tubes, no end walls</td><td><b>Living</b> cells (sieve tubes) with <b>sieve plates</b> (end walls with holes)</td></tr>
<tr><td>Walls</td><td>Thick, strengthened with <b>lignin</b>, which also supports the plant</td><td>Thin walls</td></tr>
</table>

<h3>Xylem</h3>
<ul>
<li>Made of dead cells joined end to end. Their end walls have broken down to make <b>long hollow tubes</b>, so water flows easily.</li>
<li>Walls contain <b>lignin</b>, which makes them strong and waterproof and helps hold the plant up. (Wood is mostly xylem.)</li>
</ul>

<h3>Phloem</h3>
<ul>
<li>Carries dissolved <b>sugars</b> made by photosynthesis from the leaves to other parts: growing shoots, roots, fruits and storage organs (e.g. potatoes).</li>
<li>Can carry food <b>up or down</b>, to wherever it is needed.</li>
<li>Made of living <b>sieve tube</b> cells. <b>Companion cells</b> next to them keep them alive.</li>
</ul>

<h3>Vascular bundles</h3>
<ul>
<li>Xylem and phloem run together in <b>vascular bundles</b> (the veins of a leaf).</li>
<li>In a stem the bundles are arranged in a <b>ring</b> near the outside; xylem is on the <b>inside</b> of each bundle, phloem on the <b>outside</b>.</li>
<li>In a root, the xylem is in the <b>centre</b>.</li>
</ul>

<h3>In a leaf vein</h3>
<p>The <b>xylem</b> is on the <b>upper</b> side of the vein (larger, empty-looking tubes) and the <b>phloem</b> is on the <b>lower</b> side (smaller cells). An aphid on the underside of a leaf pushes its mouthparts into the <b>phloem</b> because that's where the <b>sugar</b> is: the xylem only has water and minerals.</p>
<h3>Plant pests</h3>
<ul>
<li>A <b>pest</b> is an organism that damages crops or plants.</li>
<li><b>Aphids</b> (greenfly) push their sharp, needle-like mouthparts into the <b>phloem</b> and suck out the sugary sap.</li>
<li>This takes food away from the plant, so it <b>grows less</b>, and aphids can <b>spread diseases (viruses)</b> from plant to plant.</li>
<li>Other pests eat leaves (e.g. caterpillars, slugs, locusts), so the plant has less leaf area for photosynthesis.</li>
</ul>

<h3>Controlling pests</h3>
<ul>
<li><b>Pesticides</b> (insecticides): chemicals that kill pests. Problems: they can kill <b>helpful insects</b> too (e.g. bees), can build up in food chains, and pests can become <b>resistant</b>.</li>
<li><b>Biological control</b>: using a natural predator, e.g. <b>ladybirds eat aphids</b>. No chemicals, but it is slower and the predator might eat other things.</li>
</ul>
`,
    terms: [
      ['Xylem', 'Dead, hollow tubes with lignin walls; carry water and minerals upwards.'],
      ['Phloem', 'Living tubes (sieve tubes) that carry sugars up and down the plant.'],
      ['Lignin', 'Tough substance in xylem walls that makes them strong and waterproof.'],
      ['Sieve plate', 'End wall of a phloem cell with holes in it, letting sap flow through.'],
      ['Vascular bundle', 'A group of xylem and phloem running together (a vein).'],
      ['Pest', 'An organism that damages crops or other plants.'],
      ['Aphid', 'Small insect that feeds on phloem sap and can spread plant viruses.'],
      ['Biological control', 'Using a natural predator to control a pest, e.g. ladybirds eating aphids.']
    ],
    mcq: [
      ['What does phloem carry?', ['Water only', 'Minerals only', 'Sugars', 'Oxygen'], 2, 'Phloem carries the sugars made in the leaves to other parts of the plant.'],
      ['Which statement about xylem is correct?', ['It is made of living cells', 'It carries sugar down to the roots', 'It is made of dead cells with lignin walls', 'It has sieve plates'], 2, 'Xylem cells are dead, hollow and strengthened with lignin.'],
      ['In which direction does phloem transport substances?', ['Up only', 'Down only', 'Up and down', 'Sideways only'], 2, 'Phloem moves sugars to wherever they are needed: up or down.'],
      ['Aphids feed by piercing which tissue?', ['Xylem', 'Phloem', 'Root hair cells', 'Guard cells'], 1, 'They suck the sugary sap from the phloem.'],
      ['Why does lignin help a plant?', ['It makes sugar', 'It strengthens xylem and supports the plant', 'It absorbs light', 'It kills pests'], 1, 'Lignin makes the xylem walls strong and helps hold the plant up.'],
      ['Ladybirds are released onto crops to eat aphids. This is called…', ['Pesticide use', 'Biological control', 'Transpiration', 'Fertilising'], 1, 'Using a natural predator is biological control.'],
      ['Give a problem with using insecticides.', ['They feed the plant', 'They can kill helpful insects such as bees', 'They make the soil wetter', 'They speed up photosynthesis'], 1, 'Insecticides are not selective: they can kill useful insects too.'],
      ['In a stem, where is the xylem in a vascular bundle?', ['On the outside', 'On the inside (towards the centre)', 'In the leaves only', 'In the epidermis'], 1, 'In a stem, xylem is on the inner side of each bundle and phloem on the outer side.']
    ],
    cards: [
      ['Xylem carries…', 'Water and minerals, upwards only (roots → leaves).'],
      ['Phloem carries…', 'Sugars (food), up AND down the plant.'],
      ['Xylem cells: living or dead?', 'Dead. Hollow tubes, no end walls, lignin in walls.'],
      ['Phloem cells: living or dead?', 'Living. Sieve tubes with sieve plates, plus companion cells.'],
      ['What is lignin for?', 'Makes xylem walls strong and waterproof; supports the plant.'],
      ['How do aphids harm plants?', 'Suck sugary sap from phloem (less food for the plant) and spread viruses.'],
      ['Biological control example', 'Ladybirds eat aphids.'],
      ['2 problems with pesticides', 'Kill helpful insects (e.g. bees); pests can become resistant; can build up in food chains.']
    ],
    exam: [
      { cmd: 'Compare', marks: 3, q: 'Compare xylem and phloem. Give three differences.', ms: ['xylem carries water/minerals; phloem carries sugars', 'xylem flows upwards only; phloem flows up and down', 'xylem cells are dead; phloem cells are living', 'xylem has lignin/thick walls; phloem has sieve plates'], max: 3, tip: 'For “compare”, say something about BOTH in each point: “xylem…, whereas phloem…”.' },
      { cmd: 'Explain', marks: 2, q: 'Explain why xylem cells are well suited to carrying water.', ms: ['no end walls / hollow / continuous tube', 'so water can flow through easily', 'walls strengthened with lignin so they do not collapse'], max: 2, tip: 'Feature + why it helps.' },
      { cmd: 'Explain', marks: 2, q: 'Aphids feed on phloem. Explain why plants infested with aphids grow more slowly.', ms: ['aphids take the sugars from the phloem', 'so less sugar/food reaches growing parts', '(also) aphids spread viruses/disease'], max: 2, tip: 'Use the word sugar and say WHERE it can no longer reach.' },
      { cmd: 'Evaluate', marks: 3, q: 'A farmer could spray insecticide or release ladybirds to control aphids. Evaluate the two methods.', ms: ['insecticide: works quickly / kills most aphids', 'insecticide: also kills helpful insects (e.g. bees) / aphids may become resistant', 'ladybirds: no chemicals / do not harm other insects', 'ladybirds: slower / may not remove all aphids / may fly away', 'a sensible conclusion about which is better'], max: 3, tip: '“Evaluate” = give good AND bad points, then a judgement.' }
    ]
  },
  /* ───────────────────────── 10.1 ───────────────────────── */
  {
    id: 'b101', code: '10.1', unit: 'Unit 10 Excretion and the kidney',
    title: 'What is excretion?',
    intro: 'Getting rid of the waste made by the chemical reactions in your cells.',
    diagram: 'excretionOrgans',
    notes: `
<h3>Definition</h3>
<p class="key"><b>Excretion</b> is the removal of <b>waste products of metabolism</b> (the chemical reactions that happen in cells), toxic substances and substances that are in excess.</p>

<h3>Excretion is NOT egestion</h3>
<ul>
<li><b>Egestion</b> is getting rid of <b>faeces</b> (undigested food). This food never entered the body's cells, so it is not made by metabolism.</li>
<li><b>Excretion</b> removes wastes that cells have <b>made</b>.</li>
</ul>

<h3>Why excrete?</h3>
<p>If waste products build up they can be <b>toxic (poisonous)</b> and damage cells and stop reactions working properly.</p>

<h3>The main waste products and how they leave</h3>
<table class="tbl">
<tr><th>Waste</th><th>Made by</th><th>Removed by</th></tr>
<tr><td><b>Carbon dioxide</b></td><td>Respiration in every cell</td><td><b>Lungs</b> (breathed out)</td></tr>
<tr><td><b>Urea</b></td><td>The <b>liver</b>, when it breaks down excess amino acids (from protein)</td><td><b>Kidneys</b> (in urine)</td></tr>
<tr><td><b>Excess water and salts</b></td><td>Food, drink and respiration</td><td><b>Kidneys</b> (urine) and <b>skin</b> (sweat)</td></tr>
</table>

<h3>Excretory organs</h3>
<ul>
<li><b>Lungs</b>: carbon dioxide (and some water vapour).</li>
<li><b>Kidneys</b>: urea, excess water and salts → urine.</li>
<li><b>Skin</b>: sweat (water, salts, a little urea).</li>
<li><b>Liver</b>: makes urea from excess amino acids so it can be removed.</li>
</ul>

<h3>Plants excrete too</h3>
<p>Plants get rid of <b>oxygen</b> (waste from photosynthesis) and <b>carbon dioxide</b> (from respiration at night) through their <b>stomata</b>.</p>
`,
    terms: [
      ['Excretion', 'Removal of waste products of metabolism, toxic substances and substances in excess.'],
      ['Metabolism', 'All the chemical reactions that happen in living cells.'],
      ['Egestion', 'Removal of undigested food (faeces) from the gut. NOT excretion.'],
      ['Urea', 'Waste made by the liver from excess amino acids; removed by the kidneys in urine.'],
      ['Urine', 'Liquid made by the kidneys: water, urea and salts.'],
      ['Excretory organs', 'Lungs, kidneys, skin (and the liver, which makes urea).']
    ],
    mcq: [
      ['Which is the best definition of excretion?', ['Removing undigested food', 'Removing waste products made by cell reactions', 'Taking in oxygen', 'Breaking down large food molecules'], 1, 'Excretion removes waste products of metabolism.'],
      ['Which process is egestion, not excretion?', ['Breathing out carbon dioxide', 'Producing urine', 'Removing faeces', 'Sweating'], 2, 'Faeces is undigested food that never entered cells, so removing it is egestion.'],
      ['Which organ makes urea?', ['Kidney', 'Liver', 'Lungs', 'Bladder'], 1, 'The liver breaks down excess amino acids, forming urea.'],
      ['Which waste product do the lungs remove?', ['Urea', 'Carbon dioxide', 'Faeces', 'Glucose'], 1, 'Carbon dioxide from respiration is breathed out.'],
      ['Urea is formed from the breakdown of…', ['Fats', 'Starch', 'Excess amino acids', 'Glucose'], 2, 'Amino acids come from protein; extra ones are broken down in the liver.'],
      ['Which waste product is made in every respiring cell?', ['Urea', 'Carbon dioxide', 'Bile', 'Salt'], 1, 'Respiration happens in all cells and makes carbon dioxide.'],
      ['How do plants excrete oxygen?', ['Through roots', 'Through stomata in leaves', 'Through phloem', 'Through flowers'], 1, 'Gases leave the leaf through the stomata.']
    ],
    cards: [
      ['Define excretion', 'Removal of waste products of metabolism, toxic substances and substances in excess.'],
      ['Excretion vs egestion', 'Excretion = waste made by cells. Egestion = removing undigested food (faeces).'],
      ['Carbon dioxide is removed by…', 'The lungs. It is made by respiration.'],
      ['Urea is made by… and removed by…', 'Made by the liver (from excess amino acids); removed by the kidneys in urine.'],
      ['What does sweat contain?', 'Water, salts and a little urea.'],
      ['Why must waste be removed?', 'It can be toxic and damage cells.'],
      ['Name 4 organs involved in excretion', 'Lungs, kidneys, skin, liver.']
    ],
    exam: [
      { cmd: 'Define', marks: 1, q: 'Define excretion.', ms: ['removal of waste products of metabolism / of chemical reactions in cells (allow: toxic substances or substances in excess)'], tip: '“Define” = the exact meaning. Learn the definition word for word.' },
      { cmd: 'Explain', marks: 2, q: 'Explain why removing faeces from the body is NOT an example of excretion.', ms: ['faeces is undigested food', 'it has not been made by metabolism / has never been inside body cells', '(so it is egestion)'], max: 2, tip: 'Explain = give the reason, not just the name.' },
      { cmd: 'Name', marks: 3, q: 'Name the organ that removes each of these wastes from the body: (a) carbon dioxide (b) urea (c) sweat.', ms: ['(a) lungs', '(b) kidneys', '(c) skin'], tip: 'One mark for each correct organ.' },
      { cmd: 'Describe', marks: 2, q: 'Describe how urea is produced in the body.', ms: ['excess amino acids / protein', 'broken down in the liver (to form urea)'], tip: 'Mention WHERE (liver) and FROM WHAT (excess amino acids).' }
    ]
  },
  /* ───────────────────────── 10.2 ───────────────────────── */
  {
    id: 'b102', code: '10.2', unit: 'Unit 10 Excretion and the kidney',
    title: 'The human excretory system',
    intro: 'Kidneys, ureters, bladder and urethra: how blood is cleaned and urine is made.',
    diagram: 'urinary',
    notes: `
<h3>Parts of the excretory (urinary) system</h3>
<table class="tbl">
<tr><th>Part</th><th>Job</th></tr>
<tr><td><b>Renal artery</b></td><td>Brings blood (with urea) <b>to</b> the kidney</td></tr>
<tr><td><b>Kidneys</b> (×2)</td><td><b>Filter the blood</b>, remove urea, excess water and salts, and make urine</td></tr>
<tr><td><b>Renal vein</b></td><td>Carries cleaned blood <b>away</b> from the kidney</td></tr>
<tr><td><b>Ureters</b> (×2)</td><td>Tubes carrying urine from each kidney to the bladder</td></tr>
<tr><td><b>Bladder</b></td><td>Stores urine</td></tr>
<tr><td><b>Urethra</b></td><td>Tube carrying urine out of the body</td></tr>
</table>
<p class="tip">Order of urine: <b>kidney → ureter → bladder → urethra</b>. Don't mix up <b>ureter</b> (kidney to bladder) and <b>urethra</b> (bladder to outside).</p>

<h3>How a kidney cleans blood</h3>
<p>Each kidney contains about a <b>million tiny tubules</b> called <b>nephrons</b>. Each one works in two main stages:</p>
<ol>
<li><b>Filtration</b>: blood is under high pressure. Small molecules (water, glucose, salts, urea) are <b>squeezed out</b> of the blood into the tubule. Large things (blood cells and proteins) are too big and stay in the blood.</li>
<li><b>Reabsorption</b>: useful substances are taken <b>back into the blood</b>: <b>all the glucose</b>, and as much water and salt as the body needs.</li>
</ol>
<p>What is left (water, <b>urea</b> and extra salts) is <b>urine</b>. It flows to the ureter.</p>

<h3>A model of the kidney</h3>
<p>Rice grains, lentils and sugar are stirred into water and poured through a <b>sieve</b>:</p>
<ul>
<li><b>Sieve</b> = the <b>kidney</b> (it filters).</li>
<li><b>Lentils and rice grains</b> = <b>blood cells</b>: too big to pass through, so they stay in the blood.</li>
<li><b>Sugar</b> (dissolved, tiny) = <b>waste product (urea)</b>: small enough to pass through, like urea leaving in urine.</li>
</ul>
<h3>What's in urine?</h3>
<ul>
<li>Mostly <b>water</b>, plus <b>urea</b> and <b>salts</b>.</li>
<li>Normally <b>no glucose</b> and <b>no protein</b>. Glucose in urine can be a sign of <b>diabetes</b>; protein can mean the kidneys are damaged.</li>
</ul>

<h3>Water balance</h3>
<ul>
<li>Drink a lot → kidneys make <b>lots of dilute (pale)</b> urine.</li>
<li>Hot day, lots of sweating, little to drink → <b>small amount of concentrated (dark)</b> urine.</li>
</ul>

<h3>When kidneys fail</h3>
<ul>
<li><b>Dialysis</b>: a machine filters the blood. Blood flows past a <b>partially permeable membrane</b>; urea and excess salts diffuse out into the dialysis fluid. Needed several times a week, for hours.</li>
<li><b>Kidney transplant</b>: a healthy kidney from a donor. The body may <b>reject</b> it, so the donor must be a close tissue match and the patient takes drugs to stop rejection. A person can live with one kidney.</li>
</ul>
`,
    terms: [
      ['Kidney', 'Organ that filters blood and makes urine.'],
      ['Renal artery / renal vein', 'Artery brings blood to the kidney; vein takes cleaned blood away.'],
      ['Ureter', 'Tube from each kidney to the bladder.'],
      ['Bladder', 'Muscular bag that stores urine.'],
      ['Urethra', 'Tube that carries urine from the bladder out of the body.'],
      ['Nephron', 'One of about a million tiny tubules in a kidney that filter blood.'],
      ['Filtration', 'Small molecules are squeezed out of the blood into the nephron.'],
      ['Reabsorption', 'Useful substances (all glucose, needed water and salts) go back into the blood.'],
      ['Dialysis', 'Using a machine with a partially permeable membrane to clean the blood when kidneys fail.']
    ],
    mcq: [
      ['Which tube carries urine from a kidney to the bladder?', ['Urethra', 'Ureter', 'Renal artery', 'Renal vein'], 1, 'Ureter: kidney → bladder. Urethra: bladder → outside.'],
      ['Which blood vessel brings blood containing urea TO the kidney?', ['Renal vein', 'Renal artery', 'Aorta only', 'Ureter'], 1, 'Arteries carry blood to organs; the renal artery supplies the kidney.'],
      ['Which substance is normally NOT found in urine of a healthy person?', ['Water', 'Urea', 'Salts', 'Glucose'], 3, 'All glucose is reabsorbed back into the blood.'],
      ['Where is urine stored?', ['Kidney', 'Ureter', 'Bladder', 'Liver'], 2, 'The bladder stores urine until it is released.'],
      ['Why are blood cells not filtered out of the blood in the kidney?', ['They are too large', 'They are dead', 'They are reabsorbed', 'They dissolve'], 0, 'Only small molecules can be squeezed out during filtration.'],
      ['On a very hot day, what happens to your urine?', ['More and paler', 'Less and more concentrated', 'Contains glucose', 'No change'], 1, 'You lose water as sweat, so the kidneys keep more water: less, darker urine.'],
      ['In dialysis, urea passes out of the blood by…', ['Osmosis', 'Diffusion through a partially permeable membrane', 'Respiration', 'Active pumping by the heart'], 1, 'Urea diffuses from the blood (high concentration) into the fluid (none).'],
      ['What is a risk of a kidney transplant?', ['The kidney may be rejected', 'It makes more urea', 'It blocks the urethra', 'It stops sweating'], 0, 'The immune system may attack the new kidney.']
    ],
    cards: [
      ['Order of the urinary system', 'Kidney → ureter → bladder → urethra.'],
      ['Ureter vs urethra', 'Ureter: kidney to bladder. Urethra: bladder to outside.'],
      ['Renal artery vs renal vein', 'Artery brings blood TO kidney (with urea). Vein takes cleaned blood AWAY.'],
      ['Two stages in the kidney', '1 Filtration (small molecules out of blood). 2 Reabsorption (glucose, needed water and salts back in).'],
      ['What is urine made of?', 'Water, urea and salts.'],
      ['Glucose in urine is a sign of…', 'Diabetes.'],
      ['Hot day: urine?', 'Less urine, more concentrated (darker).'],
      ['Two treatments for kidney failure', 'Dialysis and kidney transplant.'],
      ['Nephron', 'Tiny tubule in the kidney (about a million per kidney) that filters the blood.']
    ],
    exam: [
      { cmd: 'Name', marks: 4, q: 'Name the parts of the urinary system, in order, that urine passes through from where it is made to where it leaves the body.', ms: ['kidney', 'ureter', 'bladder', 'urethra'], tip: 'Spelling counts if it changes the word: ureter ≠ urethra.' },
      { cmd: 'Explain', marks: 2, q: 'Explain why there is normally no glucose in urine, even though glucose is filtered out of the blood in the kidney.', ms: ['glucose is reabsorbed (back into the blood)', 'all of it is reabsorbed / it is useful (needed for respiration)'], tip: 'Use the key word reabsorbed.' },
      { cmd: 'Explain', marks: 2, q: 'Explain why a person produces a smaller volume of more concentrated urine on a hot day.', ms: ['more water lost by sweating', 'kidneys reabsorb more water (into the blood) / less water in urine'], tip: 'Two links: cause (sweating) → effect (kidneys keep water).' },
      { cmd: 'Describe', marks: 3, q: 'Describe how a dialysis machine removes urea from the blood of a patient with kidney failure.', ms: ['blood flows past/through a partially permeable membrane', 'dialysis fluid contains no urea', 'urea diffuses out of the blood into the fluid', '(from high to low concentration)'], max: 3, tip: 'Name the membrane and the process (diffusion).' },
      { cmd: 'Suggest', marks: 2, q: 'Suggest one advantage and one disadvantage of a kidney transplant compared with dialysis.', ms: ['advantage: no need to spend hours on a machine several times a week / normal life / long-term solution', 'disadvantage: risk of rejection / need drugs for life / need to wait for a donor / surgery risk'], tip: 'One mark each. Be specific.' }
    ]
  }
  ]
});
