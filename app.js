(() => {
  "use strict";
  const D = window.CARD_DATA;
  const $ = (s) => document.querySelector(s);

  // ---------- formatting ----------
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const money = (n) => n >= 1000 ? "$" + Math.round(n).toLocaleString("en-US") : "$" + (n < 10 ? n.toFixed(2) : Math.round(n));
  const big = (n) => {
    if (n >= 1e6) return (n / 1e6).toFixed(n >= 1e7 ? 0 : 1) + "M";
    if (n >= 1e4) return Math.round(n / 1000) + "K";
    return Math.round(n).toLocaleString("en-US");
  };
  const oneIn = (n) => "1 in " + big(Math.max(1, n));
  const pct = (p) => {
    if (p >= 0.995) return ">99%";
    if (p >= 0.1) return Math.round(p * 100) + "%";
    if (p >= 0.01) return (p * 100).toFixed(1) + "%";
    if (p >= 0.0001) return (p * 100).toFixed(2) + "%";
    return "<0.01%";
  };
  const runLabel = (r) => (r ? (r === 1 ? "1/1" : "/" + r) : "");

  // ---------- odds math ----------
  // Chance per pack of one SPECIFIC card in a parallel, for a format.
  function pSpecific(parallel, subset, fmt) {
    if (parallel.run) return parallel.run / (50 * fmt.k50);
    const odds = parallel.odds && parallel.odds[fmt.id];
    return odds ? 1 / (odds * subset.checklist) : 0;
  }
  // Chance per pack of ANY player's version of a parallel.
  const pAny = (parallel, subset, fmt) => Math.min(1, pSpecific(parallel, subset, fmt) * subset.checklist);
  const atLeastOne = (p, n) => 1 - Math.pow(1 - p, n);

  function formatStats(card, fmt) {
    const p = pSpecific(card.parallel, card.subset, fmt);
    if (!p) return { fmt, available: false };
    const perBox = atLeastOne(p, fmt.packs);
    const expected = p * fmt.packs;
    return {
      fmt, available: true, p, perBox,
      costToPull: fmt.price / expected,
      boxesFor50: Math.log(0.5) / Math.log(1 - perBox),
      boxesFor90: Math.log(0.1) / Math.log(1 - perBox),
    };
  }

  // ---------- build card index ----------
  const cards = [];
  for (const product of D.products) {
    for (const subset of product.subsets) {
      for (const player of D.players[subset.pool]) {
        const base = player[subset.valueKey];
        if (!base) continue;
        for (const parallel of subset.parallels) {
          const card = {
            id: cards.length, player, product, subset, parallel,
            value: Math.max(1, base * parallel.mult * product.valueScale),
            title: `${player.name} ${parallel.name}${parallel.run ? " " + runLabel(parallel.run) : ""}`,
          };
          card.stats = product.formats.map((f) => formatStats(card, f)).filter((s) => s.available);
          card.best = card.stats.reduce((a, b) => (b.costToPull < a.costToPull ? b : a));
          card.hay = [player.name, player.team, product.name, subset.name, parallel.name, runLabel(parallel.run),
            subset.valueKey === "av" ? "auto autograph" : "", parallel.run ? "numbered" : ""]
            .join(" ").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
          cards.push(card);
        }
      }
    }
  }
  const byValue = [...cards].sort((a, b) => b.value - a.value);

  function verdict(card) {
    const ratio = card.value / card.best.costToPull;
    if (ratio >= 1) return { cls: "go", label: "RIP IT", text: `On average you'd spend about ${money(card.best.costToPull)} on ${card.best.fmt.name.toLowerCase()}es to pull this, less than its ${money(card.value)} value. Ripping is a reasonable play.` };
    if (ratio >= 0.25) return { cls: "maybe", label: "LONG SHOT", text: `Expect to spend about ${money(card.best.costToPull)} to pull a ${money(card.value)} card. Rip for fun, but the single is cheaper.` };
    return { cls: "stop", label: "BUY THE SINGLE", text: `Pulling this costs about ${big(card.best.costToPull / card.value)}× its market value on average (${money(card.best.costToPull)} vs ${money(card.value)}). Buy it on the open market.` };
  }

  const soldUrl = (card) => "https://www.ebay.com/sch/i.html?LH_Sold=1&LH_Complete=1&_nkw=" +
    encodeURIComponent(`${card.product.name} ${card.player.name} ${card.parallel.name} ${card.parallel.run ? runLabel(card.parallel.run) : ""}`.trim());

  const rarityClass = (card) => {
    const r = card.parallel.run;
    if (r === 1) return "r-one";
    if (r && r <= 10) return "r-ultra";
    if (r && r <= 50) return "r-rare";
    if (r) return "r-num";
    return "r-base";
  };

  // ---------- header / ticker ----------
  $("#sportNav").innerHTML = D.sports.map((s) =>
    `<button class="sport ${s.active ? "active" : ""}" ${s.active ? "" : "disabled title='Coming soon'"}>${esc(s.name)}${s.active ? "" : "<small>SOON</small>"}</button>`).join("");

  const tickerHtml = byValue.filter((c) => c.parallel.run === 1).slice(0, 10).map((c) =>
    `<span class="tick"><b>${esc(c.player.name.split(" ").slice(-1)[0].toUpperCase())}</b> ${esc(c.parallel.name)} 1/1 · ${esc(c.product.name.replace(/^\d{4} /, ""))} · <em>${oneIn(1 / c.best.p)} ${esc(c.best.fmt.name.replace(" Box", "").toLowerCase())} packs</em> · est ${money(c.value)}</span>`).join("");
  $("#ticker").innerHTML = tickerHtml + tickerHtml; // doubled for seamless loop

  // ---------- tabs ----------
  document.querySelectorAll(".subnav-tab").forEach((tab) => tab.addEventListener("click", () => {
    document.querySelectorAll(".subnav-tab").forEach((t) => t.classList.toggle("active", t === tab));
    document.querySelectorAll(".view").forEach((v) => v.classList.toggle("hidden", v.id !== "view-" + tab.dataset.view));
  }));

  // ---------- find a card ----------
  const chips = ["Ohtani SuperFractor", "Skenes Gold", "Judge auto", "Griffin 1st auto", "Roman Anthony red", "Holliday Bowman"];
  $("#chips").innerHTML = chips.map((c) => `<button class="chip">${esc(c)}</button>`).join("");
  $("#chips").addEventListener("click", (e) => {
    if (!e.target.classList.contains("chip")) return;
    $("#search").value = e.target.textContent;
    runSearch();
  });

  function search(q) {
    const tokens = q.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").split(/\s+/).filter(Boolean);
    if (!tokens.length) return byValue.slice(0, 40);
    return byValue.filter((c) => tokens.every((t) => c.hay.includes(t)));
  }

  let selectedId = null;
  function runSearch() {
    const q = $("#search").value.trim();
    const list = search(q);
    $("#resultsTitle").textContent = q ? "Results" : "Top Chase Cards";
    $("#resultsCount").textContent = q ? `${list.length} card${list.length === 1 ? "" : "s"}` : "";
    const shown = list.slice(0, 80);
    $("#results").innerHTML = shown.length ? shown.map((c) => `
      <li><button class="result ${c.id === selectedId ? "sel" : ""}" data-id="${c.id}">
        <span class="rarity ${rarityClass(c)}">${c.parallel.run ? runLabel(c.parallel.run) : (c.subset.valueKey === "av" ? "AUTO" : "PAR")}</span>
        <span class="r-main"><span class="r-title">${esc(c.player.name)}</span>
          <span class="r-sub">${esc(c.product.name)} · ${esc(c.parallel.name)}</span></span>
        <span class="r-side"><span class="r-val">${money(c.value)}</span><span class="r-odds">${oneIn(1 / c.best.p)} packs</span></span>
      </button></li>`).join("") : `<li class="none">No cards match. Try a last name, set or parallel color.</li>`;
    if (list.length && (selectedId === null || !list.some((c) => c.id === selectedId)) && window.innerWidth > 900) showCard(list[0].id);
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
    const c = cards[id];
    const v = verdict(c);
    const anyOdds = 1 / pAny(c.parallel, c.subset, c.best.fmt);
    const rows = [...c.stats].sort((a, b) => a.costToPull - b.costToPull).map((s, i) => `
      <tr class="${i === 0 ? "best" : ""}">
        <td><strong>${esc(s.fmt.name)}</strong>${i === 0 ? '<span class="tag">BEST BUY</span>' : ""}<br><span class="muted">${s.fmt.packs} packs · ${money(s.fmt.price)}</span></td>
        <td>${oneIn(1 / s.p)}</td>
        <td>${pct(s.perBox)}</td>
        <td>${big(Math.ceil(s.boxesFor50))}</td>
        <td>${money(s.costToPull)}</td>
      </tr>`).join("");

    $("#detail").innerHTML = `
      <div class="card-hero ${rarityClass(c)}">
        <div class="kicker">${esc(c.product.name)} · ${esc(c.subset.name)}</div>
        <h2 class="card-title">${esc(c.player.name)}</h2>
        <div class="card-par">${esc(c.parallel.name)} ${c.parallel.run ? `<span class="run">${runLabel(c.parallel.run)}</span>` : ""} <span class="team">${esc(c.player.team)}</span></div>
      </div>
      <div class="stats">
        <div class="stat"><span class="s-label">Odds / pack</span><span class="s-val">${oneIn(1 / c.best.p)}</span><span class="s-note">${esc(c.best.fmt.name)}</span></div>
        <div class="stat"><span class="s-label">Chance / box</span><span class="s-val">${pct(c.best.perBox)}</span><span class="s-note">${c.best.fmt.packs} packs</span></div>
        <div class="stat"><span class="s-label">Market value</span><span class="s-val">${money(c.value)}</span><span class="s-note">estimate</span></div>
        <div class="stat"><span class="s-label">Cost to pull</span><span class="s-val">${money(c.best.costToPull)}</span><span class="s-note">avg spend</span></div>
      </div>
      <div class="verdict ${v.cls}"><span class="v-label">${v.label}</span><span class="v-text">${esc(v.text)}</span></div>
      <h3 class="section">What to buy</h3>
      <div class="table-wrap"><table class="odds">
        <thead><tr><th>Format</th><th>This card / pack</th><th>Chance / box</th><th>Boxes for 50%</th><th>Cost to pull</th></tr></thead>
        <tbody>${rows}</tbody>
      </table></div>
      <p class="muted small">Any player's ${esc(c.parallel.name)}: ${oneIn(anyOdds)} ${esc(c.best.fmt.name.toLowerCase().replace(" box", ""))} packs across a ${c.subset.checklist}-card checklist.</p>
      <h3 class="section">If I open…</h3>
      <div class="calc">
        <input id="calcQty" type="number" min="1" max="1000" value="5">
        <select id="calcFmt">${c.stats.map((s) => `<option value="${s.fmt.id}" ${s === c.best ? "selected" : ""}>${esc(s.fmt.name)}es</option>`).join("")}</select>
        <div class="calc-out" id="calcOut"></div>
      </div>
      <div class="market">
        <a class="btn" href="${soldUrl(c)}" target="_blank" rel="noopener noreferrer">Recent sales on eBay ↗</a>
        <span class="muted small">Values are estimates. Check sold listings for today's price.</span>
      </div>`;

    const calc = () => {
      const n = Math.max(1, Math.min(1000, +$("#calcQty").value || 1));
      const s = c.stats.find((x) => x.fmt.id === $("#calcFmt").value);
      const chance = atLeastOne(s.p, n * s.fmt.packs);
      $("#calcOut").innerHTML = `<span class="big-pct">${pct(chance)}</span> chance to pull at least one · spend ${money(n * s.fmt.price)}`;
    };
    $("#calcQty").addEventListener("input", calc);
    $("#calcFmt").addEventListener("change", calc);
    calc();
  }

  // ---------- rip a pack ----------
  const ripProduct = $("#ripProduct"), ripFormat = $("#ripFormat"), ripQty = $("#ripQty");
  ripProduct.innerHTML = D.products.map((p) => `<option value="${p.id}">${esc(p.name)}</option>`).join("");
  function fillFormats() {
    const p = D.products.find((x) => x.id === ripProduct.value);
    ripFormat.innerHTML = p.formats.map((f) => `<option value="${f.id}">${esc(f.name)} — ${f.packs} packs, ${money(f.price)}</option>`).join("");
  }
  function renderRip() {
    const p = D.products.find((x) => x.id === ripProduct.value);
    const f = p.formats.find((x) => x.id === ripFormat.value);
    const boxes = Math.max(1, Math.min(500, +ripQty.value || 1));
    const packs = boxes * f.packs;
    let noneNumbered = 1, noneAuto = 1, noneOne = 1;
    const tables = p.subsets.map((s) => {
      const rows = s.parallels.map((par) => {
        const pa = pAny(par, s, f);
        if (!pa) return `<tr class="na"><td>${esc(par.name)}</td><td>${runLabel(par.run) || "—"}</td><td colspan="3">Not in this format</td></tr>`;
        if (par.run) noneNumbered *= Math.pow(1 - pa, packs);
        if (s.valueKey === "av") noneAuto *= Math.pow(1 - pa, packs);
        if (par.run === 1) noneOne *= Math.pow(1 - pa, packs);
        const exp = pa * packs;
        return `<tr><td><strong>${esc(par.name)}</strong></td><td>${runLabel(par.run) || "—"}</td><td>${oneIn(1 / pa)}</td><td>${pct(atLeastOne(pa, packs))}</td><td>${exp >= 10 ? Math.round(exp) : exp.toFixed(exp >= 1 ? 1 : 2)}</td></tr>`;
      }).join("");
      return `<h3 class="section">${esc(s.name)} <span class="muted">· ${s.checklist}-card checklist</span></h3>
        <div class="table-wrap"><table class="odds"><thead><tr><th>Parallel</th><th>Numbered</th><th>Odds / pack (any player)</th><th>Chance in ${big(packs)} packs</th><th>Expected #</th></tr></thead><tbody>${rows}</tbody></table></div>`;
    }).join("");
    $("#ripTables").innerHTML = tables;
    $("#ripSummary").innerHTML = [
      ["Packs", big(packs)], ["Spend", money(boxes * f.price)],
      ["Any numbered card", pct(1 - noneNumbered)], ["Any autograph", pct(1 - noneAuto)], ["Any 1/1", pct(1 - noneOne)],
    ].map(([l, v]) => `<div class="score"><span class="s-label">${l}</span><span class="s-val">${v}</span></div>`).join("");
  }
  ripProduct.addEventListener("change", () => { fillFormats(); renderRip(); });
  ripFormat.addEventListener("change", renderRip);
  ripQty.addEventListener("input", renderRip);
  fillFormats();
  renderRip();

  $("#dataUpdated").textContent = `Data last updated ${D.updated}. ${cards.length.toLocaleString("en-US")} cards across ${D.products.length} baseball products.`;
  runSearch();
})();
