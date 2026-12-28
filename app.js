(() => {
  "use strict";
  const D = window.CARD_DATA;
  const CL = window.CHECKLISTS || {};
  const $ = (s) => document.querySelector(s);
  D.products.forEach((p) => { p.sport = p.sport || "baseball"; p.year = p.year || D.season; p.season = p.season || String(D.season); });
  const SPORT_WORD = { baseball: "Baseball", basketball: "Basketball", football: "Football", hockey: "Hockey", soccer: "Soccer", europe: "Soccer" };
  const LEAGUE = Object.fromEntries(D.sports.map((s) => [s.id, s.name]));
  let sport = localStorage.getItem("pc-sport");
  if (!LEAGUE[sport]) sport = "baseball";
  const inSport = (c) => c.product.sport === sport;
  const sportProducts = () => D.products.filter((p) => p.sport === sport);

  // ---------- formatting ----------
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const money = (n) => n == null ? "—" : n >= 1000 ? "$" + Math.round(n).toLocaleString("en-US") : "$" + (n % 1 ? n.toFixed(2) : n);
  const big = (n) => {
    if (n >= 1e6) return (n / 1e6).toFixed(n >= 1e7 ? 0 : 1) + "M";
    if (n >= 1e4) return Math.round(n / 1000) + "K";
    return (n < 10 && n % 1 ? n.toFixed(1) : Math.round(n)).toLocaleString("en-US");
  };
  const oneIn = (n) => n <= 1 ? "1+ per pack" : "1 in " + big(n);
  const pct = (p) => {
    if (p >= 0.995) return ">99%";
    if (p >= 0.1) return Math.round(p * 100) + "%";
    if (p >= 0.01) return (p * 100).toFixed(1) + "%";
    if (p >= 0.0001) return (p * 100).toFixed(2) + "%";
    return "<0.01%";
  };
  const runLabel = (r) => (r ? (r === 1 ? "1/1" : "/" + r) : "");
  const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const keyOf = (s) => norm(s).replace(/-/g, " ").replace(/[^a-z0-9 ]+/g, "").replace(/\s+/g, " ").trim();
  const fmtShort = (f) => f.name.replace(" Box", "").toLowerCase();

  // ---------- odds math ----------
  // Printed odds are for ANY player's version. One specific card = divide by checklist size.
  const atLeastOne = (p, n) => 1 - Math.pow(1 - p, n);
  function formatStats(card, fmt) {
    const o = card.parallel.odds && card.parallel.odds[fmt.id];
    if (!o) return null;
    const any = Math.min(1, 1 / o), p = any / card.subset.checklist;
    const s = { fmt, any, p, perBox: null, costToPull: null, boxesFor50: null };
    if (fmt.packs) {
      s.perBox = atLeastOne(p, fmt.packs);
      s.boxesFor50 = Math.log(0.5) / Math.log(1 - s.perBox);
      if (fmt.price) s.costToPull = fmt.price / (p * fmt.packs);
    }
    return s;
  }
  // Best buy: lowest cost to pull at MSRP, else best chance per box, else best per-pack odds.
  function pickBest(stats) {
    if (!stats.length) return null;
    const priced = stats.filter((s) => s.costToPull != null);
    if (priced.length) return priced.reduce((a, b) => (b.costToPull < a.costToPull ? b : a));
    const boxed = stats.filter((s) => s.perBox != null);
    if (boxed.length) return boxed.reduce((a, b) => (b.perBox > a.perBox ? b : a));
    return stats.reduce((a, b) => (b.p > a.p ? b : a));
  }

  // ---------- card index (product × subset × parallel) ----------
  const cards = [];
  const subsetCards = {}; // "prod/subset" -> [cards]
  D.products.forEach((product, pi) => {
    product.subsets.forEach((subset) => {
      const key = product.id + "/" + subset.id;
      subsetCards[key] = [];
      subset.parallels.forEach((parallel, ri) => {
        const card = { id: cards.length, order: pi * 1000 + ri, key, product, subset, parallel };
        card.stats = product.formats.map((f) => formatStats(card, f)).filter(Boolean);
        card.best = pickBest(card.stats);
        const yrs = String(product.season || product.year).match(/\d{2,4}/g) || [];
        const y0 = +yrs[0], seasonYears = yrs.length > 1 ? [y0, y0 + 1] : [y0];
        const split = (t) => norm(t).replace(/[-–]/g, " ").split(/[\s·()]+/).map((w) => w.replace(/[^a-z0-9/]/g, "")).filter(Boolean);
        card.setWords = [...new Set(split([product.name, product.short, subset.name, seasonYears.join(" "), String(product.year),
          subset.auto ? "auto autograph autos signed" : "", subset.variation ? "variation variations var" : "", product.id.startsWith("ts1") ? "s1 series flagship" : ""].join(" ")))];
        card.parWords = [...new Set(split([parallel.name, runLabel(parallel.run), parallel.run ? "numbered" : "", parallel.name === "Base" ? "" : "parallel parallels"].join(" ")))];
        card.words = [...card.setWords, ...card.parWords];
        cards.push(card);
        subsetCards[key].push(card);
      });
    });
  });
  const vocabList = [...new Set(cards.flatMap((c) => c.words))];
  // Loose matching for set and parallel words: prefixes, typos, "stadum" for "stadium". Numbers must match exactly or by prefix.
  const scoreCache = new Map();
  function wordScore(t, w) {
    const k = t + "|" + w;
    let v = scoreCache.get(k);
    if (v === undefined) {
      v = /\d/.test(t) || /\d/.test(w) ? (w === t ? 10 : w.startsWith(t) && t.length >= 2 ? 8 : 0) : tokenScore(t, w);
      if (scoreCache.size > 200000) scoreCache.clear();
      scoreCache.set(k, v);
    }
    return v;
  }
  const bestIn = (t, words) => { let b = 0; for (const w of words) { const v = wordScore(t, w); if (v > b) b = v; if (b === 10) break; } return b; };
  const vocabScore = (t) => (t.length < 2 ? 0 : bestIn(t, vocabList));
  const isCardWord = (t) => vocabScore(t) >= 5;
  const STOP = new Set(["card", "cards", "the", "and", "of", "rc", "rookie", "rookies", "set"]);
  const cardMatches = (c, filters) => filters.every((t) => STOP.has(t) || bestIn(t, c.words) >= 5);
  const rarity = (c) => (c.best ? c.best.p : 1 + 1 / (c.parallel.run || 1e4));
  const byRarity = cards.filter((c) => !c.product.historic).sort((a, b) => rarity(a) - rarity(b));

  // ---------- player index from checklists ----------
  const products = Object.fromEntries(D.products.map((p) => [p.id, p]));
  const players = new Map(); // key -> {name, key, words, initials, rc, entries:[{key, product, subset, code, rc, combo}]}
  for (const [key, list] of Object.entries(CL)) {
    const [pid, sid] = key.split("/");
    const product = products[pid];
    const subset = product && product.subsets.find((s) => s.id === sid);
    if (!subset) continue;
    for (const [code, rawName, rc] of list) {
      const names = rawName.split(/\s+\/\s+/);
      for (let n of names) {
        const rcTag = /\(RC\)/.test(n);
        n = n.replace(/\s*\(RC\)/, "").replace(/(\s+[A-Z]{2,4})+$/, "").trim(); // drop tags like "(RC)", "FS", "LL AL AVG"
        const k = keyOf(n);
        if (!k) continue;
        const id = product.sport + ":" + k;   // same name in two sports = two players
        let p = players.get(id);
        if (!p) {
          const words = k.split(" ");
          p = { id, sport: product.sport, name: n, key: k, words, initials: words.map((w) => w[0]).join(""), rc: false, entries: [] };
          players.set(id, p);
        }
        if (/[^\x00-\x7f]/.test(n) && !/[^\x00-\x7f]/.test(p.name)) p.name = n; // prefer accented spelling
        p.entries.push({ key, product, subset, code, rc: !!(rc || rcTag), combo: names.length > 1 });
      }
    }
  }
  const playerList = [...players.values()];
  const prodOrder = new Map(D.products.map((p, i) => [p, i]));
  playerList.forEach((p) => p.entries.sort((a, b) => b.product.year - a.product.year || prodOrder.get(a.product) - prodOrder.get(b.product)));
  // RC tag on a player = a rookie right now: rookie cards in their newest season, in a set still on sale.
  // Older rookies keep their rookie year for the suggestion line ("RC 2017").
  playerList.forEach((p) => {
    const newest = p.entries[0] && p.entries[0].product.year;
    p.rc = p.entries.some((e) => e.rc && !e.product.historic && e.product.year === newest);
    const rcYears = p.entries.filter((e) => e.rc).map((e) => e.product.season);
    p.rcYear = rcYears.length ? rcYears.sort()[0] : null;
  });
  const FACTS = window.CARD_FACTS || {};

  // Optimal string alignment distance (Levenshtein + adjacent swaps), with early exit past `max`.
  function dist(a, b, max) {
    if (Math.abs(a.length - b.length) > max) return max + 1;
    const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
    for (let j = 1; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) {
      let rowMin = Infinity;
      for (let j = 1; j <= b.length; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
        rowMin = Math.min(rowMin, d[i][j]);
      }
      if (rowMin > max) return max + 1;
    }
    return d[a.length][b.length];
  }
  // How well one typed token matches one name word.
  function tokenScore(t, w) {
    if (w === t) return 10;
    if (w.startsWith(t)) return t.length >= 2 ? 8 : 3;
    const tol = t.length >= 7 ? 2 : 1;
    if (t.length >= 4 && dist(t, w, tol) <= tol) return 6;
    if (t.length >= 3 && dist(t, w.slice(0, t.length), 1) <= 1) return 5;
    return 0;
  }
  // Score every player against the query; tokens that don't fit the name must be card words (set/parallel filters).
  function matchPlayers(tokens) {
    const out = [];
    for (const p of playerList) {
      if (p.sport !== sport) continue;
      let score = 0, used = 0;
      const rest = [];
      for (const t of tokens) {
        let best = 0;
        if (!/^\d+$/.test(t)) for (const w of p.words) best = Math.max(best, tokenScore(t, w));
        if (tokens.length === 1 && t.length >= 2 && t.length <= 4 && t === p.initials) best = Math.max(best, 7);
        const asCard = tokens.length > 1 ? vocabScore(t) : 0;
        if (best && (best >= 8 || best >= asCard) && !(asCard === 10 && best < 10)) { score += best; used++; } else rest.push(t);
      }
      if (!used) continue;
      score += Math.min(p.entries.length, 10) * 0.05 - rest.filter((t) => !isCardWord(t)).length * 0.5;
      out.push({ p, score, rest });
    }
    out.sort((a, b) => b.score - a.score);
    // Players who actually have a card in the named set move up.
    for (const m of out.slice(0, 40)) if (m.rest.length) m.score += 3 * bestEntryMatch(m.p, m.rest).hits;
    return out.sort((a, b) => b.score - a.score);
  }
  // How many of the extra words a player's best card answers (set words on the card, parallel words on any parallel).
  function entryHits(e, toks) {
    const pars = subsetCards[e.key];
    let hits = 0;
    for (const t of toks) if (!STOP.has(t) && (bestIn(t, pars[0].setWords) >= 5 || pars.some((c) => bestIn(t, c.parWords) >= 5))) hits++;
    return hits;
  }
  function bestEntryMatch(p, toks) {
    let hits = 0;
    for (const e of p.entries) hits = Math.max(hits, entryHits(e, toks));
    return { hits };
  }

  // ---------- small render helpers ----------
  const rarityClass = (c) => {
    const r = c.parallel.run;
    if (r === 1) return "r-one";
    if (r && r <= 10) return "r-ultra";
    if (r && r <= 50) return "r-rare";
    if (r) return "r-num";
    return c.subset.auto ? "r-auto" : "r-base";
  };
  // "Did you know" for rare cards: a documented sale or story when we have one, else what the print run means.
  function factBox(c, player) {
    const run = c.parallel.run;
    const f = player && FACTS[[c.product.id, keyOf(player), c.parallel.name.toLowerCase()].join("|")];
    if (f) return `<div class="fact"><span class="fact-label">DID YOU KNOW</span><p>${esc(f.text)} <a href="${f.url}" target="_blank" rel="noopener noreferrer">${esc(f.label)} ↗</a></p></div>`;
    if (!run || run > 10) return "";
    const n = c.subset.checklist, who = player ? esc(player) + "'s" : "each player's";
    const e = player && state.player ? state.player.entries[state.entry] : null;
    const rookie = e && e.rc ? ` It's also a rookie card, the kind collectors chase most.` : "";
    const text = run === 1
      ? `Only one copy of ${who} ${esc(c.parallel.name)} exists. Across the whole ${n}-card set, just ${n} were made, one per card.${rookie}`
      : `Only ${run} copies of ${who} ${esc(c.parallel.name)} exist, ${(run * n).toLocaleString("en-US")} across all ${n} cards in the set.${rookie}`;
    return `<div class="fact"><span class="fact-label">DID YOU KNOW</span><p>${text}</p></div>`;
  }
  const badge = (c) => c.parallel.run ? runLabel(c.parallel.run) : c.subset.auto ? "AUTO" : "PAR";
  const soldUrl = (c, player) => "https://www.ebay.com/sch/i.html?LH_Sold=1&LH_Complete=1&_nkw=" +
    encodeURIComponent(`${c.product.name} ${player || ""} ${c.parallel.name} ${runLabel(c.parallel.run)}`.replace(/\s+/g, " ").trim());
  // Sealed boxes at Dave & Adam's Card World (big, long-running hobby shop with fair prices).
  const shopUrl = (product, fmt) => "https://www.dacardworld.com/search?Search=" +
    encodeURIComponent(`${product.name}${new RegExp(SPORT_WORD[product.sport], "i").test(product.name) ? "" : " " + SPORT_WORD[product.sport]} ${fmt.name}`).replace(/%20/g, "+");
  const setsOf = (p) => [...new Set(p.entries.map((e) => e.product.short))].join(" · ");
  // Bold the typed prefix of each name word.
  const highlight = (name, tokens) => name.split(/(\s+|-)/).map((part) => {
    const k = keyOf(part);
    const t = tokens.find((t) => t.length > 1 && k.startsWith(t));
    return t ? `<mark>${esc(part.slice(0, t.length))}</mark>${esc(part.slice(t.length))}` : esc(part);
  }).join("");

  // ---------- header / ticker / tabs ----------
  function renderSportNav() {
    $("#sportNav").innerHTML = D.sports.map((s) =>
      `<button class="sport ${s.id === sport ? "active" : ""}" data-sport="${s.id}" aria-pressed="${s.id === sport}">${esc(s.name)}</button>`).join("");
  }
  $("#sportNav").addEventListener("click", (e) => {
    const b = e.target.closest(".sport");
    if (b && b.dataset.sport !== sport) setSport(b.dataset.sport);
  });
  function renderTicker() {
    let pick = cards.filter((c) => inSport(c) && c.best && !c.product.historic && (c.parallel.run === 1 || /^(Rookie Auto|Autograph|Gold Refractor|Gold Rainbow Foil|Gold Refractor Auto)$/.test(c.parallel.name)));
    if (!pick.length) pick = cards.filter((c) => inSport(c) && c.best && !c.product.historic);
    const html = pick.map((c) =>
      `<span class="tick"><b>${esc(c.product.short.toUpperCase())}</b> ${esc(c.parallel.name)} ${runLabel(c.parallel.run)} · any player <em>${oneIn(1 / c.best.any)} ${esc(fmtShort(c.best.fmt))} packs</em></span>`).join("");
    $("#ticker").innerHTML = html + html;
  }
  document.querySelectorAll(".subnav-tab").forEach((tab) => tab.addEventListener("click", () => {
    document.querySelectorAll(".subnav-tab").forEach((t) => t.classList.toggle("active", t === tab));
    document.querySelectorAll(".view").forEach((v) => v.classList.toggle("hidden", v.id !== "view-" + tab.dataset.view));
  }));

  // ---------- find a card: state ----------
  const state = { player: null, filters: [], entry: null, cardId: null, guess: "", year: null, yearFor: null };
  const search = $("#search"), suggest = $("#suggest");
  let suggestions = [], activeIdx = -1;

  // Quick picks: the sport's players with the most cards, plus two set searches.
  const CHIP_QUERIES = { baseball: ["Chrome SuperFractor", "Rookie auto gold"], basketball: ["SuperFractor", "Rookie auto gold"],
    football: ["SuperFractor", "Rookie auto gold"], soccer: ["SuperFractor", "Auto black"], hockey: ["Outburst Gold", "Clear Cut"], europe: ["Superfractor", "Gold Refractor"] };
  function renderChips() {
    const popular = playerList.filter((p) => p.sport === sport).sort((a, b) => b.entries.length - a.entries.length).slice(0, 5);
    $("#chips").innerHTML = popular.map((p) => `<button class="chip" data-player="${esc(p.id)}">${esc(p.name)}</button>`).join("") +
      CHIP_QUERIES[sport].map((q) => `<button class="chip ghost" data-q="${esc(q)}">${esc(q)}</button>`).join("");
  }
  $("#chips").addEventListener("click", (e) => {
    const b = e.target.closest(".chip");
    if (!b) return;
    if (b.dataset.player) selectPlayer(players.get(b.dataset.player), []);
    else { search.value = b.dataset.q; state.player = null; onType(); closeSuggest(); }
  });

  // ---------- typing + suggestions ----------
  const tokenize = (q) => norm(q).split(/\s+/).map((t) => t.replace(/[^a-z0-9/]/g, "")).filter(Boolean);
  function onType() {
    const q = search.value;
    // Keep a chosen player while the text still starts with their name (e.g. they add "gold").
    if (state.player && !norm(q).startsWith(norm(state.player.name))) state.player = null;
    if (state.player) {
      state.filters = tokenize(q.slice(state.player.name.length));
      closeSuggest();
      renderResults();
      return;
    }
    const tokens = tokenize(q);
    const cardOnly = tokens.length > 0 && tokens.every(isCardWord);
    const matches = tokens.length ? matchPlayers(tokens) : [];
    suggestions = matches.slice(0, 8);
    state.filters = cardOnly ? tokens : [];
    state.guess = !cardOnly && !matches.length && tokens.length ? q.trim() : "";
    renderSuggest(tokens, cardOnly);
    renderResults();
  }

  function renderSuggest(tokens, cardOnly) {
    activeIdx = suggestions.length ? 0 : -1;
    if (!search.value.trim()) return closeSuggest();
    let html = suggestions.map((s, i) => `
      <li role="option" class="sg ${i === activeIdx ? "active" : ""}" data-i="${i}">
        <span class="sg-name">${highlight(s.p.name, tokens)}${s.p.rc ? ' <span class="rc">RC</span>' : ""}</span>
        <span class="sg-meta">${s.p.entries.length} card${s.p.entries.length === 1 ? "" : "s"}${!s.p.rc && s.p.rcYear ? ` · rookie ${esc(s.p.rcYear)}` : ""} · ${esc(setsOf(s.p))}${s.rest.length ? ` · <b>${esc(s.rest.join(" "))}</b>` : ""}</span>
      </li>`).join("");
    if (!suggestions.length && !cardOnly) html = `<li class="sg-none">No ${esc(LEAGUE[sport])} player matches “${esc(search.value.trim())}”. Check the spelling, or try a last name.</li>`;
    if (!html) return closeSuggest();
    suggest.innerHTML = html;
    suggest.classList.remove("hidden");
    search.setAttribute("aria-expanded", "true");
  }
  function closeSuggest() {
    suggest.classList.add("hidden");
    search.setAttribute("aria-expanded", "false");
    activeIdx = -1;
  }
  function setActive(i) {
    activeIdx = (i + suggestions.length) % suggestions.length;
    suggest.querySelectorAll(".sg").forEach((el, j) => el.classList.toggle("active", j === activeIdx));
  }
  search.addEventListener("input", onType);
  search.addEventListener("focus", () => { if (!state.player && search.value.trim()) onType(); });
  search.addEventListener("keydown", (e) => {
    const open = !suggest.classList.contains("hidden") && suggestions.length;
    if (e.key === "ArrowDown" && open) { e.preventDefault(); setActive(activeIdx + 1); }
    else if (e.key === "ArrowUp" && open) { e.preventDefault(); setActive(activeIdx - 1); }
    else if (e.key === "Enter" && open && activeIdx >= 0) { e.preventDefault(); const s = suggestions[activeIdx]; selectPlayer(s.p, s.rest); }
    else if (e.key === "Escape") closeSuggest();
  });
  suggest.addEventListener("mousedown", (e) => {
    const li = e.target.closest(".sg");
    if (!li) return;
    e.preventDefault();
    const s = suggestions[+li.dataset.i];
    selectPlayer(s.p, s.rest);
  });
  document.addEventListener("click", (e) => { if (!e.target.closest(".search-wrap")) closeSuggest(); });

  function selectPlayer(p, rest) {
    state.player = p;
    state.filters = rest;
    state.entry = null;
    state.cardId = null;
    search.value = p.name + " " + (rest.length ? rest.join(" ") + " " : "");
    closeSuggest();
    renderResults();
    loadStats(p);
    search.focus();
  }

  // ---------- results list ----------
  function renderResults() {
    const list = $("#results");
    if (!state.player) $("#playerStats").classList.add("hidden");
    if (state.player) return renderPlayer(list);
    let shown;
    if (state.filters.length) shown = cards.filter((c) => inSport(c) && cardMatches(c, state.filters)).sort((a, b) => a.order - b.order);
    else shown = byRarity.filter((c) => inSport(c) && c.best).slice(0, 40);
    $("#resultsTitle").textContent = state.filters.length ? "Results" : "Toughest Pulls";
    $("#resultsCount").textContent = state.filters.length ? `${shown.length} card${shown.length === 1 ? "" : "s"}` : "";
    const note = state.guess ? `<li class="hint">Pick a player from the suggestions to see their actual cards. Below: odds for any one player.</li>` : "";
    list.innerHTML = note + shown.slice(0, 120).map((c) => `
      <li><button class="result ${c.id === state.cardId && state.entry == null ? "sel" : ""}" data-card="${c.id}">
        <span class="rarity ${rarityClass(c)}">${badge(c)}</span>
        <span class="r-main"><span class="r-title">${esc(c.parallel.name)}</span>
          <span class="r-sub">${esc(c.product.name)} · ${esc(c.subset.name)}</span></span>
        <span class="r-side">${c.best
          ? `<span class="r-val">${oneIn(1 / c.best.p)}</span><span class="r-odds">one player · ${esc(fmtShort(c.best.fmt))}</span>`
          : `<span class="r-val na">—</span><span class="r-odds">odds not published</span>`}</span>
      </button></li>`).join("");
    if (!shown.length) return;
    if (state.cardId === null || state.entry != null || !shown.some((c) => c.id === state.cardId)) {
      if (window.innerWidth > 900) showCard(shown[0].id, null);
    } else showCard(state.cardId, null);
  }

  // A player's actual checklist cards; each row opens that card with its parallels.
  function renderPlayer(list) {
    const p = state.player;
    if (state.yearFor !== p.id) { state.year = null; state.yearFor = p.id; }
    const seasons = [...new Set(p.entries.map((e) => e.product.season))];
    if (state.year && !seasons.includes(state.year)) state.year = null;
    const inYear = p.entries.filter((e) => !state.year || e.product.season === state.year);
    if (state.filters.length) return renderPlayerSearch(list, p, inYear, seasons);
    const entries = inYear;
    const yearRow = seasons.length > 1 ? `<li class="years" role="group" aria-label="Card year"><button class="yr ${state.year ? "" : "on"}" data-year="">All years</button>${seasons.map((y) => `<button class="yr ${state.year === y ? "on" : ""}" data-year="${esc(y)}">${esc(y)}</button>`).join("")}</li>` : "";
    $("#resultsTitle").textContent = p.name;
    $("#resultsCount").textContent = state.filters.length ? `${entries.length} of ${p.entries.length} cards` : `${p.entries.length} card${p.entries.length === 1 ? "" : "s"}`;
    let lastProduct = "";
    list.innerHTML = yearRow + (entries.length ? entries.map((e) => {
      const pars = subsetCards[e.key];
      const match = state.filters.length ? pars.filter((c) => cardMatches(c, state.filters)) : pars;
      const rarest = match.filter((c) => c.best).sort((a, b) => a.best.p - b.best.p)[0];
      const scarcest = rarest ? null : match.filter((c) => c.parallel.run).sort((a, b) => a.parallel.run - b.parallel.run)[0];
      const head = e.product.name !== lastProduct ? `<li class="group">${esc(e.product.name)}</li>` : "";
      lastProduct = e.product.name;
      const idx = p.entries.indexOf(e);
      return head + `<li><button class="result ${state.entry === idx ? "sel" : ""}" data-entry="${idx}">
        <span class="rarity ${e.subset.auto ? "r-auto" : "r-base"}">${e.subset.auto ? "AUTO" : "BASE"}</span>
        <span class="r-main"><span class="r-title">${e.code ? "#" + esc(e.code) + " " : ""}${esc(e.subset.name)}${e.rc ? ' <span class="rc">RC</span>' : ""}</span>
          <span class="r-sub">${state.filters.length ? esc(match.map((c) => c.parallel.name).slice(0, 3).join(", ")) + (match.length > 3 ? "…" : "") : pars.length + " parallels"}${e.combo ? " · multi-player card" : ""}</span></span>
        <span class="r-side">${rarest ? `<span class="r-val">${oneIn(1 / rarest.best.p)}</span><span class="r-odds">${esc(rarest.parallel.name)}</span>` : scarcest ? `<span class="r-val">${runLabel(scarcest.parallel.run)}</span><span class="r-odds">rarest: ${esc(scarcest.parallel.name)}</span>` : `<span class="r-val na">—</span><span class="r-odds">${e.product.historic ? "out of print" : "odds not published"}</span>`}</span>
      </button></li>`;
    }).join("") : `<li class="none">${esc(p.name)} has no cards matching “${esc(state.filters.join(" "))}”${state.year ? " in " + esc(state.year) : ""}. Remove the extra words to see all their cards.</li>`);
    if (!entries.length) return;
    if (state.entry === null || !entries.includes(p.entries[state.entry])) openEntry(p.entries.indexOf(entries[0]));
    else openEntry(state.entry, true);
  }

  // Player + set words ("doncic 2025 stadium club gold"): the closest-matching cards, every parallel and variation listed.
  function planSearch(p, entries, toks) {
    toks = toks.filter((t) => !STOP.has(t));
    let best = 0;
    const scored = entries.map((e) => {
      const pars = subsetCards[e.key];
      const setT = toks.filter((t) => bestIn(t, pars[0].setWords) >= 5);
      const parT = toks.filter((t) => !setT.includes(t) && pars.some((c) => bestIn(t, c.parWords) >= 5));
      const fit = setT.reduce((a, t) => a + bestIn(t, pars[0].setWords), 0) + parT.length * 6;
      const hits = setT.length + parT.length;
      if (hits > best) best = hits;
      return { e, pars, setT, parT, hits, fit };
    });
    const top = best ? scored.filter((x) => x.hits === best) : [];
    const maxFit = Math.max(0, ...top.map((x) => x.fit));
    const kept = top.filter((x) => x.fit >= maxFit - 4);
    for (const x of kept) {
      let rows = x.parT.length ? x.pars.filter((c) => x.parT.every((t) => bestIn(t, c.parWords) >= 5)) : x.pars;
      if (!rows.length) rows = x.pars.filter((c) => x.parT.some((t) => bestIn(t, c.parWords) >= 5));
      x.rows = rows;
    }
    const used = new Set(kept.flatMap((x) => [...x.setT, ...x.parT]));
    return { kept, missing: toks.filter((t) => !used.has(t)) };
  }
  function renderPlayerSearch(list, p, entries, seasons) {
    const { kept, missing } = planSearch(p, entries, state.filters);
    const yearRow = seasons.length > 1 ? `<li class="years" role="group" aria-label="Card year"><button class="yr ${state.year ? "" : "on"}" data-year="">All years</button>${seasons.map((y) => `<button class="yr ${state.year === y ? "on" : ""}" data-year="${esc(y)}">${esc(y)}</button>`).join("")}</li>` : "";
    const nRows = kept.reduce((a, x) => a + x.rows.length, 0);
    $("#resultsTitle").textContent = p.name;
    $("#resultsCount").textContent = `${kept.length} card${kept.length === 1 ? "" : "s"} · ${nRows} parallel${nRows === 1 ? "" : "s"} and variations`;
    if (!kept.length) {
      list.innerHTML = yearRow + `<li class="none">No ${esc(p.name)} card matches “${esc(state.filters.join(" "))}”${state.year ? " in " + esc(state.year) : ""}. PullCenter has ${esc(setsOf(p))}. Remove the extra words to see all their cards.</li>`;
      return;
    }
    const note = missing.length ? `<li class="hint">No ${esc(p.name)} card matches “${esc(missing.join(" "))}”. Showing the closest matches.</li>` : "";
    let lastProduct = "", html = "", shown = 0, first = null;
    for (const x of kept) {
      const e = x.e, idx = p.entries.indexOf(e);
      if (e.product.name !== lastProduct) html += `<li class="group">${esc(e.product.name)}</li>`;
      lastProduct = e.product.name;
      html += `<li class="subgroup">${e.code ? "#" + esc(e.code) + " " : ""}${esc(e.subset.name)}${e.rc ? ' <span class="rc">RC</span>' : ""}${e.subset.variation ? ' <span class="var-tag">VARIATION</span>' : ""}${e.combo ? " · multi-player card" : ""}</li>`;
      for (const c of x.rows) {
        if (shown++ >= 250) break;
        if (!first) first = { c, idx };
        html += `<li><button class="result par-row" data-entry="${idx}" data-card="${c.id}">
          <span class="rarity ${rarityClass(c)}">${badge(c)}</span>
          <span class="r-main"><span class="r-title">${esc(c.parallel.name)}${c.parallel.run ? ` <span class="run">${runLabel(c.parallel.run)}</span>` : ""}</span>
            <span class="r-sub">${e.code ? "#" + esc(e.code) + " · " : ""}${esc(e.subset.name)}</span></span>
          <span class="r-side">${c.best ? `<span class="r-val">${oneIn(1 / c.best.p)}</span><span class="r-odds">this card · ${esc(fmtShort(c.best.fmt))}</span>`
            : c.parallel.run ? `<span class="r-val">${runLabel(c.parallel.run)}</span><span class="r-odds">${c.parallel.run === 1 ? "one of one" : c.parallel.run + " made"}</span>`
            : `<span class="r-val na">—</span><span class="r-odds">${e.product.historic ? "out of print" : "odds not published"}</span>`}</span>
        </button></li>`;
      }
    }
    list.innerHTML = yearRow + note + html;
    const cur = state.cardId != null && kept.find((x) => p.entries.indexOf(x.e) === state.entry && x.rows.some((c) => c.id === state.cardId));
    if (cur) showCard(state.cardId, state.entry);
    else if (first) showCard(first.c.id, first.idx);
  }

  $("#results").addEventListener("click", (e) => {
    const y = e.target.closest(".yr");
    if (y) { state.year = y.dataset.year || null; state.entry = null; renderResults(); return; }
    const b = e.target.closest(".result");
    if (!b) return;
    if (b.dataset.entry != null && b.dataset.card != null) showCard(+b.dataset.card, +b.dataset.entry);
    else if (b.dataset.entry != null) openEntry(+b.dataset.entry);
    else showCard(+b.dataset.card, null);
    if (window.innerWidth <= 900) $("#detail").scrollIntoView({ behavior: "smooth" });
  });

  // Open one of the player's cards on the parallel matching their words, else keep the current one, else the first.
  function openEntry(idx, keepParallel) {
    const e = state.player.entries[idx];
    const pars = subsetCards[e.key];
    let card = null;
    if (state.filters.length) card = pars.filter((c) => cardMatches(c, state.filters)).sort((a, b) => rarity(a) - rarity(b))[0];
    if (!card && keepParallel && state.cardId != null && cards[state.cardId].key === e.key) card = cards[state.cardId];
    showCard((card || pars[0]).id, idx);
  }

  // ---------- detail ----------
  function showCard(id, entryIdx) {
    state.cardId = id;
    state.entry = entryIdx;
    document.querySelectorAll(".result").forEach((b) =>
      b.classList.toggle("sel", b.dataset.entry != null && b.dataset.card != null ? +b.dataset.entry === entryIdx && +b.dataset.card === id : entryIdx != null ? +b.dataset.entry === entryIdx : +b.dataset.card === id));
    const c = cards[id];
    const entry = entryIdx != null ? state.player.entries[entryIdx] : null;
    const player = entry ? state.player.name : "";
    const who = player ? `${player}'s` : "one player's";

    const hero = `
      <div class="card-hero ${rarityClass(c)}">
        <div class="kicker">${esc(c.product.name)} · ${esc(c.subset.name)}${entry && entry.code ? " · #" + esc(entry.code) : ""}</div>
        <h2 class="card-title">${player ? esc(player) : esc(c.parallel.name)}</h2>
        <div class="card-par">${player ? esc(c.parallel.name) : "Any one player"} ${c.parallel.run ? `<span class="run">${runLabel(c.parallel.run)}</span>` : ""}${entry && entry.rc ? ' <span class="run rc-tag">RC</span>' : ""} <span class="team">${c.subset.checklist}-card checklist</span></div>
      </div>`;
    // Parallel picker for a specific card: every version of it, with this card's odds.
    const picker = entry ? `
      <h3 class="section">Pick a parallel</h3>
      <div class="pgrid">${subsetCards[c.key].map((pc) => `
        <button class="pchip ${pc.id === c.id ? "on" : ""}" data-pc="${pc.id}" title="${esc(pc.parallel.name)}">
          <span class="rarity ${rarityClass(pc)}">${badge(pc)}</span>
          <span class="pc-name">${esc(pc.parallel.name)}</span>
          <span class="pc-odds">${pc.best ? oneIn(1 / pc.best.p) : "—"}</span>
        </button>`).join("")}</div>` : "";
    const os = c.product.oddsSource;
    const link = (x) => `<a href="${x.url}" target="_blank" rel="noopener noreferrer">${esc(x.label)}</a>`;
    const sourceLine = os
      ? `<p class="source small">Odds and print runs: ${link(os)}. Checklist: ${link(c.product.source)}.</p>`
      : `<p class="source small">${c.best ? "Odds" : "Checklist"} source: ${link(c.product.source)}${c.best && !c.product.partialOdds ? " (manufacturer odds sheet)" : ""}</p>`;
    const ebay = `<div class="market"><a class="btn" href="${soldUrl(c, player)}" target="_blank" rel="noopener noreferrer">Recent sales on eBay ↗</a><span class="muted small">Market values coming soon.</span></div>`;

    if (!c.best) {
      $("#detail").innerHTML = hero + `
        <div class="verdict maybe"><span class="v-label">${c.product.historic ? "OUT OF PRINT" : "NO ODDS"}</span><span class="v-text">${esc(c.product.note || "Pack odds for this card haven't been published.")}</span></div>
        <div class="stats two">
          <div class="stat"><span class="s-label">Print run</span><span class="s-val">${c.parallel.run ? runLabel(c.parallel.run) : "Unnumbered"}</span><span class="s-note">copies of ${player ? "this card" : "each card"}</span></div>
          <div class="stat"><span class="s-label">Copies made</span><span class="s-val">${c.parallel.run ? (c.parallel.run * c.subset.checklist).toLocaleString("en-US") : "—"}</span><span class="s-note">across all ${c.subset.checklist} cards</span></div>
        </div>${factBox(c, player)}${picker}${ebay}${sourceLine}`;
      wirePicker(entryIdx);
      return;
    }

    const b = c.best;
    const ranked = [...c.stats].sort((x, y) => (x === b ? -1 : y === b ? 1 : (x.costToPull ?? Infinity) - (y.costToPull ?? Infinity) || y.p - x.p));
    const rows = ranked.map((s) => `
      <tr class="${s === b ? "best" : ""}">
        <td>${c.product.historic ? `<strong>${esc(s.fmt.name)}</strong>` : `<a class="shop" href="${shopUrl(c.product, s.fmt)}" target="_blank" rel="noopener noreferrer" title="Shop ${esc(c.product.name)} ${esc(s.fmt.name)} at Dave & Adam's"><strong>${esc(s.fmt.name)}</strong> <span class="shop-arrow">↗</span></a>`}${s === b ? `<span class="tag">${c.product.historic ? "BEST ODDS" : "BEST BUY"}</span>` : ""}<br><span class="muted">${s.fmt.packs ? s.fmt.packs + " packs" : "pack count n/a"} · ${s.fmt.price ? money(s.fmt.price) + " MSRP" : "price n/a"}</span></td>
        <td>${oneIn(1 / s.p)}</td>
        <td>${oneIn(1 / s.any)}</td>
        <td>${s.perBox != null ? pct(s.perBox) : "—"}</td>
        <td>${s.boxesFor50 != null ? big(Math.ceil(s.boxesFor50)) : "—"}</td>
        <td>${s.costToPull != null ? money(s.costToPull) : "—"}</td>
      </tr>`).join("");
    const bestWhy = b.costToPull != null ? "lowest average spend to pull it at MSRP" : b.perBox != null ? "best chance per box (MSRP not listed)" : "best per-pack odds";
    const label = player ? "This card" : "One player";

    $("#detail").innerHTML = hero + `
      <div class="stats">
        <div class="stat"><span class="s-label">${label} / pack</span><span class="s-val">${oneIn(1 / b.p)}</span><span class="s-note">${esc(b.fmt.name)}</span></div>
        <div class="stat"><span class="s-label">Chance / box</span><span class="s-val">${b.perBox != null ? pct(b.perBox) : "—"}</span><span class="s-note">${b.fmt.packs ? b.fmt.packs + " packs" : "n/a"}</span></div>
        <div class="stat"><span class="s-label">Any player / pack</span><span class="s-val">${oneIn(1 / b.any)}</span><span class="s-note">as printed</span></div>
        <div class="stat"><span class="s-label">Cost to pull</span><span class="s-val">${b.costToPull != null ? money(b.costToPull) : "—"}</span><span class="s-note">avg spend at MSRP</span></div>
      </div>
      <div class="verdict info"><span class="v-label">${c.product.historic ? "OUT OF PRINT" : "BEST BUY"}</span><span class="v-text">${c.product.historic ? `Best odds were in <strong>${esc(/Box$/.test(b.fmt.name) ? b.fmt.name + "es" : b.fmt.name + "s")}</strong>. This set is out of print, so sealed boxes only turn up on the secondary market.` : `<strong>${esc(b.fmt.name)}</strong>: ${bestWhy}.`}${entry && entry.combo ? " This is a multi-player card." : ""}</span></div>
      ${factBox(c, player)}${picker}
      <h3 class="section">${c.product.historic ? "Odds by box" : "What to buy"}</h3>
      <div class="table-wrap"><table class="odds">
        <thead><tr><th>Format</th><th>${label} / pack</th><th>Any player</th><th>Chance / box</th><th>Boxes for 50%</th><th>Cost to pull</th></tr></thead>
        <tbody>${rows}</tbody>
      </table></div>
      <p class="muted small shop-note">${c.product.historic ? "Out of print: no shop links. Singles still sell on eBay (button below)." : `Tap a box to shop it at <a href="https://www.dacardworld.com" target="_blank" rel="noopener noreferrer">Dave &amp; Adam's Card World</a>. Their prices may be above MSRP.`}</p>
      ${c.stats.some((s) => s.perBox != null) ? `
      <h3 class="section">If I open…</h3>
      <div class="calc">
        <input id="calcQty" type="number" min="1" max="1000" value="5" aria-label="Number of boxes">
        <select id="calcFmt" aria-label="Box format">${c.stats.filter((s) => s.perBox != null).map((s) => `<option value="${s.fmt.id}" ${s === b ? "selected" : ""}>${esc(/Box$/.test(s.fmt.name) ? s.fmt.name + "es" : s.fmt.name + "s")}</option>`).join("")}</select>
        <div class="calc-out" id="calcOut"></div>
      </div>` : ""}
      ${ebay}${sourceLine}`;
    wirePicker(entryIdx);

    if (!$("#calcQty")) return;
    const calc = () => {
      const n = Math.max(1, Math.min(1000, +$("#calcQty").value || 1));
      const s = c.stats.find((x) => x.fmt.id === $("#calcFmt").value);
      const chance = atLeastOne(s.p, n * s.fmt.packs);
      $("#calcOut").innerHTML = `<span class="big-pct">${pct(chance)}</span> chance to pull ${esc(who)} card${s.fmt.price ? ` · ${money(n * s.fmt.price)} at MSRP` : ""}`;
    };
    $("#calcQty").addEventListener("input", calc);
    $("#calcFmt").addEventListener("change", calc);
    calc();
  }
  function wirePicker(entryIdx) {
    document.querySelectorAll(".pchip").forEach((b) => b.addEventListener("click", () => {
      const y = window.scrollY;
      showCard(+b.dataset.pc, entryIdx);
      window.scrollTo(0, y);
    }));
  }

  // ---------- player stats (MLB Stats API) ----------
  // Real season stats for the player whose cards are shown: the years of
  // their cards, or every year. Minor league numbers for prospects.
  const API = "https://statsapi.mlb.com/api/v1";
  const statsCache = new Map();   // player key -> Promise of {person, mlb, career, milb} or null
  let statsMode = "card";         // "card" = only the card years, "all" = every year
  const seasonLabel = (p) => {
    const ss = [...new Set(p.entries.map((e) => e.product.season))].sort();
    return ss.length > 2 ? `${ss[0]}–${ss[ss.length - 1]}` : ss.join(" & ");
  };
  const cardYears = (p) => [...new Set(p.entries.map((e) => e.product.year || D.season))].sort();
  const getJSON = (url) => fetch(url).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); });

  // The MLB person for a checklist name: exact name first, then still active, then most recent debut.
  async function findPerson(p) {
    // Pro levels first (finds prospects); then any player, which finds retired legends.
    const look = async (name, levels) => (await getJSON(`${API}/people/search?names=${encodeURIComponent(name)}${levels ? "&sportIds=1,11,12,13,14,16" : ""}`)).people || [];
    let people = await look(p.name, true);
    if (!people.length) people = await look(p.name, false);
    const trimmed = p.name.replace(/\s+RC\w*$/, "");   // checklist tags like "RCup"
    if (!people.length && trimmed !== p.name) people = await look(trimmed, false);
    if (!people.length) return null;
    const exact = people.filter((x) => keyOf(x.fullName) === p.key || keyOf(x.fullName) === keyOf(trimmed));
    const pool = exact.length ? exact : people;
    return pool.sort((a, b) => (b.active - a.active) || String(b.mlbDebutDate || "").localeCompare(String(a.mlbDebutDate || "")))[0];
  }

  function fetchStats(p) {
    if (!statsCache.has(p.id)) {
      statsCache.set(p.id, (async () => {
        const found = await findPerson(p);
        if (!found) return null;
        const [pd, mlb, milb] = await Promise.all([
          getJSON(`${API}/people/${found.id}?hydrate=currentTeam`),
          getJSON(`${API}/people/${found.id}/stats?stats=yearByYear,career&group=hitting,pitching&sportId=1`),
          getJSON(`${API}/people/${found.id}/stats?stats=yearByYear&group=hitting,pitching&leagueListId=milb_all`),
        ]);
        const pick = (d, type, group) => (d.stats || []).find((x) => x.type.displayName === type && x.group.displayName === group)?.splits || [];
        const out = { person: pd.people[0], mlb: {}, career: {}, milb: {} };
        for (const g of ["hitting", "pitching"]) {
          out.mlb[g] = pick(mlb, "yearByYear", g);
          out.career[g] = pick(mlb, "career", g)[0] || null;
          out.milb[g] = pick(milb, "yearByYear", g).filter((sp) => sp.team);   // drop the combined "Minors" lines
        }
        return out;
      })().catch((err) => { statsCache.delete(p.id); throw err; }));
    }
    return statsCache.get(p.id);
  }

  const COLS = {
    hitting: [["G", "gamesPlayed"], ["PA", "plateAppearances"], ["H", "hits"], ["HR", "homeRuns"], ["RBI", "rbi"], ["SB", "stolenBases"],
      ["AVG", "avg"], ["OBP", "obp"], ["SLG", "slg"], ["OPS", "ops"]],
    pitching: [["G", "gamesPlayed"], ["GS", "gamesStarted"], ["W-L", (st) => `${st.wins ?? 0}-${st.losses ?? 0}`], ["SV", "saves"], ["IP", "inningsPitched"],
      ["SO", "strikeOuts"], ["BB", "baseOnBalls"], ["ERA", "era"], ["WHIP", "whip"]],
  };
  const cell = (st, f) => esc((typeof f === "function" ? f(st) : st[f]) ?? "—");

  function statTable(title, group, splits, { level = false, career = null } = {}) {
    if (!splits.length && !career) return "";
    const cols = COLS[group];
    const rows = splits.map((sp) => `<tr><td>${esc(sp.season)}</td><td>${esc(sp.team ? sp.team.abbreviation || sp.team.name : sp.numTeams ? sp.numTeams + " teams" : "2+ teams")}${level && sp.sport?.abbreviation ? ` <span class="lvl">${esc(sp.sport.abbreviation)}</span>` : ""}</td>${cols.map(([, f]) => `<td>${cell(sp.stat, f)}</td>`).join("")}</tr>`).join("");
    const total = career ? `<tr class="total"><td>Career</td><td>MLB</td>${cols.map(([, f]) => `<td>${cell(career.stat, f)}</td>`).join("")}</tr>` : "";
    return `<h3 class="section stat-title">${esc(title)}</h3>
      <div class="table-wrap"><table class="odds stat-table"><thead><tr><th>Year</th><th>Team</th>${cols.map(([h]) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows}${total}</tbody></table></div>`;
  }

  async function loadStats(p) {
    const box = $("#playerStats");
    box.classList.remove("hidden");
    box.innerHTML = `<div class="panel-head"><h2>${esc(p.name)} · Stats</h2></div><p class="muted small stat-msg">Loading stats…</p>`;
    let data;
    try { data = await (p.sport === "baseball" ? fetchStats(p) : fetchEspn(p)); }
    catch { if (state.player === p) box.innerHTML = `<div class="panel-head"><h2>${esc(p.name)} · Stats</h2></div><p class="muted small stat-msg">Couldn’t load stats right now. Check your connection and pick the player again.</p>`; return; }
    if (state.player !== p) return;   // they've moved on to someone else
    (p.sport === "baseball" ? renderStats : renderEspn)(p, data);
  }

  function renderStats(p, data) {
    const box = $("#playerStats");
    const years = cardYears(p);
    const yearLabel = seasonLabel(p);
    const head = `<div class="panel-head stats-head"><h2>${esc(p.name)} · Stats</h2>
      <div class="seg" role="group" aria-label="Which years">
        <button class="${statsMode === "card" ? "on" : ""}" data-mode="card">${esc(yearLabel)} <small>card ${years.length > 1 ? "years" : "year"}</small></button>
        <button class="${statsMode === "all" ? "on" : ""}" data-mode="all">All years</button>
      </div></div>`;
    if (!data) {
      box.innerHTML = head + `<p class="muted small stat-msg">No MLB or minor league record found for ${esc(p.name)}.</p>`;
      wireSeg(p, data);
      return;
    }
    const pr = data.person;
    const pos = pr.primaryPosition?.abbreviation;
    const bio = [pos === "TWP" ? "Two-way player" : pr.primaryPosition?.name, pr.currentTeam?.name, pr.currentAge ? `Age ${pr.currentAge}` : "",
      pr.batSide && pr.pitchHand ? `B/T ${pr.batSide.code}/${pr.pitchHand.code}` : "", pr.mlbDebutDate ? `MLB debut ${pr.mlbDebutDate.slice(0, 4)}` : "Not yet in the majors"]
      .filter(Boolean).map(esc).join(" · ");
    // Pitchers lead with pitching; everyone else with hitting. Show a group only if it has numbers.
    const groups = pos === "P" ? ["pitching", "hitting"] : ["hitting", "pitching"];
    const inYears = (sp) => statsMode === "all" || years.includes(+sp.season);
    let html = "";
    for (const g of groups) {
      const mlb = data.mlb[g].filter(inYears), milb = data.milb[g].filter(inYears);
      if (g === "hitting" && pos === "P" && !mlb.length) continue;          // pitchers' rare at-bats
      if (g === "pitching" && pos !== "P" && pos !== "TWP" && !mlb.length) continue;   // position players pitching mop-up
      const label = g === "hitting" ? "Batting" : "Pitching";
      html += statTable(`MLB ${label}`, g, mlb, { career: statsMode === "all" ? data.career[g] : null });
      html += statTable(`Minor League ${label}`, g, milb, { level: true });
    }
    const none = statsMode === "card"
      ? `No games in ${esc(yearLabel)}${data.mlb.hitting.length || data.mlb.pitching.length || data.milb.hitting.length || data.milb.pitching.length ? ". Switch to All years to see the rest of the record." : "."}`
      : "No games on record yet.";
    box.innerHTML = head + `<p class="bio">${bio}</p>` + (html || `<p class="muted small stat-msg">${none}</p>`) +
      `<p class="source small">Stats: MLB Stats API (© MLB Advanced Media), regular season.</p>`;
    wireSeg(p, data);
  }
  function wireSeg(p, data) {
    $("#playerStats").querySelectorAll(".seg button").forEach((b) => b.addEventListener("click", () => {
      statsMode = b.dataset.mode;
      (p.sport === "baseball" ? renderStats : renderEspn)(p, data);
    }));
  }

  // ---------- NBA / NFL / NHL / MLS stats (ESPN's public API) ----------
  const ESPN = "https://site.web.api.espn.com/apis";
  const ESPN_LEAGUE = { basketball: "nba", football: "nfl", hockey: "nhl", soccer: "usa.1", europe: null };
  const ESPN_SPORT = (s) => (s === "europe" ? "soccer" : s);
  const SOCCER_LEAGUES = { "usa.1": "MLS", "eng.1": "Premier League", "esp.1": "LaLiga", "ger.1": "Bundesliga", "ita.1": "Serie A", "fra.1": "Ligue 1", "por.1": "Primeira Liga", "ned.1": "Eredivisie", "sco.1": "Scottish Premiership", "ksa.1": "Saudi Pro League", "tur.1": "Süper Lig", "bel.1": "Belgian Pro League" };
  const https = (u) => u.replace(/^http:/, "https:");
  async function fetchEspn(p) {
    const sp = ESPN_SPORT(p.sport);
    let league = ESPN_LEAGUE[p.sport];
    const found = await getJSON(`${ESPN}/search/v2?query=${encodeURIComponent(p.name)}&limit=10&type=player`);
    const hits = (found.results || []).flatMap((r) => r.contents || []).filter((c) => c.sport === sp);
    const exact = hits.filter((c) => keyOf(c.displayName || "") === p.key);
    const pool = exact.length ? exact : hits;
    const hit = pool.find((c) => league && c.defaultLeagueSlug === league) || pool[0];
    const id = hit && (/a:(\d+)/.exec(hit.uid || "") || [])[1];
    if (!id) return null;
    if (!league) league = hit.defaultLeagueSlug || "eng.1";
    const base = `${ESPN}/common/v3/sports/${sp}/${league}/athletes/${id}`;
    const ath = (await getJSON(base)).athlete || {};
    let tables = [];
    if (sp === "soccer") {
      // Soccer: one request per season from each league's season log. MLS players: MLS only.
      // European players: their current league plus the big five, so a move doesn't hide past seasons.
      const keeper = (ath.position?.abbreviation || "") === "G";
      const cols = keeper ? [["GP", "appearances"], ["GS", "starts"], ["MIN", "minutes"], ["SV", "saves"], ["GA", "goalsConceded"], ["CS", "cleanSheet"]]
        : [["GP", "appearances"], ["GS", "starts"], ["MIN", "minutes"], ["G", "totalGoals"], ["A", "goalAssists"], ["SH", "totalShots"], ["SOG", "shotsOnTarget"], ["YC", "yellowCards"]];
      const leagues = p.sport === "europe" ? [...new Set([league, "eng.1", "esp.1", "ita.1", "ger.1", "fra.1"])] : [league];
      const perLeague = await Promise.all(leagues.map(async (lg) => {
        const log = await getJSON(`https://sports.core.api.espn.com/v2/sports/soccer/leagues/${lg}/athletes/${id}/statisticslog`).catch(() => ({ entries: [] }));
        const seasons = (await Promise.all((log.entries || []).map(async (en) => {
          const tot = (en.statistics || []).find((x) => x.type === "total");
          if (!tot) return null;
          const st = await getJSON(https(tot.statistics.$ref)).catch(() => null);
          if (!st) return null;
          const v = {};
          for (const c of st.splits?.categories || []) for (const x of c.stats) v[x.name] = x.value;
          return { year: +(/seasons\/(\d{4})/.exec(en.season.$ref) || [])[1], v };
        }))).filter((x) => x && x.v.appearances);
        return { lg, seasons };
      }));
      tables = perLeague.filter((x) => x.seasons.length).map(({ lg, seasons }) => {
        const lname = SOCCER_LEAGUES[lg] || lg, split = lg !== "usa.1";
        const rows = seasons.sort((a, b) => a.year - b.year).map((x) => ({ year: x.year, label: split ? `${x.year}-${String((x.year + 1) % 100).padStart(2, "0")}` : String(x.year), team: lname, stats: cols.map(([, k]) => x.v[k] == null ? "—" : Math.round(x.v[k]).toLocaleString("en-US")) }));
        const total = cols.map(([, k]) => Math.round(seasons.reduce((t, x) => t + (x.v[k] || 0), 0)).toLocaleString("en-US"));
        return { title: split ? lname : "MLS regular season", careerLabel: lname, labels: cols.map(([h]) => h), rows, total, first: Math.min(...seasons.map((x) => x.year)) };
      }).sort((a, b) => a.first - b.first);
    } else {
      const d = await getJSON(`${base}/stats`).catch(() => ({ categories: [] }));
      const cats = d.categories || [];
      const pickCats = p.sport === "basketball" ? cats.filter((c) => c.name === "averages") : p.sport === "hockey" ? cats.slice(0, 1) : cats;
      const maxCols = 12;
      tables = pickCats.map((c) => ({
        title: (p.sport === "football" ? c.displayName : p.sport === "basketball" ? "NBA per game" : "NHL regular season"),
        labels: c.labels.slice(0, maxCols),
        rows: (c.statistics || []).map((r) => ({ year: r.season?.year, label: r.season?.displayName || String(r.season?.year), team: (r.teamSlug || "").split("-").map((w) => w[0]?.toUpperCase() + w.slice(1)).join(" "), stats: r.stats.slice(0, maxCols) })),
        total: c.totals ? c.totals.slice(0, maxCols) : null,
        // NFL: skip categories where every number is zero (a QB's defense line, say)
        empty: (c.statistics || []).every((r) => r.stats.every((v) => /^[-0.,%: ]*$/.test(String(v)))),
      })).filter((t) => !t.empty);
    }
    return { ath, tables };
  }

  function renderEspn(p, data) {
    const box = $("#playerStats");
    const years = cardYears(p);
    const yearLabel = seasonLabel(p);
    const head = `<div class="panel-head stats-head"><h2>${esc(p.name)} · Stats</h2>
      <div class="seg" role="group" aria-label="Which seasons">
        <button class="${statsMode === "card" ? "on" : ""}" data-mode="card">${esc(yearLabel)} <small>card ${years.length > 1 ? "seasons" : "season"}</small></button>
        <button class="${statsMode === "all" ? "on" : ""}" data-mode="all">All years</button>
      </div></div>`;
    if (!data) {
      box.innerHTML = head + `<p class="muted small stat-msg">No ${esc(LEAGUE[p.sport])} record found for ${esc(p.name)}.</p>`;
      return wireSeg(p, data);
    }
    const a = data.ath;
    const bio = [a.position?.displayName, a.team?.displayName, a.age ? `Age ${a.age}` : "", a.displayDraft ? `Drafted ${a.displayDraft}` : ""].filter(Boolean).map(esc).join(" · ");
    const inYears = (r) => statsMode === "all" || years.includes(r.year);
    let html = "", any = false;
    for (const t of data.tables) {
      const rows = t.rows.filter(inYears);
      if (rows.length) any = true;
      if (!rows.length && !(statsMode === "all" && t.total)) continue;
      html += `<h3 class="section stat-title">${esc(t.title)}</h3>
        <div class="table-wrap"><table class="odds stat-table"><thead><tr><th>Season</th><th>Team</th>${t.labels.map((l) => `<th>${esc(l)}</th>`).join("")}</tr></thead><tbody>
        ${rows.map((r) => `<tr><td>${esc(r.label)}</td><td>${esc(r.team)}</td>${r.stats.map((v) => `<td>${esc(v)}</td>`).join("")}</tr>`).join("")}
        ${statsMode === "all" && t.total ? `<tr class="total"><td>Career</td><td>${esc(t.careerLabel || LEAGUE[p.sport])}</td>${t.total.map((v) => `<td>${esc(v)}</td>`).join("")}${"<td></td>".repeat(Math.max(0, t.labels.length - t.total.length))}</tr>` : ""}
        </tbody></table></div>`;
    }
    const hasAny = data.tables.some((t) => t.rows.length);
    const none = statsMode === "card"
      ? `No ${esc(LEAGUE[p.sport])} games in ${esc(yearLabel)}${hasAny ? ". Switch to All years to see the rest of the record." : "."}`
      : `No ${esc(LEAGUE[p.sport])} games on record yet.`;
    box.innerHTML = head + `<p class="bio">${bio}</p>` + (any || (statsMode === "all" && html) ? html : `<p class="muted small stat-msg">${none}</p>`) +
      `<p class="source small">Stats: ESPN, regular season.</p>`;
    wireSeg(p, data);
  }

  // ---------- rip a pack ----------
  const ripProduct = $("#ripProduct"), ripFormat = $("#ripFormat"), ripQty = $("#ripQty");
  const ripProducts = () => sportProducts().filter((p) => p.oddsPublished !== false && !p.partialOdds);
  function fillProducts() {
    const list = ripProducts();
    ripProduct.innerHTML = list.map((p) => `<option value="${p.id}">${esc(p.name)}</option>`).join("");
    $("#view-rip .controls").classList.toggle("hidden", !list.length);
  }
  function fillFormats() {
    if (!products[ripProduct.value]) return;
    const p = products[ripProduct.value];
    ripFormat.innerHTML = p.formats.filter((f) => f.packs).map((f) => `<option value="${f.id}">${esc(f.name)} — ${f.packs} packs${f.price ? ", " + money(f.price) : ""}</option>`).join("");
  }
  function renderRip() {
    const p = products[ripProduct.value];
    if (!p) {
      $("#ripSummary").innerHTML = "";
      $("#ripTables").innerHTML = `<p class="muted">No ${esc(LEAGUE[sport])} product has a full odds sheet yet, so there's nothing to simulate. ${esc(sportProducts().map((x) => x.note).filter(Boolean)[0] || "")}</p>`;
      return;
    }
    const f = p.formats.find((x) => x.id === ripFormat.value);
    const boxes = Math.max(1, Math.min(500, +ripQty.value || 1));
    const packs = boxes * f.packs;
    let noneNumbered = 1, noneAuto = 1, noneOne = 1;
    const tables = p.subsets.map((s) => {
      const rows = s.parallels.map((par) => {
        const o = par.odds && par.odds[f.id];
        if (!o) return "";
        const pa = Math.min(1, 1 / o), miss = Math.pow(1 - pa, packs), exp = pa * packs;
        if (par.run) noneNumbered *= miss;
        if (s.auto) noneAuto *= miss;
        if (par.run === 1) noneOne *= miss;
        return `<tr><td><strong>${esc(par.name)}</strong></td><td>${runLabel(par.run) || "—"}</td><td>${oneIn(o)}</td><td>${pct(1 - miss)}</td><td>${exp >= 10 ? Math.round(exp) : exp.toFixed(exp >= 1 ? 1 : 2)}</td></tr>`;
      }).join("");
      if (!rows) return "";
      return `<h3 class="section">${esc(s.name)} <span class="muted">· ${s.checklist}-card checklist</span></h3>
        <div class="table-wrap"><table class="odds"><thead><tr><th>Parallel</th><th>Numbered</th><th>Odds / pack (any player)</th><th>Chance in ${big(packs)} packs</th><th>Expected #</th></tr></thead><tbody>${rows}</tbody></table></div>`;
    }).join("");
    $("#ripTables").innerHTML = tables + `<p class="source small">Odds source: <a href="${p.source.url}" target="_blank" rel="noopener noreferrer">${esc(p.source.label)}</a>. Autograph chances cover the main auto sets listed here, not every auto in the product.</p>`;
    // Treats each parallel as independent: a close approximation for rare cards.
    $("#ripSummary").innerHTML = [
      ["Packs", big(packs)], ["Spend (MSRP)", f.price ? money(boxes * f.price) : "n/a"],
      ["Any numbered card", pct(1 - noneNumbered)], ["Any listed auto", pct(1 - noneAuto)], ["Any 1/1", pct(1 - noneOne)],
    ].map(([l, v]) => `<div class="score"><span class="s-label">${l}</span><span class="s-val">${v}</span></div>`).join("");
  }
  ripProduct.addEventListener("change", () => { fillFormats(); renderRip(); });
  ripFormat.addEventListener("change", renderRip);
  ripQty.addEventListener("input", renderRip);
  // ---------- switching sports ----------
  const listNames = (a) => a.length > 1 ? a.slice(0, -1).join(", ") + " and " + a[a.length - 1] : a[0] || "";
  function setSport(id, first) {
    sport = id;
    localStorage.setItem("pc-sport", id);
    if (!first) {
      state.player = null; state.filters = []; state.entry = null; state.cardId = null; state.guess = "";
      search.value = "";
      closeSuggest();
      $("#detail").innerHTML = `<div class="empty">Pick a card to see pull odds and what to buy.</div>`;
    }
    const prods = sportProducts();
    const current = [...new Set(prods.filter((p) => !p.historic).map((p) => p.name.replace(/^\d{4}(-\d{2})? /, "")))];
    const past = prods.some((p) => p.historic) ? ` (plus past years back to ${Math.min(...prods.filter((p) => p.historic).map((p) => p.season.slice(0, 4)))})` : "";
    $("#dek").textContent = `Start typing a player. Pick them from the suggestions to see every card they have in ${listNames(current)}${past}, the odds of each parallel, and which box gives you the best shot.`;
    search.placeholder = { baseball: "Player, set or parallel: “skenes 2026 chrome gold”, “crow arm bowman”", basketball: "Player, set or parallel: “doncic 2025 stadium club”, “flagg chrome gold”",
      football: "Player or parallel: “jeanty”, “cam ward”, “rookie auto”", soccer: "Player or parallel: “messi”, “denkey”, “superfractor”", hockey: "Player or parallel: “demidov”, “parekh”, “clear cut”", europe: "Player or parallel: “yamal”, “salah”, “superfractor”" }[id];
    renderSportNav(); renderTicker(); renderChips();
    fillProducts(); fillFormats(); renderRip();
    const all = cards.filter(inSport), people = playerList.filter((p) => p.sport === id);
    $("#dataUpdated").textContent = `Data last updated ${D.updated}. ${LEAGUE[id]}: ${people.length.toLocaleString("en-US")} players and ${all.length} card types across ${prods.length} product${prods.length === 1 ? "" : "s"}.`;
    renderResults();
  }
  setSport(sport, true);
})();
