(() => {
  "use strict";
  const D = window.CARD_DATA;
  const $ = (s) => document.querySelector(s);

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
  const fmtShort = (f) => f.name.replace(" Box", "").toLowerCase();

  // ---------- odds math ----------
  // Printed odds are for ANY player's version. One specific player = divide by checklist.
  const pAny = (card, fmt) => {
    const o = card.parallel.odds && card.parallel.odds[fmt.id];
    return o ? Math.min(1, 1 / o) : 0;
  };
  const atLeastOne = (p, n) => 1 - Math.pow(1 - p, n);

  function formatStats(card, fmt) {
    const any = pAny(card, fmt);
    if (!any) return null;
    const p = any / card.subset.checklist;
    const s = { fmt, any, p, perBox: null, costToPull: null, boxesFor50: null };
    if (fmt.packs) {
      s.perBox = atLeastOne(p, fmt.packs);
      s.boxesFor50 = Math.log(0.5) / Math.log(1 - s.perBox);
      if (fmt.price) s.costToPull = fmt.price / (p * fmt.packs);
    }
    return s;
  }
  // Best buy: lowest cost to pull when prices are known, else best chance per box, else best per-pack odds.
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
  D.products.forEach((product, pi) => {
    product.subsets.forEach((subset) => {
      subset.parallels.forEach((parallel, ri) => {
        const card = { id: cards.length, order: pi * 1000 + ri, product, subset, parallel };
        card.stats = product.formats.map((f) => formatStats(card, f)).filter(Boolean);
        card.best = pickBest(card.stats);
        card.words = norm([product.name, product.short, subset.name, parallel.name, runLabel(parallel.run),
          subset.auto ? "auto autograph autos" : "", parallel.run ? "numbered" : "", product.id.startsWith("ts1") ? "s1 series flagship" : ""]
          .join(" ")).split(/[\s·]+/).filter(Boolean);
        cards.push(card);
      });
    });
  });
  const vocab = new Set(cards.flatMap((c) => c.words));
  const vocabList = [...vocab];
  const isCardWord = (t) => vocabList.some((w) => w.startsWith(t));
  const rarity = (c) => (c.best ? c.best.p : 1 + 1 / (c.parallel.run || 1e4)); // no-odds cards sort last
  const byRarity = [...cards].sort((a, b) => rarity(a) - rarity(b));

  const rarityClass = (c) => {
    const r = c.parallel.run;
    if (r === 1) return "r-one";
    if (r && r <= 10) return "r-ultra";
    if (r && r <= 50) return "r-rare";
    if (r) return "r-num";
    return c.subset.auto ? "r-auto" : "r-base";
  };
  const badge = (c) => c.parallel.run ? runLabel(c.parallel.run) : c.subset.auto ? "AUTO" : "PAR";
  const soldUrl = (c, player) => "https://www.ebay.com/sch/i.html?LH_Sold=1&LH_Complete=1&_nkw=" +
    encodeURIComponent(`${c.product.name} ${player || ""} ${c.parallel.name} ${runLabel(c.parallel.run)}`.replace(/\s+/g, " ").trim());

  // ---------- header / ticker ----------
  $("#sportNav").innerHTML = D.sports.map((s) =>
    `<button class="sport ${s.active ? "active" : ""}" ${s.active ? "" : "disabled title='Coming soon'"}>${esc(s.name)}${s.active ? "" : "<small>SOON</small>"}</button>`).join("");

  const tickerHtml = cards.filter((c) => c.best && (c.parallel.run === 1 || /^(Rookie Auto|Autograph|Gold Refractor|Gold Rainbow Foil)$/.test(c.parallel.name))).map((c) =>
    `<span class="tick"><b>${esc(c.product.short.toUpperCase())}</b> ${esc(c.parallel.name)} ${runLabel(c.parallel.run)} · any player <em>${oneIn(1 / c.best.any)} ${esc(fmtShort(c.best.fmt))} packs</em></span>`).join("");
  $("#ticker").innerHTML = tickerHtml + tickerHtml;

  // ---------- tabs ----------
  document.querySelectorAll(".subnav-tab").forEach((tab) => tab.addEventListener("click", () => {
    document.querySelectorAll(".subnav-tab").forEach((t) => t.classList.toggle("active", t === tab));
    document.querySelectorAll(".view").forEach((v) => v.classList.toggle("hidden", v.id !== "view-" + tab.dataset.view));
  }));

  // ---------- find a card ----------
  const chips = ["Ohtani SuperFractor", "Judge Gold Refractor", "Chrome rookie auto", "Series 1 FoilFractor", "Update red auto", "Prizm Black Finite"];
  $("#chips").innerHTML = chips.map((c) => `<button class="chip">${esc(c)}</button>`).join("");
  $("#chips").addEventListener("click", (e) => {
    if (!e.target.classList.contains("chip")) return;
    $("#search").value = e.target.textContent;
    runSearch();
  });

  // Words that match card/set vocabulary filter cards; anything else is treated as the player's name.
  function parseQuery(q) {
    const raw = q.trim().split(/\s+/).filter(Boolean);
    const filters = [], name = [];
    raw.forEach((t) => (isCardWord(norm(t)) ? filters : name).push(t));
    return { filters: filters.map(norm), player: name.join(" ") };
  }
  function search(q) {
    const { filters, player } = parseQuery(q);
    let list;
    if (!filters.length) list = player ? byRarity : byRarity.filter((c) => c.best).slice(0, 40);
    else list = cards.filter((c) => filters.every((t) => c.words.some((w) => w.startsWith(t)))).sort((a, b) => a.order - b.order);
    return { list, player };
  }

  let selectedId = null, currentPlayer = "";
  function runSearch() {
    const q = $("#search").value;
    const { list, player } = search(q);
    currentPlayer = player;
    $("#resultsTitle").textContent = q.trim() ? (player ? `${player}: cards` : "Results") : "Toughest Pulls";
    $("#resultsCount").textContent = q.trim() ? `${list.length} card${list.length === 1 ? "" : "s"}` : "";
    const shown = list.slice(0, 120);
    $("#results").innerHTML = shown.length ? shown.map((c) => `
      <li><button class="result ${c.id === selectedId ? "sel" : ""}" data-id="${c.id}">
        <span class="rarity ${rarityClass(c)}">${badge(c)}</span>
        <span class="r-main"><span class="r-title">${esc(c.parallel.name)}</span>
          <span class="r-sub">${esc(c.product.name)} · ${esc(c.subset.name)}</span></span>
        <span class="r-side">${c.best
          ? `<span class="r-val">${oneIn(1 / c.best.p)}</span><span class="r-odds">${player ? "this player" : "one player"} · ${esc(fmtShort(c.best.fmt))}</span>`
          : `<span class="r-val na">—</span><span class="r-odds">odds not published</span>`}</span>
      </button></li>`).join("") : `<li class="none">No cards match. Try a set (Chrome, Series 1, Prizm), a color or “auto”.</li>`;
    if (list.length && (selectedId === null || !list.some((c) => c.id === selectedId)) && window.innerWidth > 900) showCard(list[0].id);
    else if (selectedId !== null) showCard(selectedId);
  }
  $("#search").addEventListener("input", runSearch);
  $("#results").addEventListener("click", (e) => {
    const b = e.target.closest(".result");
    if (!b) return;
    showCard(+b.dataset.id);
    if (window.innerWidth <= 900) $("#detail").scrollIntoView({ behavior: "smooth" });
  });

  function showCard(id) {
    selectedId = id;
    document.querySelectorAll(".result").forEach((b) => b.classList.toggle("sel", +b.dataset.id === id));
    const c = cards[id], player = currentPlayer, who = player ? `${player}'s` : "one player's";
    const hero = `
      <div class="card-hero ${rarityClass(c)}">
        <div class="kicker">${esc(c.product.name)} · ${esc(c.subset.name)}</div>
        <h2 class="card-title">${player ? esc(player) : esc(c.parallel.name)}</h2>
        <div class="card-par">${player ? esc(c.parallel.name) : "Any one player"} ${c.parallel.run ? `<span class="run">${runLabel(c.parallel.run)}</span>` : ""} <span class="team">${c.subset.checklist}-card checklist</span></div>
      </div>`;
    const sourceLine = `<p class="source small">${c.best ? "Odds" : "Checklist"} source: <a href="${c.product.source.url}" target="_blank" rel="noopener noreferrer">${esc(c.product.source.label)}</a>${c.best ? " (manufacturer odds sheet)" : ""}</p>`;

    if (!c.best) {
      $("#detail").innerHTML = hero + `
        <div class="verdict maybe"><span class="v-label">NO ODDS</span><span class="v-text">${esc(c.product.note || "Pack odds for this card haven't been published.")}</span></div>
        <div class="stats two">
          <div class="stat"><span class="s-label">Print run</span><span class="s-val">${c.parallel.run ? runLabel(c.parallel.run) : "Unnumbered"}</span><span class="s-note">copies of each card</span></div>
          <div class="stat"><span class="s-label">Copies made</span><span class="s-val">${c.parallel.run ? (c.parallel.run * c.subset.checklist).toLocaleString("en-US") : "—"}</span><span class="s-note">across all ${c.subset.checklist} players</span></div>
        </div>
        <div class="market"><a class="btn" href="${soldUrl(c, player)}" target="_blank" rel="noopener noreferrer">Recent sales on eBay ↗</a></div>
        ${sourceLine}`;
      return;
    }

    const b = c.best;
    const ranked = [...c.stats].sort((x, y) => (x === b ? -1 : y === b ? 1 : (x.costToPull ?? Infinity) - (y.costToPull ?? Infinity) || y.p - x.p));
    const rows = ranked.map((s) => `
      <tr class="${s === b ? "best" : ""}">
        <td><strong>${esc(s.fmt.name)}</strong>${s === b ? '<span class="tag">BEST BUY</span>' : ""}<br><span class="muted">${s.fmt.packs ? s.fmt.packs + " packs" : "pack count n/a"} · ${s.fmt.price ? money(s.fmt.price) + " MSRP" : "price n/a"}</span></td>
        <td>${oneIn(1 / s.p)}</td>
        <td>${oneIn(1 / s.any)}</td>
        <td>${s.perBox != null ? pct(s.perBox) : "—"}</td>
        <td>${s.boxesFor50 != null ? big(Math.ceil(s.boxesFor50)) : "—"}</td>
        <td>${s.costToPull != null ? money(s.costToPull) : "—"}</td>
      </tr>`).join("");
    const bestWhy = b.costToPull != null ? "lowest average spend to pull it at MSRP" : b.perBox != null ? "best chance per box (MSRP not listed)" : "best per-pack odds";

    $("#detail").innerHTML = hero + `
      <div class="stats">
        <div class="stat"><span class="s-label">${player ? "This card" : "One player"} / pack</span><span class="s-val">${oneIn(1 / b.p)}</span><span class="s-note">${esc(b.fmt.name)}</span></div>
        <div class="stat"><span class="s-label">Chance / box</span><span class="s-val">${b.perBox != null ? pct(b.perBox) : "—"}</span><span class="s-note">${b.fmt.packs ? b.fmt.packs + " packs" : "n/a"}</span></div>
        <div class="stat"><span class="s-label">Any player / pack</span><span class="s-val">${oneIn(1 / b.any)}</span><span class="s-note">as printed</span></div>
        <div class="stat"><span class="s-label">Cost to pull</span><span class="s-val">${b.costToPull != null ? money(b.costToPull) : "—"}</span><span class="s-note">avg spend at MSRP</span></div>
      </div>
      <div class="verdict info"><span class="v-label">BEST BUY</span><span class="v-text"><strong>${esc(b.fmt.name)}</strong>: ${bestWhy}.${player ? ` Assumes ${esc(player)} is on the ${c.subset.checklist}-card ${esc(c.subset.name)} checklist with one card.` : ""}</span></div>
      <h3 class="section">What to buy</h3>
      <div class="table-wrap"><table class="odds">
        <thead><tr><th>Format</th><th>${player ? "This card" : "One player"} / pack</th><th>Any player</th><th>Chance / box</th><th>Boxes for 50%</th><th>Cost to pull</th></tr></thead>
        <tbody>${rows}</tbody>
      </table></div>
      ${c.stats.some((s) => s.perBox != null) ? `
      <h3 class="section">If I open…</h3>
      <div class="calc">
        <input id="calcQty" type="number" min="1" max="1000" value="5" aria-label="Number of boxes">
        <select id="calcFmt" aria-label="Box format">${c.stats.filter((s) => s.perBox != null).map((s) => `<option value="${s.fmt.id}" ${s === b ? "selected" : ""}>${esc(s.fmt.name)}es</option>`).join("")}</select>
        <div class="calc-out" id="calcOut"></div>
      </div>` : ""}
      <div class="market">
        <a class="btn" href="${soldUrl(c, player)}" target="_blank" rel="noopener noreferrer">Recent sales on eBay ↗</a>
        <span class="muted small">Market values coming soon.</span>
      </div>
      ${sourceLine}`;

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

  // ---------- rip a pack ----------
  const ripProduct = $("#ripProduct"), ripFormat = $("#ripFormat"), ripQty = $("#ripQty");
  const ripProducts = D.products.filter((p) => p.oddsPublished !== false);
  ripProduct.innerHTML = ripProducts.map((p) => `<option value="${p.id}">${esc(p.name)}</option>`).join("");
  const boxFormats = (p) => p.formats.filter((f) => f.packs);
  function fillFormats() {
    const p = D.products.find((x) => x.id === ripProduct.value);
    ripFormat.innerHTML = boxFormats(p).map((f) => `<option value="${f.id}">${esc(f.name)} — ${f.packs} packs${f.price ? ", " + money(f.price) : ""}</option>`).join("");
  }
  function renderRip() {
    const p = D.products.find((x) => x.id === ripProduct.value);
    const f = p.formats.find((x) => x.id === ripFormat.value);
    const boxes = Math.max(1, Math.min(500, +ripQty.value || 1));
    const packs = boxes * f.packs;
    let noneNumbered = 1, noneAuto = 1, noneOne = 1;
    const tables = p.subsets.map((s) => {
      const rows = s.parallels.map((par) => {
        const o = par.odds && par.odds[f.id];
        if (!o) return "";
        const pa = Math.min(1, 1 / o);
        const miss = Math.pow(1 - pa, packs);
        if (par.run) noneNumbered *= miss;
        if (s.auto) noneAuto *= miss;
        if (par.run === 1) noneOne *= miss;
        const exp = pa * packs;
        return `<tr><td><strong>${esc(par.name)}</strong></td><td>${runLabel(par.run) || "—"}</td><td>${oneIn(o)}</td><td>${pct(1 - miss)}</td><td>${exp >= 10 ? Math.round(exp) : exp.toFixed(exp >= 1 ? 1 : 2)}</td></tr>`;
      }).join("");
      if (!rows) return "";
      return `<h3 class="section">${esc(s.name)} <span class="muted">· ${s.checklist}-card checklist</span></h3>
        <div class="table-wrap"><table class="odds"><thead><tr><th>Parallel</th><th>Numbered</th><th>Odds / pack (any player)</th><th>Chance in ${big(packs)} packs</th><th>Expected #</th></tr></thead><tbody>${rows}</tbody></table></div>`;
    }).join("");
    $("#ripTables").innerHTML = tables + `<p class="source small">Odds source: <a href="${p.source.url}" target="_blank" rel="noopener noreferrer">${esc(p.source.label)}</a>. Autograph chances cover the main auto sets listed here, not every auto in the product.</p>`;
    // These treat each parallel as independent, which is a close approximation for rare cards.
    $("#ripSummary").innerHTML = [
      ["Packs", big(packs)], ["Spend (MSRP)", f.price ? money(boxes * f.price) : "n/a"],
      ["Any numbered card", pct(1 - noneNumbered)], ["Any listed auto", pct(1 - noneAuto)], ["Any 1/1", pct(1 - noneOne)],
    ].map(([l, v]) => `<div class="score"><span class="s-label">${l}</span><span class="s-val">${v}</span></div>`).join("");
  }
  ripProduct.addEventListener("change", () => { fillFormats(); renderRip(); });
  ripFormat.addEventListener("change", renderRip);
  ripQty.addEventListener("input", renderRip);
  fillFormats();
  renderRip();

  $("#dataUpdated").textContent = `Data last updated ${D.updated}. ${cards.length} cards across ${D.products.length} ${D.season} baseball products.`;
  runSearch();
})();
