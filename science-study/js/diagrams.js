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

  window.DIAGRAMS = D;
})();
