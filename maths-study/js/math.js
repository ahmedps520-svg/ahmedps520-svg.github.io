/* Small maths typesetter: turns $...$ into HTML with real powers, stacked fractions and recurring dots.
   Used by the site and by the printed mock paper. */
(function (root) {
  const CMD = { times: ['op', '×'], div: ['op', '÷'], deg: ['', '°'], ne: ['op', '≠'], le: ['op', '≤'], ldots: ['', '…'], angle: ['', '∠'], box: ['', '<span class="blank"></span>'], q: ['', '&ensp;'], bar: ['op', '|'] };
  function group(s, i) { // s[i] is "{"
    let d = 0, j = i;
    for (; j < s.length; j++) { if (s[j] === '{') d++; else if (s[j] === '}' && --d === 0) break; }
    return [s.slice(i + 1, j), j + 1];
  }
  function parse(s) {
    let out = '', i = 0, prevOp = true;
    const op = c => { out += prevOp ? c : `<span class="op">${c}</span>`; prevOp = true; };
    while (i < s.length) {
      const c = s[i];
      if (c === ' ') { i++; continue; }
      if (c === '\\') {
        const m = /^\\([a-z]+)/.exec(s.slice(i)); i += m[0].length;
        if (m[1] === 'frac') {
          let a, b; [a, i] = group(s, i); [b, i] = group(s, i);
          out += `<span class="fr"><span class="nu">${parse(a)}</span><span class="vh">/</span><span class="de">${parse(b)}</span></span>`;
        } else if (m[1] === 'dot') { let a; [a, i] = group(s, i); out += `<span class="rd">${a}<span class="vh"> recurring </span></span>`; }
        else if (m[1] === 'text') { let a; [a, i] = group(s, i); out += `<span class="tx">${a}</span>`; }
        else if (CMD[m[1]]) { const [k, ch] = CMD[m[1]]; if (k === 'op') { out += `<span class="op">${ch}</span>`; prevOp = true; continue; } out += ch; }
        else throw new Error('unknown command \\' + m[1]);
        prevOp = false; continue;
      }
      if (c === '^') {
        let a; if (s[i + 1] === '{') [a, i] = group(s, i + 1); else { a = s[i + 1]; i += 2; }
        out += `<sup>${parse(a)}</sup>`; prevOp = false; continue;
      }
      i++;
      if (c === '*') { out += '<span class="op">×</span>'; prevOp = true; }
      else if (c === '-') op('−');
      else if (c === '+' || c === '=' || c === ':') op(c);
      else if (/[A-Za-z]/.test(c)) { out += `<i>${c}</i>`; prevOp = false; }
      else { out += c; prevOp = c === '(' || c === ','; }
    }
    return out;
  }
  /* break long chains before a top-level "=" so they wrap on a phone */
  function pieces(s) {
    const r = []; let d = 0, cur = '';
    for (const c of s) { if (c === '{') d++; if (c === '}') d--; if (c === '=' && d === 0 && cur.trim()) { r.push(cur); cur = '='; } else cur += c; }
    r.push(cur); return r;
  }
  const one = p => p[0] === '=' ? `<span class="m"><span class="op eq0">=</span>${parse(p.slice(1))}</span>` : `<span class="m">${parse(p)}</span>`;
  const math = s => { const h = pieces(s).map(one).join(' '); return s.replace(/\\[a-z]+/g, '').length < 30 ? `<span class="mw">${h}</span>` : h; };
  const mt = s => String(s).replace(/\$([^$]+)\$/g, (m, a) => math(a));
  if (typeof module !== 'undefined') module.exports = { math, mt }; else { root.mt = mt; root.math = math; }
})(this);
