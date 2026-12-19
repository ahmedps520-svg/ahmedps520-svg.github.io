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
    ${t(250, 55, 'Water vapour leaves')}${t(250, 70, 'through stomata')}
    ${t(6, 90, 'Transpiration')}
    ${arrow(240, 285, 214, 285)}
    ${t(244, 280, 'Root hair cells take in')}${t(244, 294, 'water (osmosis) + minerals')}
  `, 'Water travels from soil → root hairs → xylem → leaves → out of stomata');

  D.xylemPhloem = () => W('0 0 360 280', `
    <rect x="40" y="30" width="60" height="210" class="tube xy"/>
    ${[60, 90, 120, 150, 180, 210].map(y => `<line x1="40" y1="${y}" x2="100" y2="${y}" class="lignin"/>`).join('')}
    ${arrow(70, 225, 70, 45)}
    ${t(70, 262, 'XYLEM', 'lbl b', 'middle')}
    ${t(112, 60, '• dead cells')}${t(112, 78, '• hollow, no end walls')}${t(112, 96, '• lignin walls')}${t(112, 114, '• water + minerals, UP only')}
    <rect x="230" y="30" width="56" height="210" class="tube ph"/>
    ${[95, 165].map(y => `<line x1="230" y1="${y}" x2="286" y2="${y}" class="sieve"/>`).join('')}
    <rect x="288" y="40" width="18" height="190" rx="6" class="comp"/>
    ${arrow(250, 130, 250, 45)}${arrow(266, 140, 266, 225)}
    ${t(258, 262, 'PHLOEM', 'lbl b', 'middle')}
    ${t(150, 160, '• living cells', 'lbl')}${t(150, 178, '• sieve plates', 'lbl')}${t(150, 196, '• sugars, UP + DOWN', 'lbl')}
    ${t(310, 140, 'companion', 'lbl s')}${t(310, 152, 'cell', 'lbl s')}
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
    ${t(206, 20, 'Renal artery (red) brings blood in', 'lbl s')}
    ${t(206, 34, 'Renal vein (blue) takes it out', 'lbl s')}
  `, 'Human urinary system: kidney → ureter → bladder → urethra');

  /* atom with shells: electrons array per shell, optional crossed set */
  function atom(cx, cy, sym, shells, mark = 'dot', r0 = 18, gap = 14) {
    let s = `<circle cx="${cx}" cy="${cy}" r="12" class="nuc"/>${t(cx, cy + 5, sym, 'lbl b', 'middle')}`;
    shells.forEach((n, i) => {
      const r = r0 + i * gap;
      s += `<circle cx="${cx}" cy="${cy}" r="${r}" class="shell"/>`;
      for (let k = 0; k < n; k++) {
        const a = (2 * Math.PI * k) / n - Math.PI / 2;
        const x = cx + r * Math.cos(a), y = cy + r * Math.sin(a);
        s += mark === 'dot' ? `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.4" class="e"/>`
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
    ${atom(270, 220, 'Cl', [2, 8, 8], 'cross')}
    ${t(120, 190, '+', 'big', 'middle')}${t(320, 190, '−', 'big', 'middle')}
    ${t(75, 292, 'Na⁺ (2,8)', 'lbl b', 'middle')}${t(270, 292, 'Cl⁻ (2,8,8)', 'lbl b', 'middle')}
  `, 'Sodium gives one electron to chlorine → Na⁺ and Cl⁻');

  D.covalent = () => {
    // water: O outer shell overlapping two H shells
    const O = [180, 120], R = 44, rH = 30;
    const H1 = [110, 170], H2 = [250, 170];
    let s = `<circle cx="${O[0]}" cy="${O[1]}" r="${R}" class="shell"/><circle cx="${H1[0]}" cy="${H1[1]}" r="${rH}" class="shell"/><circle cx="${H2[0]}" cy="${H2[1]}" r="${rH}" class="shell"/>`;
    s += t(O[0], O[1] + 6, 'O', 'big', 'middle') + t(H1[0] - 6, H1[1] + 6, 'H', 'big', 'middle') + t(H2[0] + 6, H2[1] + 6, 'H', 'big', 'middle');
    // lone pairs (dots) on oxygen
    [[160, 84], [172, 80], [200, 84], [188, 80]].forEach(([x, y]) => s += `<circle cx="${x}" cy="${y}" r="3.4" class="e"/>`);
    // bonding pairs: O dot + H cross in overlaps
    s += `<circle cx="146" cy="142" r="3.4" class="e"/><text x="138" y="157" class="x" text-anchor="middle">×</text>`;
    s += `<circle cx="214" cy="142" r="3.4" class="e"/><text x="222" y="157" class="x" text-anchor="middle">×</text>`;
    s += t(20, 250, '• = oxygen electron   × = hydrogen electron', 'lbl s');
    s += t(20, 270, 'Each overlap holds one shared pair = one covalent bond', 'lbl s');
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
    const pts = [[260, 70], [230, 100], [290, 100], [260, 130], [200, 70], [320, 70], [200, 130], [320, 130], [260, 40], [260, 160]];
    const links = [[0, 1], [0, 2], [0, 4], [0, 5], [0, 8], [3, 1], [3, 2], [3, 6], [3, 7], [3, 9], [1, 4], [1, 6], [2, 5], [2, 7]];
    links.forEach(([a, b]) => d += `<line x1="${pts[a][0]}" y1="${pts[a][1]}" x2="${pts[b][0]}" y2="${pts[b][1]}" class="bond"/>`);
    pts.forEach(([x, y]) => d += `<circle cx="${x}" cy="${y}" r="5" class="catom"/>`);
    d += t(260, 25, 'Diamond', 'lbl b', 'middle') + t(196, 186, '4 bonds per C · rigid, very hard', 'lbl s');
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
