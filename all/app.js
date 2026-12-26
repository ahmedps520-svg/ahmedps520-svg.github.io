(function () {
  "use strict";
  var D = window.DIRECTORY, P = D.projects, $ = function (id) { return document.getElementById(id); };
  var q = $("q"), list = $("list"), gates = $("gates"), none = $("none");
  var ARROW = '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M5 15 15 5M7 5h8v8"/></svg>';

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  // so "alfikr", "Al-Fikr" and أ/ا all find the same thing
  function norm(s) {
    return s.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f\u064b-\u0655\u0640]/g, "")
      .replace(/[\u0622\u0623\u0625]/g, "\u0627").replace(/\u0629/g, "\u0647").replace(/\u0649/g, "\u064a").replace(/[^a-z0-9\u0600-\u06ff]+/g, " ").trim();
  }
  function isNew(p) { var t = Date.now() - Date.parse(p.added || 0); return p.added && t > -864e5 && t < 30 * 864e5; }
  function day(iso) { return new Date(iso + "T12:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }); }

  var dial = 0;
  function item(p) {
    var badge = isNew(p) ? ' <em class="new">New</em>' : "";
    if (p.g === "A") {
      dial++;
      return '<a href="' + esc(p.u) + '"><b>' + esc(p.n) + "</b>" + (dial < 10 ? '<i class="plate" aria-hidden="true">' + dial + "</i>" : "") + '<span class="d">' + esc(p.d) + "</span></a>";
    }
    if (p.u) return '<a class="row" href="' + esc(p.u) + '"><b>' + esc(p.n) + badge + '</b><span class="d">' + esc(p.d) + "</span>" + ARROW + "</a>";
    return '<div class="row off"><b>' + esc(p.n) + "</b><span>" + esc(p.d) + "</span>" +
      (p.c ? '<a class="code" href="' + esc(p.c) + '" aria-label="Code for ' + esc(p.n) + '">Code</a>' : "") + "</div>";
  }
  function listOf(ps, cls) {
    return '<ul class="' + cls + '">' + ps.map(function (p) { return '<li data-i="' + P.indexOf(p) + '">' + item(p) + "</li>"; }).join("") + "</ul>";
  }

  var html = "", nav = "";
  Object.keys(D.groups).forEach(function (g) {
    var ps = P.filter(function (p) { return p.g === g; });
    if (!ps.length) return;
    var body = g !== "G" ? listOf(ps, g === "A" ? "plates" : "rows") :
      Object.keys(D.shelves).map(function (s) {
        var on = ps.filter(function (p) { return p.s === s; });
        return on.length ? "<div><h3>" + esc(D.shelves[s]) + "</h3>" + listOf(on, "rows") + "</div>" : "";
      }).join("");
    html += '<section id="' + g + '" aria-labelledby="h' + g + '"><h2 id="h' + g + '"><span class="plate" aria-hidden="true">' + g + "</span>" + esc(D.groups[g]) +
      '<span class="n">' + ps.length + "</span></h2>" + (D.notes[g] ? '<p class="note">' + esc(D.notes[g]) + "</p>" : "") + body + "</section>";
    nav += '<a href="#' + g + '"><span class="plate" aria-hidden="true">' + g + "</span>" + esc(D.groups[g]) + "</a>";
  });
  list.innerHTML = html; gates.innerHTML = nav;

  var lis = [].slice.call(list.querySelectorAll("li")), secs = [].slice.call(list.querySelectorAll("section"));
  lis.forEach(function (li) {
    var p = P[li.dataset.i];
    p.li = li;
    p.hay = norm([p.n, p.d, p.k || "", D.groups[p.g], (p.u || "").replace(/^https?:\/\/(www\.)?/, "")].join(" "));
    p.tight = p.hay.replace(/ /g, "");
  });
  var live = P.filter(function (p) { return p.u; });
  $("count").textContent = live.length + " live links";
  $("result").textContent = "Last tested " + day(D.tested) + ".";

  function filter() {
    var words = norm(q.value).split(" ").filter(Boolean), shown = 0;
    P.forEach(function (p) {
      var hit = words.every(function (w) { return p.hay.indexOf(w) > -1 || p.tight.indexOf(w) > -1; });
      p.li.hidden = !hit; if (hit) shown++;
    });
    secs.forEach(function (s) {
      var n = s.querySelectorAll("li:not([hidden])").length;
      s.hidden = !n; s.querySelector(".n").textContent = n;
      [].forEach.call(s.querySelectorAll("div > h3"), function (h) { h.parentNode.hidden = !h.parentNode.querySelector("li:not([hidden])"); });
      gates.querySelector('[href="#' + s.id + '"]').setAttribute("aria-disabled", !n);
    });
    none.hidden = shown > 0;
    none.textContent = shown ? "" : "Nothing matches \u201c" + q.value.trim() + "\u201d.";
  }
  q.addEventListener("input", function () { filter(); if (q.value) scrollTo(0, 0); });
  $("find").addEventListener("submit", function (e) {
    e.preventDefault();
    var w = norm(q.value), on = live.filter(function (p) { return !p.li.hidden; });
    // best name first: starts with the words, then contains them, then the order on the page
    function score(p) { var i = norm(p.n).indexOf(w); return i === 0 ? 0 : i > 0 ? 1 : 2; }
    on.sort(function (x, y) { return score(x) - score(y) || P.indexOf(x) - P.indexOf(y); });
    if (w && on[0]) location.href = on[0].u;
  });
  addEventListener("keydown", function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey || e.isComposing) return;
    if (e.target === q) { if (e.key === "Escape") { q.value = ""; filter(); q.blur(); } return; }
    if (e.key === "/") { e.preventDefault(); q.focus(); q.select(); return; }
    if (/^[1-9]$/.test(e.key)) { var a = list.querySelectorAll(".plates a")[e.key - 1]; if (a) location.href = a.href; return; }
    if (e.key.length === 1 && /[\p{L}]/u.test(e.key)) q.focus(); // just start typing
  });
  addEventListener("pageshow", filter); // back button keeps the search

  var top = document.querySelector(".top");
  function measure() { document.documentElement.style.setProperty("--top", top.offsetHeight + "px"); }
  measure(); addEventListener("resize", measure);

  // Same address: read the page. Other addresses: the browser only says whether they answered.
  function probe(p) {
    var here = new URL(p.u).origin === location.origin, c = new AbortController(), t = setTimeout(function () { c.abort(); }, 90000);
    return fetch(p.u, { cache: "no-store", mode: here ? "same-origin" : "no-cors", credentials: "omit", signal: c.signal })
      .then(function (r) { return here ? r.text().then(function (b) { return r.ok && b.length > 200; }) : true; })
      .catch(function () { return false; })
      .then(function (ok) { clearTimeout(t); p.li.classList.toggle("dead", !ok); return ok; });
  }
  $("test").addEventListener("click", function () {
    var btn = this, out = $("result"), all = live.filter(function (p) { return !p.own; }), todo = all.slice(), done = 0, bad = [];
    var skipped = live.filter(function (p) { return p.own; }).map(function (p) { return p.n; });
    btn.disabled = true;
    function next() {
      var p = todo.shift();
      if (!p) return Promise.resolve();
      return probe(p).then(function (ok) {
        done++; if (!ok) bad.push(p.n);
        out.textContent = "Testing " + done + " of " + all.length + "\u2026";
        return next();
      });
    }
    Promise.all([1, 2, 3, 4, 5, 6].map(next)).then(function () {
      btn.disabled = false;
      out.textContent = bad.length ? (all.length - bad.length) + " of " + all.length + " links answered. Not answering: " + bad.join(", ") + "." : "All " + all.length + " links answered just now.";
      if (skipped.length) out.textContent += " Not tested, needs a sign-in: " + skipped.join(", ") + ".";
    });
  });
})();
