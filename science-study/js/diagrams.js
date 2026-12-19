/* Simple labelled SVG diagrams. Colours come from CSS variables so they work in light and dark mode. */
(function () {
  const W = (vb, inner, label) =>
    `<figure class="diagram"><svg viewBox="${vb}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">
      <defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="var(--acc)"/></marker></defs>
      ${inner}</svg><figcaption>${label}</figcaption></figure>`;
  const t = (x, y, s, cls = 'lbl', anchor = 'start') => `<text x="${x}" y="${y}" class="${cls}" text-anchor="${anchor}">${s}</text>`;
  const arrow = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="arr" marker-end="url(#ah)"/>`;

  /* sine path helper */
  function wave(x0, y0, w, amp, cycles, phase = 0) {
    let d = '';
    const n = 160;
    for (let i = 0; i <= n; i++) {
      const x = x0 + (w * i) / n;
      const y = y0 - amp * Math.sin((2 * Math.PI * cycles * i) / n + phase);
      d += (i ? 'L' : 'M') + x.toFixed(1) + ',' + y.toFixed(1);
    }
    return d;
  }
  const axis = (x, y, w) => `<line x1="${x}" y1="${y}" x2="${x + w}" y2="${y}" class="axis"/>`;

  const D = {};

  D.plantWater = () => W('0 0 360 300', `
    <rect x="0" y="230" width="360" height="70" class="soil"/>
    <path d="M180 232 L180 70" class="stem"/>
    <path d="M180 120 Q240 80 300 105 Q240 135 180 120Z" class="leaf"/>
    <path d="M180 150 Q120 110 60 135 Q120 165 180 150Z" class="leaf"/>
    <path d="M180 232 L150 290 M180 232 L210 292 M180 240 L180 296 M165 262 L140 270 M195 265 L222 272" class="root"/>
    <line x1="180" y1="225" x2="180" y2="90" class="xylem"/>
    ${arrow(196, 220, 196, 130)}
    ${t(204, 190, 'Water moves')}${t(204, 206, 'up the xylem')}
    ${arrow(285, 108, 330, 70)}${arrow(70, 138, 28, 105)}
    ${t(222, 38, 'Water vapour leaves')}${t(222, 53, 'through stomata')}
    ${t(6, 90, 'Transpiration')}
    ${arrow(96, 262, 136, 268)}
    ${t(6, 282, 'Root hair cells take in')}${t(6, 296, 'water (osmosis) + minerals')}
  `, 'Water travels from soil → root hairs → xylem → leaves → out of stomata');

  D.xylemPhloem = () => W('0 0 360 320', `
    <rect x="45" y="20" width="56" height="180" class="tube xy"/>
    ${[45, 75, 105, 135, 165].map(y => `<line x1="45" y1="${y}" x2="101" y2="${y}" class="lignin"/>`).join('')}
    ${arrow(73, 190, 73, 32)}
    ${t(73, 222, 'XYLEM', 'lbl b', 'middle')}
    ${t(10, 246, '• dead cells, hollow tubes')}${t(10, 264, '• no end walls')}${t(10, 282, '• lignin in walls')}${t(10, 300, '• water + minerals, UP only')}
    <rect x="210" y="20" width="50" height="180" class="tube ph"/>
    ${[80, 140].map(y => `<line x1="210" y1="${y}" x2="260" y2="${y}" class="sieve"/>`).join('')}
    <rect x="262" y="30" width="16" height="160" rx="6" class="comp"/>
    ${arrow(226, 110, 226, 32)}${arrow(244, 110, 244, 190)}
    ${t(235, 222, 'PHLOEM', 'lbl b', 'middle')}
    ${t(190, 246, '• living cells')}${t(190, 264, '• sieve plates')}${t(190, 282, '• sugars (food),')}${t(198, 300, 'UP and DOWN')}
    ${t(284, 100, 'companion', 'lbl s')}${t(284, 113, 'cell', 'lbl s')}
    ${t(284, 145, 'sieve', 'lbl s')}${t(284, 158, 'plate', 'lbl s')}
  `, 'Xylem (left) and phloem (right)');

  D.excretionOrgans = () => W('0 0 360 210', `
    ${[['Lungs', 'carbon dioxide', 20, 30], ['Kidneys', 'urea, water, salts', 190, 30], ['Skin', 'sweat (water, salts)', 20, 120], ['Liver', 'MAKES urea from excess amino acids', 190, 120]]
      .map(([a, b, x, y]) => `<rect x="${x}" y="${y}" width="150" height="70" rx="12" class="box"/>${t(x + 75, y + 30, a, 'lbl b', 'middle')}${t(x + 75, y + 50, b, 'lbl s', 'middle')}`).join('')}
  `, 'Organs of excretion and what they remove');

  D.urinary = () => W('0 0 360 320', `
    <line x1="180" y1="10" x2="180" y2="200" class="vessel a"/>
    <line x1="196" y1="10" x2="196" y2="200" class="vessel v"/>
    <ellipse cx="105" cy="90" rx="38" ry="55" class="kidney"/>
    <ellipse cx="270" cy="90" rx="38" ry="55" class="kidney"/>
    <line x1="140" y1="80" x2="180" y2="80" class="vessel a"/><line x1="140" y1="100" x2="196" y2="100" class="vessel v"/>
    <line x1="233" y1="80" x2="180" y2="80" class="vessel a"/><line x1="233" y1="100" x2="196" y2="100" class="vessel v"/>
    <path d="M120 140 Q140 200 165 235" class="ureter"/><path d="M255 140 Q235 200 210 235" class="ureter"/>
    <path d="M150 230 Q188 210 226 230 Q232 275 188 282 Q144 275 150 230Z" class="bladder"/>
    <line x1="188" y1="282" x2="188" y2="315" class="ureter"/>
    ${t(20, 30, 'Kidney', 'lbl b')}
    ${t(300, 170, 'Ureter', 'lbl b')}
    ${t(236, 262, 'Bladder', 'lbl b')}
    ${t(200, 310, 'Urethra', 'lbl b')}
    ${t(8, 250, 'Red: renal artery', 'lbl s')}${t(8, 263, '(blood in, with urea)', 'lbl s')}
    ${t(8, 284, 'Blue: renal vein', 'lbl s')}${t(8, 297, '(cleaned blood out)', 'lbl s')}
  `, 'Human urinary system: kidney → ureter → bladder → urethra');

  /* atom with shells: electrons array per shell, optional crossed set */
  function atom(cx, cy, sym, shells, mark = 'dot', gained = 0, r0 = 18, gap = 14) {
    let s = `<circle cx="${cx}" cy="${cy}" r="12" class="nuc"/>${t(cx, cy + 5, sym, 'lbl b', 'middle')}`;
    shells.forEach((n, i) => {
      const r = r0 + i * gap;
      s += `<circle cx="${cx}" cy="${cy}" r="${r}" class="shell"/>`;
      for (let k = 0; k < n; k++) {
        const a = (2 * Math.PI * k) / n - Math.PI / 2;
        const x = cx + r * Math.cos(a), y = cy + r * Math.sin(a);
        const last = i === shells.length - 1 && k >= n - gained;
        const m = last ? (mark === 'dot' ? 'cross' : 'dot') : mark;
        s += m === 'dot' ? `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.4" class="e"/>`
          : `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" class="x" text-anchor="middle">×</text>`;
      }
    });
    return s;
  }

  D.ionic = () => W('0 0 360 300', `
    ${atom(75, 80, 'Na', [2, 8, 1], 'dot')}
    ${atom(270, 80, 'Cl', [2, 8, 7], 'cross')}
    ${arrow(120, 40, 220, 40)}
    ${t(170, 30, '1 electron moves', 'lbl s', 'middle')}
    ${t(75, 150, 'Na 2,8,1', 'lbl', 'middle')}${t(270, 150, 'Cl 2,8,7', 'lbl', 'middle')}
    ${atom(75, 220, 'Na', [2, 8], 'dot')}
    ${atom(270, 220, 'Cl', [2, 8, 8], 'cross', 1)}
    ${t(120, 190, '+', 'big', 'middle')}${t(320, 190, '−', 'big', 'middle')}
    ${t(180, 174, '• = sodium electron   × = chlorine electron', 'lbl s', 'middle')}${t(75, 292, 'Na⁺ (2,8)', 'lbl b', 'middle')}${t(270, 292, 'Cl⁻ (2,8,8)', 'lbl b', 'middle')}
  `, 'Sodium gives one electron to chlorine → Na⁺ and Cl⁻');

  D.covalent = () => {
    // water: O outer shell overlapping two H shells; shared pairs sit in the overlaps
    const O = [180, 120], R = 44, rH = 30, d = 60;
    let s = `<circle cx="${O[0]}" cy="${O[1]}" r="${R}" class="shell"/>` + t(O[0], O[1] + 7, 'O', 'big', 'middle');
    [145, 35].forEach(deg => {
      const a = deg * Math.PI / 180, ux = Math.cos(a), uy = Math.sin(a);
      const H = [O[0] + d * ux, O[1] + d * uy];
      s += `<circle cx="${H[0].toFixed(1)}" cy="${H[1].toFixed(1)}" r="${rH}" class="shell"/>`;
      s += t((H[0] + 12 * ux).toFixed(1), (H[1] + 12 * uy + 7).toFixed(1), 'H', 'big', 'middle');
      const m = (R + d - rH) / 2, cx = O[0] + m * ux, cy = O[1] + m * uy, px = -uy, py = ux;
      s += `<circle cx="${(cx + 5 * px).toFixed(1)}" cy="${(cy + 5 * py).toFixed(1)}" r="3.4" class="e"/>`;
      s += `<text x="${(cx - 5 * px).toFixed(1)}" y="${(cy - 5 * py + 4).toFixed(1)}" class="x" text-anchor="middle">×</text>`;
    });
    [-60, -80, -100, -120].forEach(deg => {
      const a = deg * Math.PI / 180;
      s += `<circle cx="${(O[0] + R * Math.cos(a)).toFixed(1)}" cy="${(O[1] + R * Math.sin(a)).toFixed(1)}" r="3.4" class="e"/>`;
    });
    s += t(20, 250, '• = oxygen electron   × = hydrogen electron', 'lbl s');
    s += t(20, 268, 'Each overlap holds one shared pair = one covalent bond', 'lbl s');
    s += t(20, 30, 'Water, H₂O', 'lbl b');
    s += t(20, 48, 'O has 8 outer electrons, each H has 2', 'lbl s');
    return W('0 0 360 285', s, 'Dot-and-cross diagram of water (outer shells only)');
  };

  D.carbon = () => {
    // graphite layers: rows of hexagons
    const hex = (cx, cy, r) => {
      let p = '';
      for (let i = 0; i < 6; i++) { const a = Math.PI / 3 * i + Math.PI / 6; p += (i ? 'L' : 'M') + (cx + r * Math.cos(a)).toFixed(1) + ',' + (cy + r * Math.sin(a)).toFixed(1); }
      return `<path d="${p}Z" class="bond"/>`;
    };
    let g = '';
    [60, 130].forEach((y, li) => { for (let i = 0; i < 4; i++) g += hex(30 + i * 24 + li * 12, y, 14); });
    g += `<line x1="20" y1="95" x2="150" y2="95" class="weak"/>` + t(18, 112, 'weak forces between layers', 'lbl s');
    g += t(85, 25, 'Graphite', 'lbl b', 'middle') + t(10, 170, '3 bonds per C · layers slide', 'lbl s') + t(10, 186, 'free electrons → conducts', 'lbl s');
    // diamond: each atom 4 bonds (2D sketch)
    let d = '';
    const pts = [[260, 70], [230, 100], [290, 100], [260, 130], [200, 70], [320, 70], [200, 130], [320, 130]];
    const links = [[0, 1], [0, 2], [0, 4], [0, 5], [3, 1], [3, 2], [3, 6], [3, 7], [1, 4], [1, 6], [2, 5], [2, 7]];
    links.forEach(([a, b]) => d += `<line x1="${pts[a][0]}" y1="${pts[a][1]}" x2="${pts[b][0]}" y2="${pts[b][1]}" class="bond"/>`);
    pts.forEach(([x, y]) => d += `<circle cx="${x}" cy="${y}" r="5" class="catom"/>`);
    d += t(260, 25, 'Diamond', 'lbl b', 'middle') + t(196, 172, 'each inner C makes 4 bonds', 'lbl s') + t(196, 186, 'rigid 3D network, very hard', 'lbl s');
    return W('0 0 360 200', g + d, 'Graphite (layers) and diamond (rigid 3D network)');
  };

  D.structures = () => W('0 0 360 260', `
    <rect x="10" y="10" width="340" height="44" rx="10" class="box"/>${t(180, 38, 'Low melting point? → SIMPLE MOLECULAR', 'lbl b', 'middle')}
    ${arrow(180, 56, 180, 74)}
    <rect x="10" y="76" width="340" height="44" rx="10" class="box"/>${t(180, 104, 'Conducts as a solid? → METAL (or graphite)', 'lbl b', 'middle')}
    ${arrow(180, 122, 180, 140)}
    <rect x="10" y="142" width="340" height="44" rx="10" class="box"/>${t(180, 170, 'Conducts only molten/dissolved? → IONIC', 'lbl b', 'middle')}
    ${arrow(180, 188, 180, 206)}
    <rect x="10" y="208" width="340" height="44" rx="10" class="box"/>${t(180, 236, 'Very high m.p., never conducts → GIANT COVALENT', 'lbl b', 'middle')}
  `, 'Identify the structure from its properties');

  D.amplitude = () => W('0 0 360 230', `
    ${t(10, 20, 'Quiet: small amplitude', 'lbl b')}
    ${axis(10, 65, 340)}<path d="${wave(10, 65, 340, 14, 4)}" class="wave"/>
    ${t(10, 120, 'Loud: big amplitude (same pitch)', 'lbl b')}
    ${axis(10, 175, 340)}<path d="${wave(10, 175, 340, 40, 4)}" class="wave w2"/>
    <line x1="52.5" y1="175" x2="52.5" y2="135" class="dim"/>${t(58, 150, 'amplitude', 'lbl s')}
  `, 'Same number of waves = same pitch; taller waves = louder');

  D.frequency = () => W('0 0 360 230', `
    ${t(10, 20, 'Low pitch: low frequency (few waves)', 'lbl b')}
    ${axis(10, 70, 340)}<path d="${wave(10, 70, 340, 28, 2.5)}" class="wave"/>
    ${t(10, 125, 'High pitch: high frequency (many waves)', 'lbl b')}
    ${axis(10, 178, 340)}<path d="${wave(10, 178, 340, 28, 8)}" class="wave w2"/>
  `, 'Same amplitude = same loudness; more waves = higher pitch');

  D.ear = () => {
    const steps = ['Pinna + ear canal', 'Eardrum vibrates', 'Ossicles amplify', 'Cochlea: hair cells → signals', 'Auditory nerve', 'Brain'];
    let s = '';
    steps.forEach((x, i) => {
      const y = 8 + i * 48;
      s += `<rect x="60" y="${y}" width="240" height="36" rx="10" class="box"/>` + t(180, y + 23, x, 'lbl b', 'middle');
      if (i < steps.length - 1) s += arrow(180, y + 37, 180, y + 47);
    });
    return W('0 0 360 300', s, 'How you hear: the order to learn');
  };

  D.interference = () => W('0 0 360 300', `
    ${t(10, 18, 'IN STEP → adds up → LOUDER', 'lbl b')}
    ${axis(10, 50, 160)}<path d="${wave(10, 50, 160, 14, 2)}" class="wave"/>
    ${axis(10, 90, 160)}<path d="${wave(10, 90, 160, 14, 2)}" class="wave"/>
    ${t(178, 75, '=', 'big')}
    ${axis(200, 70, 150)}<path d="${wave(200, 70, 150, 28, 2)}" class="wave w2"/>
    ${t(10, 160, 'OUT OF STEP → cancels → SILENCE', 'lbl b')}
    ${axis(10, 195, 160)}<path d="${wave(10, 195, 160, 14, 2)}" class="wave"/>
    ${axis(10, 240, 160)}<path d="${wave(10, 240, 160, 14, 2, Math.PI)}" class="wave w3"/>
    ${t(178, 222, '=', 'big')}
    ${axis(200, 218, 150)}<line x1="200" y1="218" x2="350" y2="218" class="wave w2"/>
    ${t(10, 290, 'Noise-cancelling headphones make the opposite wave', 'lbl s')}
  `, 'Constructive (top) and destructive (bottom) interference');


  /* ---------- covalent dot-and-cross drawer (outer shells only) ---------- */
  function cov(opt) {
    const [cx, cy] = opt.c, R = opt.R || 40;
    let s = `<circle cx="${cx}" cy="${cy}" r="${R}" class="shell"/>` + t(cx, cy + 7, opt.sym, 'big', 'middle');
    const mk = (x, y, kind) => kind === 'dot' ? `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.4" class="e"/>` : `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" class="x" text-anchor="middle">×</text>`;
    opt.partners.forEach(p => {
      const a = p.deg * Math.PI / 180, ux = Math.cos(a), uy = Math.sin(a), r = p.r, d = R + r - 24;
      const P = [cx + d * ux, cy + d * uy];
      s += `<circle cx="${P[0].toFixed(1)}" cy="${P[1].toFixed(1)}" r="${r}" class="shell"/>`;
      s += t((P[0] + 8 * ux).toFixed(1), (P[1] + 8 * uy + 7).toFixed(1), p.sym, 'big', 'middle');
      const m = (R + d - r) / 2, mx = cx + m * ux, my = cy + m * uy, px = -uy, py = ux, n = 2 * p.pairs;
      for (let k = 0; k < n; k++) { const o = (k - (n - 1) / 2) * 9; s += mk(mx + o * px, my + o * py, k % 2 ? 'cross' : 'dot'); }
      (p.lone || []).forEach(off => { const b = (p.deg + off) * Math.PI / 180; s += mk(P[0] + r * Math.cos(b), P[1] + r * Math.sin(b), 'cross'); });
    });
    (opt.lone || []).forEach(deg => { const b = deg * Math.PI / 180; s += mk(cx + R * Math.cos(b), cy + R * Math.sin(b), 'dot'); });
    return s;
  }
  const key = (y, a, b) => t(180, y, `• = ${a} electron   × = ${b} electron`, 'lbl s', 'middle');
  const charge = (x, y, c) => t(x, y, c, 'big', 'middle');

  D.co2 = () => W('0 0 360 210', cov({ c: [180, 100], R: 38, sym: 'C', partners: [
      { sym: 'O', r: 38, deg: 180, pairs: 2, lone: [-100, -80, 80, 100] },
      { sym: 'O', r: 38, deg: 0, pairs: 2, lone: [-100, -80, 80, 100] }] })
    + key(195, 'carbon', 'oxygen'), 'Carbon dioxide, CO₂: two double bonds (2 shared pairs each side)');

  D.ch4 = () => W('0 0 360 260', cov({ c: [180, 125], R: 38, sym: 'C', partners: [0, 90, 180, 270].map(deg => ({ sym: 'H', r: 26, deg, pairs: 1 })) })
    + key(252, 'carbon', 'hydrogen'), 'Methane, CH₄: four single bonds');

  D.lif = () => W('0 0 360 170', `
    ${atom(95, 75, 'Li', [2], 'dot')}${charge(130, 40, '+')}
    ${atom(250, 75, 'F', [2, 8], 'cross', 1)}${charge(300, 32, '−')}
    ${t(95, 140, 'Li⁺ (2)', 'lbl b', 'middle')}${t(250, 140, 'F⁻ (2,8)', 'lbl b', 'middle')}
    ${key(162, 'lithium', 'fluorine')}
  `, 'Lithium fluoride, LiF: Li gives 1 electron to F');

  D.nacl = () => W('0 0 360 190', `
    ${atom(85, 85, 'Na', [2, 8], 'dot')}${charge(130, 40, '+')}
    ${atom(260, 85, 'Cl', [2, 8, 8], 'cross', 1)}${charge(320, 28, '−')}
    ${t(85, 160, 'Na⁺ (2,8)', 'lbl b', 'middle')}${t(260, 160, 'Cl⁻ (2,8,8)', 'lbl b', 'middle')}
    ${key(182, 'sodium', 'chlorine')}
  `, 'Sodium chloride, NaCl: Na gives 1 electron to Cl');

  D.mgcl2 = () => W('0 0 360 190', `
    ${atom(56, 85, 'Cl', [2, 8, 8], 'cross', 1)}${charge(100, 30, '−')}
    ${atom(180, 85, 'Mg', [2, 8], 'dot')}${charge(220, 45, '2+')}
    ${atom(304, 85, 'Cl', [2, 8, 8], 'cross', 1)}${charge(350, 30, '−')}
    ${t(56, 160, 'Cl⁻ (2,8,8)', 'lbl b', 'middle')}${t(180, 160, 'Mg²⁺ (2,8)', 'lbl b', 'middle')}${t(304, 160, 'Cl⁻ (2,8,8)', 'lbl b', 'middle')}
    ${key(182, 'magnesium', 'chlorine')}
  `, 'Magnesium chloride, MgCl₂: Mg gives 1 electron to EACH Cl');

  D.metallic = () => {
    let s = '';
    for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) { const x = 45 + c * 54, y = 40 + r * 50; s += `<circle cx="${x}" cy="${y}" r="17" class="nuc"/>` + t(x, y + 5, '+', 'lbl b', 'middle'); }
    const pts = [[72, 22], [126, 64], [180, 20], [234, 66], [288, 24], [70, 114], [150, 92], [210, 116], [266, 94], [320, 118], [20, 70], [340, 64], [100, 160], [200, 162], [300, 160]];
    pts.forEach(([x, y]) => s += `<circle cx="${x}" cy="${y}" r="4" class="e"/>`);
    s += t(180, 196, 'positive metal ions in a “sea” of free (delocalised) electrons', 'lbl s', 'middle');
    return W('0 0 360 205', s, 'Metallic bonding');
  };

  /* ---------- figures for revision-pack questions ---------- */
  function box(x, y, w, h, inner) { return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" class="box"/>${inner}`; }
  function grid(x0, y0, w, h, nx, ny) { let g = ''; for (let i = 0; i <= nx; i++) g += `<line x1="${x0 + i * w / nx}" y1="${y0}" x2="${x0 + i * w / nx}" y2="${y0 + h}" class="gridl"/>`; for (let j = 0; j <= ny; j++) g += `<line x1="${x0}" y1="${y0 + j * h / ny}" x2="${x0 + w}" y2="${y0 + j * h / ny}" class="gridl"/>`; return g; }
  const F = {};
  F.traceAB = () => W('0 0 360 150', `
    ${grid(10, 20, 160, 110, 6, 4)}<path d="${wave(10, 75, 160, 45, 6)}" class="wave w2"/>${t(90, 14, 'trace A', 'lbl b', 'middle')}
    ${grid(190, 20, 160, 110, 6, 4)}<path d="${wave(190, 75, 160, 45, 2)}" class="wave w2"/>${t(270, 14, 'trace B', 'lbl b', 'middle')}
  `, 'Two oscilloscope traces, same settings');
  F.displays = () => {
    const rows = [[4, 14, 4, 26, 'Display 1'], [4, 22, 4, 10, 'Display 2'], [4, 18, 8, 18, 'Display 3'], [4, 18, 2, 18, 'Display 4']];
    let s = '';
    rows.forEach(([c1, a1, c2, a2, n], i) => { const y = 34 + i * 62; s += t(6, y - 22, n, 'lbl b') + `<path d="${wave(10, y, 140, a1, c1)}" class="wave w2"/>` + arrow(160, y, 196, y) + `<path d="${wave(205, y, 140, a2, c2)}" class="wave"/>`; });
    return W('0 0 360 250', s, 'Each display shows a sound before → after a change');
  };
  F.waveLabels = () => W('0 0 360 170', `
    ${axis(20, 95, 330)}<path d="${wave(20, 95, 320, 50, 2)}" class="wave w2"/>
    <line x1="60" y1="20" x2="220" y2="20" class="dim2" marker-end="url(#ah)" marker-start="url(#ah)"/>${t(140, 14, 'A', 'lbl b', 'middle')}
    <line x1="60" y1="95" x2="60" y2="50" class="dim2" marker-end="url(#ah)"/>${t(48, 78, 'B', 'lbl b', 'middle')}
    <line x1="100" y1="110" x2="180" y2="110" class="dim2" marker-end="url(#ah)" marker-start="url(#ah)"/>${t(140, 126, 'C', 'lbl b', 'middle')}
    <line x1="220" y1="45" x2="300" y2="145" class="dim2"/><line x1="232" y1="45" x2="232" y2="145" class="dim2" marker-end="url(#ah)" marker-start="url(#ah)"/>${t(244, 100, 'D', 'lbl b', 'middle')}
  `, 'A, B, C and D mark distances on a sound wave');
  F.interfere = (k, ans) => {
    k = k || 'B';
    const second = { B: [1, 0], C: [1, Math.PI], D: [1.4, Math.PI] }[k];
    const res = k === 'B' ? `<path d="${wave(200, 70, 140, 30, 2)}" class="wave"/>` : k === 'C' ? (ans ? `<line x1="200" y1="70" x2="340" y2="70" class="wave"/>` : '') : `<path d="${wave(200, 70, 140, 6, 2, Math.PI)}" class="wave"/>`;
    return W('0 0 360 140', `
      ${t(10, 30, 'waveform A', 'lbl b')}<path d="${wave(10, 50, 150, 15, 2)}" class="wave w2"/>
      ${t(10, 92, 'waveform ' + k, 'lbl b')}<path d="${wave(10, 112, 150, 15 * second[0], 2, second[1])}" class="wave w2"/>
      ${t(178, 76, '=', 'big')}${axis(200, 70, 140)}${res ? res : `<text x="270" y="60" class="lbl s" text-anchor="middle">?</text>`}
    `, `Waveform A + waveform ${k}`);
  };
  F.forkHammer = () => {
    let jag = ''; for (let i = 0; i <= 120; i++) { const x = 20 + i * 2.7; const y = 130 - 28 * Math.sin(i * 0.9) * (0.55 + 0.45 * Math.sin(i * 0.37 + 1)); jag += (i ? 'L' : 'M') + x.toFixed(1) + ',' + y.toFixed(1); }
    return W('0 0 360 175', `
      ${t(10, 18, 'Tuning fork', 'lbl b')}${axis(20, 55, 330)}<path d="${wave(20, 55, 325, 28, 4)}" class="wave w2"/>
      ${t(10, 98, 'Hammer', 'lbl b')}${axis(20, 130, 330)}<path d="${jag}" class="wave"/>
    `, 'Sound from a tuning fork and from a hammer, same loudness');
  };
  F.graphAB = () => {
    const x0 = 50, y0 = 20, w = 300, h = 160, sx = w / 9, sy = h / 8, cy = y0 + h / 2;
    const path = (amp, period) => { let d = ''; for (let i = 0; i <= 180; i++) { const tt = 9 * i / 180; d += (i ? 'L' : 'M') + (x0 + tt * sx).toFixed(1) + ',' + (cy - amp * sy * Math.sin(2 * Math.PI * tt / period)).toFixed(1); } return d; };
    let ticks = ''; [4, 2, 0, -2, -4].forEach(v => ticks += t(x0 - 8, cy - v * sy + 4, v, 'lbl s', 'end'));
    return W('0 0 360 210', `${grid(x0, y0, w, h, 9, 8)}<line x1="${x0}" y1="${cy}" x2="${x0 + w}" y2="${cy}" class="axis2"/>${ticks}
      <path d="${path(4, 8)}" class="wave w2"/><path d="${path(1, 4)}" class="wave"/>
      ${t(x0 + 2 * sx, y0 - 5, 'waveform B', 'lbl b', 'middle')}${t(x0 + 5 * sx, cy - 1.3 * sy, 'A', 'lbl b', 'middle')}
      ${t(10, 14, 'displacement (cm)', 'lbl s')}${t(x0 + w, y0 + h + 16, 'time →', 'lbl s', 'end')}`, 'Waveform A (orange) and waveform B (dark)');
  };
  F.hearing = () => {
    const x0 = 70, y0 = 15, h = 180, dec = h / 6, Y = f => y0 + h - Math.log10(f) * dec;
    let g = ''; [1, 10, 100, 1000, 10000, 100000, 1000000].forEach(f => { g += `<line x1="${x0}" y1="${Y(f)}" x2="350" y2="${Y(f)}" class="gridl"/>` + t(x0 - 6, Y(f) + 4, f.toLocaleString('en-US'), 'lbl s', 'end'); });
    const bars = [['goldfish', 20, 3000], ['raccoon', 100, 40000], ['mouse', 1000, 90000], ['bat', 2000, 110000]];
    bars.forEach(([n, lo, hi], i) => { const x = x0 + 25 + i * 68; g += `<rect x="${x}" y="${Y(hi)}" width="34" height="${Y(lo) - Y(hi)}" class="barfill"/>` + t(x + 17, y0 + h + 16, n, 'lbl s', 'middle'); });
    g += `<line x1="${x0}" y1="${Y(20000)}" x2="350" y2="${Y(20000)}" class="dim"/>` + t(350, Y(20000) - 4, '20 000 Hz', 'lbl s', 'end');
    return W('0 0 360 215', g + t(4, 12, 'Hz', 'lbl s'), 'Frequencies different animals can hear (each line is 10× the one below)');
  };
  F.urinaryLetters = () => D.urinary().replace(/>Kidney</, '>A<').replace(/>Ureter</, '>B<').replace(/>Bladder</, '>C<').replace(/>Urethra</, '>D<').replace(/Human urinary system: kidney → ureter → bladder → urethra/g, 'Human excretory system');
  F.lif = D.lif; F.nacl = D.nacl; F.mgcl2 = D.mgcl2; F.water = D.covalent; F.co2 = D.co2; F.ch4 = D.ch4;
  window.FIGS = F;

  window.DIAGRAMS = D;
})();
