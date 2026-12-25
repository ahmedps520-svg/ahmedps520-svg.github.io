/* Accurate geometry figures. Every coordinate is in millimetres, worked out from the construction itself,
   so the same drawings are used on the site and at true size in the printed mock. */
(function (root) {
  const R = Math.PI / 180, f = n => (Math.round(n * 1000) / 1000).toString();
  const P = (c, r, a) => [c[0] + r * Math.cos(a * R), c[1] - r * Math.sin(a * R)];
  const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  const dir = (a, b) => { let d = Math.atan2(-(b[1] - a[1]), b[0] - a[0]) / R; return d < 0 ? d + 360 : d; };
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const line = (a, b, cls = 'ln') => `<line x1="${f(a[0])}" y1="${f(a[1])}" x2="${f(b[0])}" y2="${f(b[1])}" class="${cls}"/>`;
  const ext = (a, b, ea, eb, cls = 'ln') => { const d = dir(a, b); return line(P(a, -ea, d), P(b, eb, d), cls); };
  const arc = (c, r, a1, a2, cls = 'ca') => { const s = P(c, r, a1), e = P(c, r, a2); return `<path d="M${f(s[0])},${f(s[1])}A${f(r)},${f(r)} 0 ${a2 - a1 > 180 ? 1 : 0} 0 ${f(e[0])},${f(e[1])}" class="${cls}"/>`; };
  const arcAt = (c, p, spread = 12, cls = 'ca') => { const d = dir(c, p); return arc(c, dist(c, p), d - spread, d + spread, cls); };
  const circ = (c, r, cls = 'ca') => `<circle cx="${f(c[0])}" cy="${f(c[1])}" r="${f(r)}" class="${cls}"/>`;
  const dot = (p, r = .8) => `<circle cx="${f(p[0])}" cy="${f(p[1])}" r="${r}" class="dt"/>`;
  const txt = (p, s, cls = 'tl', anchor = 'middle') => `<text x="${f(p[0])}" y="${f(p[1] + 1.4)}" class="${cls}" text-anchor="${anchor}">${s}</text>`;
  const poly = (pts, cls = 'pg') => `<polygon points="${pts.map(p => f(p[0]) + ',' + f(p[1])).join(' ')}" class="${cls}"/>`;
  /* angle mark at v between directions of a and b (anticlockwise a -> b) with a label */
  function ang(v, a, b, label, r = 7, cls = 'an', lr) {
    let d1 = dir(v, a), d2 = dir(v, b); while (d2 < d1) d2 += 360;
    const m = P(v, lr || r + 5, (d1 + d2) / 2);
    if (Math.abs(d2 - d1 - 90) < 1e-6 && cls === 'sq') { const s = 4; return `<path d="M${P(v, s, d1).map(f)}L${P(v, s * Math.SQRT2, (d1 + d2) / 2).map(f)}L${P(v, s, d2).map(f)}" class="an"/>` + (label ? txt(m, label) : ''); }
    return arc(v, r, d1, d2, cls === 'sq' ? 'an' : cls) + (label ? txt(m, label) : '');
  }
  /* intersection of two circles; k picks the side */
  function meet(a, ra, b, rb, k = 1) {
    const d = dist(a, b), x = (d * d + ra * ra - rb * rb) / (2 * d), h = Math.sqrt(ra * ra - x * x), t = dir(a, b);
    return P(P(a, x, t), h, t + 90 * k);
  }
  const svg = (w, h, inner, label = '') => `<svg viewBox="0 0 ${w} ${h}" data-w="${w}" data-h="${h}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;

  /* ---------- constructions: each is {name, w, h, steps:[{t, g}]} ---------- */
  const CON = {};
  const it = s => `<tspan class="it">${s}</tspan>`;
  CON.pb = (L = 60, r = 38) => {
    const A = [50 - L / 2, 38], B = [50 + L / 2, 38], U = meet(A, r, B, r, 1), D = meet(A, r, B, r, -1), M = mid(A, B);
    return { name: 'Perpendicular bisector of a line', w: 100, h: 76, U, D, A, B, M, steps: [
      { t: 'Start with the line <i>AB</i>.', g: line(A, B) + dot(A) + dot(B) + txt([A[0] - 4, A[1]], 'A') + txt([B[0] + 4, B[1]], 'B') },
      { t: 'Open the compasses to <b>more than half</b> of <i>AB</i>. Put the point on <i>A</i> and draw an arc above and below the line.', g: arcAt(A, U) + arcAt(A, D) },
      { t: 'Keep the <b>same width</b>. Put the point on <i>B</i> and draw arcs that cross the first two.', g: arcAt(B, U) + arcAt(B, D) },
      { t: 'Use a ruler to join the two crossing points. This line cuts <i>AB</i> in half at 90°.', g: ext(U, D, 5, 5, 're') + ang(M, U, B, '', 4, 'none') + `<path d="M${f(M[0] + 3.5)},${f(M[1])}V${f(M[1] - 3.5)}H${f(M[0])}" class="an"/>` }
    ] };
  };
  CON.ab = (deg = 70, tilt = 0, r1 = 30, r2 = 30, arm = 68) => {
    const O = [14, 66], a = tilt, X = P(O, 72, a), Y = P(O, arm, a + deg), S = P(O, r1, a), T = P(O, r1, a + deg), Q = meet(S, r2, T, r2, 1);
    const Q2 = dist(O, Q) > dist(O, meet(S, r2, T, r2, -1)) ? Q : meet(S, r2, T, r2, -1);
    return { name: 'Angle bisector', w: 100, h: 76, O, X, Y, S, T, Q: Q2, steps: [
      { t: 'Start with the angle.', g: line(O, X) + line(O, Y) },
      { t: 'Put the compass point on the <b>corner</b>. Draw an arc that crosses both arms.', g: arc(O, r1, a - 5, a + deg + 5) },
      { t: 'Put the point where the arc crosses <b>one arm</b>. Draw an arc in the middle of the angle.', g: dot(S) + arcAt(S, Q2) },
      { t: 'Keep the <b>same width</b>. Do the same from where the arc crosses the <b>other arm</b>, so the arcs cross.', g: dot(T) + arcAt(T, Q2) },
      { t: 'Join the corner to the crossing point. The angle is now in two equal halves.', g: ext(O, Q2, 0, 12, 're') }
    ] };
  };
  CON.sss = (c = 80, b = 60, a = 70) => {
    const A = [10, 68], B = [10 + c, 68], C = meet(A, b, B, a, 1), cm = n => n / 10 + '&nbsp;cm';
    return { name: 'Triangle from three sides', w: 100, h: 78, A, B, C, steps: [
      { t: `Use a ruler to draw the longest side, <i>AB</i> = ${cm(c)}.`, g: line(A, B) + dot(A) + dot(B) + txt([A[0] - 4, A[1]], 'A') + txt([B[0] + 4, B[1]], 'B') + txt([(A[0] + B[0]) / 2, A[1] + 5], cm(c), 'ts') },
      { t: `Set the compasses to ${cm(b)} against the ruler. Put the point on <i>A</i> and draw an arc.`, g: arcAt(A, C, 14) },
      { t: `Set the compasses to ${cm(a)}. Put the point on <i>B</i> and draw an arc that crosses the first one.`, g: arcAt(B, C, 14) },
      { t: 'The crossing point is <i>C</i>. Join it to <i>A</i> and <i>B</i> with a ruler.', g: line(A, C, 're') + line(B, C, 're') + txt([C[0], C[1] - 5], 'C') + txt([mid(A, C)[0] - 7, mid(A, C)[1]], cm(b), 'ts') + txt([mid(B, C)[0] + 8, mid(B, C)[1]], cm(a), 'ts') }
    ] };
  };
  const base60 = () => {
    const A = [16, 66], B = [92, 66], r = 40, S = P(A, r, 0), T = P(A, r, 60);
    return { A, B, r, S, T, steps: [
      { t: 'Draw a line and mark the point <i>A</i> where you want the angle.', g: line(A, B) + dot(A) + txt([A[0] - 4, A[1]], 'A') },
      { t: 'Put the compass point on <i>A</i>. Draw a <b>long arc</b> that crosses the line.', g: arc(A, r, -5, 78) },
      { t: 'Keep the <b>same width</b>. Put the point where the arc crosses the line, and draw an arc that crosses the long one.', g: dot(S) + arcAt(S, T, 14) },
    ] };
  };
  CON.a60 = () => { const b = base60(); return Object.assign(b, { name: 'An angle of 60°', w: 100, h: 74, steps: b.steps.concat([
    { t: 'Join <i>A</i> to the crossing point. The angle is <b>60°</b>, because all three sides of the triangle are the same length.', g: ext(b.A, b.T, 0, 14, 're') + ang(b.A, b.S, b.T, '60°', 8, 'an', 14) }]) }); };
  CON.a30 = () => { const b = base60(), Q = P(b.A, 2 * b.r * Math.cos(30 * R), 30); return Object.assign(b, { name: 'An angle of 30°', w: 100, h: 74, Q, steps: b.steps.concat([
    { t: 'You now have two points on the long arc, 60° apart. Next, <b>bisect</b> the 60°.', g: dot(b.T) },
    { t: 'From each of those two points, draw an arc with the same width, so they cross.', g: arcAt(b.S, Q) + arcAt(b.T, Q) },
    { t: 'Join <i>A</i> to the new crossing point. Half of 60° is <b>30°</b>.', g: ext(b.A, Q, 0, 8, 're') + ang(b.A, b.S, Q, '30°', 12, 'an', 19) }]) }); };
  const base90 = () => {
    const X = [6, 66], Y = [94, 66], A = [42, 66], r = 26, r2 = 40, S = P(A, r, 0), T = P(A, r, 180), U = meet(T, r2, S, r2, 1);
    return { X, Y, A, S, T, U, r, r2, steps: [
      { t: 'Draw a line and mark the point <i>P</i> on it.', g: line(X, Y) + dot(A) + txt([A[0], A[1] + 5], 'P') },
      { t: 'Put the compass point on <i>P</i>. Mark the line at the same distance on <b>both sides</b>.', g: arcAt(A, S, 9) + arcAt(A, T, 9) },
      { t: 'Open the compasses <b>wider</b>. From each mark, draw an arc above the line, using the same width, so they cross.', g: dot(S) + dot(T) + arcAt(S, U) + arcAt(T, U) },
    ] };
  };
  CON.a90 = () => { const b = base90(); return Object.assign(b, { name: 'An angle of 90° at a point on a line', w: 100, h: 74, steps: b.steps.concat([
    { t: 'Join <i>P</i> to the crossing point. The angle is <b>90°</b>.', g: ext(b.A, b.U, 0, 8, 're') + ang(b.A, b.S, b.U, '', 4, 'sq') }]) }); };
  CON.a45 = () => { const b = base90(), V = P(b.A, b.r, 90), Q = meet(b.S, 26, V, 26, -1), Q2 = dist(b.A, Q) > 5 ? Q : meet(b.S, 26, V, 26, 1); return Object.assign(b, { name: 'An angle of 45°', w: 100, h: 74, V, Q: Q2, steps: b.steps.concat([
    { t: 'Join <i>P</i> to the crossing point. This is 90°.', g: ext(b.A, b.U, 0, 8, 'ln') },
    { t: 'Now <b>bisect</b> the 90°. Draw an arc from <i>P</i> that crosses both arms.', g: arc(b.A, b.r, -5, 95) + dot(V) },
    { t: 'From the two places it crosses, draw arcs with the same width, so they cross.', g: arcAt(b.S, Q2) + arcAt(V, Q2) },
    { t: 'Join <i>P</i> to this crossing point. Half of 90° is <b>45°</b>.', g: ext(b.A, Q2, 0, 10, 're') + ang(b.A, b.S, Q2, '45°', 9, 'an', 16) }]) }); };
  CON.pp = () => {
    const X = [6, 44], Y = [94, 44], Q = [50, 14], r = 40, h = 30, d = Math.sqrt(r * r - h * h), S = [50 - d, 44], T = [50 + d, 44], r2 = 36, D = meet(S, r2, T, r2, -1);
    return { name: 'Perpendicular from a point to a line', w: 100, h: 78, X, Y, Q, S, T, D, steps: [
      { t: 'Start with a line and a point <i>P</i> that is not on it.', g: line(X, Y) + dot(Q) + txt([Q[0] + 4, Q[1] - 2], 'P') },
      { t: 'Put the compass point on <i>P</i>. Draw arcs that cross the line in <b>two places</b>.', g: arcAt(Q, S, 7) + arcAt(Q, T, 7) },
      { t: 'From each of those two places, draw an arc on the other side of the line, using the same width, so they cross.', g: dot(S) + dot(T) + arcAt(S, D) + arcAt(T, D) },
      { t: 'Join <i>P</i> to the crossing point. The line meets the first line at 90°.', g: ext(Q, D, 0, 4, 're') + ang([50, 44], T, Q, '', 4, 'sq') }
    ] };
  };
  const C0 = [50, 42], RR = 34;
  const six = (r = RR, c = C0, a0 = 0) => [0, 1, 2, 3, 4, 5].map(k => P(c, r, a0 + 60 * k));
  const hexSteps = (r, c, w, h, a0 = 0) => {
    const p = six(r, c, a0);
    return { p, c, r, w, h, steps: [
      { t: 'Draw a circle. Mark the centre and one point on the edge.', g: circ(c, r) + dot(c) + dot(p[0]) },
      { t: '<b>Do not change the compasses.</b> Their width is the radius. Put the point on your mark and draw an arc across the circle.', g: arcAt(p[0], p[1], 9) },
      { t: 'Move the point to the new crossing and repeat, all the way round. You get exactly <b>six</b> points.', g: p.slice(1).map((q, i) => dot(q) + arcAt(q, p[(i + 2) % 6], 9)).join('') },
    ] };
  };
  CON.hex = (r = RR, c = C0, w = 100, h = 84, a0 = 0) => { const b = hexSteps(r, c, w, h, a0); return Object.assign(b, { name: 'Regular hexagon in a circle', steps: b.steps.concat([
    { t: 'Join the six points in order with a ruler. This is a <b>regular hexagon</b>.', g: poly(b.p, 'rp') }]) }); };
  CON.tri = (r = RR, c = C0, w = 100, h = 84, a0 = 90) => { const b = hexSteps(r, c, w, h, a0); return Object.assign(b, { name: 'Equilateral triangle in a circle', steps: b.steps.concat([
    { t: 'Join <b>every second</b> point. This is an <b>equilateral triangle</b>.', g: poly([b.p[0], b.p[2], b.p[4]], 'rp') }]) }); };
  CON.sqr = (r = 32, c = [50, 44], w = 100, h = 88) => {
    const A = P(c, r, 180), B = P(c, r, 0), q = 42, U = meet(A, q, B, q, 1), D = meet(A, q, B, q, -1), N = P(c, r, 90), S = P(c, r, 270);
    return { name: 'Square in a circle', w, h, steps: [
      { t: 'Draw a circle. Draw a <b>diameter</b>, a line through the centre from edge to edge.', g: circ(c, r) + dot(c) + line(A, B) },
      { t: 'Construct the <b>perpendicular bisector</b> of the diameter: equal arcs from each end, above and below.', g: arcAt(A, U, 7) + arcAt(B, U, 7) + arcAt(A, D, 7) + arcAt(B, D, 7) },
      { t: 'Draw it right across the circle. You now have two diameters at 90°.', g: line(N, S) },
      { t: 'Join the four points on the edge. This is a <b>square</b>.', g: poly([B, N, A, S], 'rp') }
    ] };
  };
  const conSvg = (c, upto) => { const n = upto == null ? c.steps.length : upto; const ghost = upto != null && n < c.steps.length ? `<g class="ghost">${c.steps.slice(n).map(s => s.g).join('')}</g>` : ''; return svg(c.w, c.h, ghost + c.steps.slice(0, n).map((s, i) => `<g class="${i === n - 1 && upto != null ? 'new' : ''}">${s.g}</g>`).join(''), c.name); };

  /* ---------- polygons ---------- */
  function fit(pts, w, h, pad) {
    const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), x0 = Math.min(...xs), y0 = Math.min(...ys), k = Math.min((w - 2 * pad) / (Math.max(...xs) - x0), (h - 2 * pad) / (Math.max(...ys) - y0));
    const ox = (w - k * (Math.max(...xs) - x0)) / 2, oy = (h - k * (Math.max(...ys) - y0)) / 2;
    return pts.map(p => [ox + k * (p[0] - x0), oy + k * (p[1] - y0)]);
  }
  /* closed polygon with exactly these interior angles; the last two side lengths are solved so it closes */
  function fromAngles(a, len, start = 0) {
    const n = a.length, H = [start]; for (let i = 1; i < n; i++) H.push(H[i - 1] + 180 - a[i]);
    let x = 0, y = 0; for (let i = 0; i < n - 2; i++) { x += len[i] * Math.cos(H[i] * R); y += len[i] * Math.sin(H[i] * R); }
    const [c1, s1, c2, s2] = [Math.cos(H[n - 2] * R), Math.sin(H[n - 2] * R), Math.cos(H[n - 1] * R), Math.sin(H[n - 1] * R)], D = c1 * s2 - c2 * s1;
    const l1 = (-x * s2 + y * c2) / D, l2 = (-c1 * y + s1 * x) / D;
    if (l1 <= 0 || l2 <= 0) throw new Error('polygon does not close: ' + l1 + ',' + l2);
    const L = len.slice(0, n - 2).concat([l1, l2]), pts = [[0, 0]];
    for (let i = 0; i < n - 1; i++) { const p = pts[i]; pts.push([p[0] + L[i] * Math.cos(H[i] * R), p[1] - L[i] * Math.sin(H[i] * R)]); }
    return pts; // vertex i has interior angle a[i], listed anticlockwise
  }
  const interior = pts => pts.map((v, i) => { const n = pts.length, a = pts[(i + 1) % n], b = pts[(i + n - 1) % n]; let d = dir(v, b) - dir(v, a); return ((d % 360) + 360) % 360; });
  function irregular(a, len, labels, w = 100, h = 72, start = 0, r = 6, lr = 11.5) {
    const pts = fit(fromAngles(a, len, start), w, h, 5), n = a.length;
    return svg(w, h, poly(pts) + pts.map((v, i) => ang(v, pts[(i + 1) % n], pts[(i + n - 1) % n], labels[i], r, a[i] === 90 ? 'sq' : 'an', a[i] === 90 && !labels[i] ? 9 : lr)).join(''), 'Polygon with angles ' + labels.join(', ').replace(/<[^>]+>/g, ''));
  }
  const regular = (n, c, r, rot) => { const a0 = rot == null ? -90 + 180 / n : rot; return Array.from({ length: n }, (_, k) => P(c, r, a0 + 360 / n * k)); };
  const F = {};
  /* fan of triangles from one vertex */
  F.fan = n => { n = +n; const p = regular(n, [50, 38], 33); return svg(100, 76, poly(p) + p.slice(2, n - 1).map(q => line(p[0], q, 'ds')).join('') + Array.from({ length: n - 2 }, (_, i) => { const a = p[0], b = p[i + 1], c = p[i + 2]; return txt([(a[0] + b[0] + c[0]) / 3, (a[1] + b[1] + c[1]) / 3], i + 1, 'ts'); }).join('') + dot(p[0], 1.1), n + '-sided polygon split into ' + (n - 2) + ' triangles'); };
  /* regular polygon, bottom side extended, interior and exterior marked at bottom right */
  F.reg = (n, li = '', le = '', w = 100, h = 74) => {
    n = +n; const p = regular(n, [44, h / 2], h / 2 - 5), V = p[0], prev = p[n - 1], nx = p[1], E = P(V, 30, 0);
    return svg(w, h, poly(p) + line(V, E, 'ds') + (li ? ang(V, nx, prev, li, 6, 'an', 12) : '') + (le ? ang(V, E, nx, le, 9, 'ax', 17) : ''), 'Regular polygon with ' + n + ' sides');
  };
  /* all exterior angles */
  F.turn = () => { const a = [110, 95, 120, 105, 110], pts = fit(fromAngles(a, [34, 30, 28], 0), 72, 58, 0).map(p => [p[0] + 14, p[1] + 8]), n = 5; const names = 'abcde';
    return svg(100, 78, poly(pts) + pts.map((v, i) => { const pr = pts[(i + n - 1) % n], nx = pts[(i + 1) % n], E = P(v, 13, dir(pr, v)); return line(v, E, 'ds') + ang(v, E, nx, it(names[i]), 6, 'ax', 10.5); }).join(''), 'Exterior angles of a pentagon'); };
  /* tiles round a point */
  F.tile = (n, k) => { n = +n; k = +k; const c = [50, 38], s = n === 6 ? 19 : n > 6 ? 17 : 22, inA = 180 - 360 / n; let g = '';
    for (let j = 0; j < k; j++) { const pts = [c]; let h = 90 + (360 - k * inA) / 2 + j * inA, p = c; for (let i = 0; i < n - 1; i++) { p = P(p, s, h); pts.push(p); h += 360 / n; } g += poly(pts); }
    const gap = 360 - k * inA; if (gap > 1) g += arc(c, 11, 90 - gap / 2, 90 + gap / 2, 'ax') + txt([50, 22], it('g'));
    const all = [...g.matchAll(/([\d.-]+),([\d.-]+)/g)]; const ys = all.map(m => +m[2]), y0 = Math.min(...ys) - 3, y1 = Math.max(...ys) + 3;
    return `<svg viewBox="0 ${f(y0)} 100 ${f(y1 - y0)}" data-w="100" data-h="${f(y1 - y0)}" role="img" aria-label="Regular polygons round a point" xmlns="http://www.w3.org/2000/svg">${g}${dot(c)}</svg>`; };
  const IRR = {
    quad: [[90, 85, 110, 75], [40, 28], ['', '85°', '110°', it('x')], 100, 66],
    pent: [[100, 120, 95, 130, 95], [40, 26, 30], ['100°', '120°', '95°', '130°', it('x')], 100, 72],
    hexa: [[120, 110, 135, 125, 100, 130], [30, 24, 26, 34], ['120°', '110°', '135°', '125°', it('y'), '130°'], 100, 72],
    alg: [[72, 108, 72, 108], [46, 30], ['2' + it('x'), '3' + it('x'), '2' + it('x'), '3' + it('x')], 100, 60],
    packpent: [[125, 95, 100, 110, 110], [38, 30, 34], ['125°', '95°', '100°', '110°', it('x') + '°'], 100, 72],
    newpent: [[128, 92, 105, 118, 97], [34, 32, 28], ['128°', '92°', '105°', '118°', it('x') + '°'], 100, 72],
    mockpent: [[105, 118, 90, 132, 95], [44, 24, 34], ['105°', '118°', '', '132°', it('w')], 100, 72],
    mockquad: [[80, 110, 60, 110], [44, 34], ['2' + it('a'), '3' + it('a') + ' − 10°', it('a') + ' + 20°', '110°'], 100, 66, 16.5]
  };
  F.irr = id => { const [a, l, lab, w, h, lr] = IRR[id]; return irregular(a, l, lab, w, h, 0, 6, lr || 11.5); };
  /* names: letters to use instead of A and B, or for an angle the letters at arm, corner, arm */
  F.con = (id, names = '', deg) => {
    const c = deg ? CON[id](+deg, 0, 30, 30, 62) : CON[id](); let out = conSvg(c);
    if (id === 'ab' && names) out = out.replace('</svg>', txt([c.Y[0] + 4, c.Y[1] + 1], names[0]) + txt([c.O[0] - 4, c.O[1]], names[1]) + txt([c.X[0] + 4, c.X[1]], names[2]) + '</svg>');
    else [...names].forEach((n, i) => { out = out.replace(`>${'AB'[i]}</text>`, `>${n}</text>`); });
    return out;
  };

  /* perpendicular bisector gone wrong: arcs of 5 cm and 6 cm (drawn at 7 mm to 1 cm) */
  F.huda = () => { const A = [29, 40], B = [71, 40], U = meet(A, 35, B, 42, 1), D = meet(A, 35, B, 42, -1); return svg(100, 82, line(A, B) + dot(A) + dot(B) + txt([24, 40], 'A') + txt([76, 40], 'B') + line(A, U, 'ds') + line(B, U, 'ds') + arcAt(A, U) + arcAt(B, U) + arcAt(A, D) + arcAt(B, D) + ext(U, D, 5, 5, 're') + txt([28, 22], '5 cm', 'ts') + txt([66, 22], '6 cm', 'ts'), 'Arcs of radius 5 cm from A and 6 cm from B'); };

  /* ---------- algebra and number figures ---------- */
  const mth = s => s.replace(/-/g, '−').replace(/([a-z])/g, '<tspan class="it">$1</tspan>').replace(/\^2/g, '²').replace(/\^3/g, '³');
  /* multiplication grid: top a,b  side c,d  cells */
  F.grid = (a, b, c, d, w, x, y, z) => {
    const x0 = 26, y0 = 14, cw = 32, ch = 17; let g = '';
    for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) g += `<rect x="${x0 + i * cw}" y="${y0 + j * ch}" width="${cw}" height="${ch}" class="cell"/>` + txt([x0 + i * cw + cw / 2, y0 + j * ch + ch / 2], [[w, y], [x, z]][i][j] === '?' ? '' : mth([[w, y], [x, z]][i][j]), 'tm');
    return svg(100, 52, g + txt([x0 + cw / 2, 8], mth(a), 'tm hd') + txt([x0 + 1.5 * cw, 8], mth(b), 'tm hd') + txt([17, y0 + ch / 2], mth(c), 'tm hd') + txt([17, y0 + 1.5 * ch], mth(d), 'tm hd') + txt([17, 8], '×', 'tm'), 'Multiplication grid');
  };
  F.rect = (a, b, w = 58, h = 34) => { w = +w; h = +h; const x = 50 - w / 2; return svg(100, h + 14, `<rect x="${x}" y="3" width="${w}" height="${h}" class="pg"/>` + txt([50, h + 9], mth(a), 'tm') + txt([x + w + 3, 3 + h / 2], mth(b), 'tm', 'start'), 'Rectangle ' + a + ' by ' + b); };
  /* square corner cut out of a rectangle: outer a by b, inner square side s */
  F.frame = (a, b, s) => svg(100, 54, `<rect x="16" y="3" width="60" height="42" class="pg sh"/><rect x="32" y="12" width="24" height="24" class="hole"/>` + txt([46, 50], mth(a), 'tm') + txt([79, 24], mth(b), 'tm', 'start') + txt([44, 32], mth(s), 'tm') + txt([53, 24], mth(s), 'tm'), 'Rectangle with a square removed');
  /* bus-stop division: works the digits out itself */
  F.bus = (n, d, k) => { n = +n; d = +d; k = +k; let r = n, q = '0.', rem = [n]; for (let i = 0; i < k; i++) { r *= 10; q += Math.floor(r / d); r %= d; rem.push(r); }
    const s = 10, x0 = 22; let g = txt([13, 21], d, 'tm'); g += `<path d="M18,26V13.5H${x0 + s * (k + 1) + 6}" class="ln" fill="none"/>`;
    g += txt([x0 + 2, 9], '0', 'tm qd') + txt([x0 + 6, 9], '.', 'tm qd') + txt([x0 + 2, 21], n, 'tm') + txt([x0 + 6, 21], '.', 'tm');
    for (let i = 0; i < k; i++) { const x = x0 + s * (i + 1) + 2; g += txt([x, 9], q[i + 2], 'tm qd') + txt([x, 21], '0', 'tm') + txt([x - 3.4, 18.6], rem[i], 'tr'); }
    return svg(Math.max(100, x0 + s * (k + 1) + 12), 30, g + txt([x0 + s * (k + 1) + 2, 9], '…', 'tm qd'), `${n} divided by ${d}`); };

  const G = { CON, conSvg, F, svg, line, arc, arcAt, circ, dot, txt, poly, ang, meet, P, dist, dir, mid, ext, regular, irregular, fromAngles, interior, IRR, fit };
  if (typeof module !== 'undefined') module.exports = G; else { root.GEO = G; root.FIGS = {}; for (const k in F) root.FIGS[k] = F[k]; }
})(this);
