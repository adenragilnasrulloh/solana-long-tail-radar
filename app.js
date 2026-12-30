"use strict";
/* Solana Long-Tail Radar — read-only CoinGecko analytics.
   No keys are hardcoded or stored. A user-supplied CoinGecko key lives
   only in this page's memory and is sent only to CoinGecko. */

const I18N = {
  id: {
    tagline: "Analitik token long-tail Solana dari data CoinGecko — baca-saja, tanpa signing.",
    refresh: "Muat ulang data", apply: "Pakai",
    keyLabel: "CoinGecko API key (opsional, milikmu sendiri)",
    keyHint: "Key hanya dipakai di browser ini untuk request CoinGecko dan tidak pernah disimpan atau dikirim ke server kami. Tanpa key, endpoint publik dipakai dan bisa kena rate-limit.",
    marketTitle: "Pasar token Solana", searchPh: "Cari nama / simbol…",
    fAll: "Semua", fGainers: "Naik 24j", fLosers: "Turun 24j",
    fAnomaly: "Anomali volume tinggi", fLongtail: "Long-tail (mcap < $50jt)", fWatchlist: "★ Watchlist saya",
    sVolume: "Urut: Volume", sAnomaly: "Urut: Skor anomali",
    sChange: "Urut: Perubahan 24j", sMcap: "Urut: Market cap",
    exportCsv: "Ekspor CSV",
    thToken: "Token", thPrice: "Harga", thVolume: "Volume 24j", thAnomaly: "Skor anomali", thTrend: "Tren 7 hari",
    watchAdd: "Tambah ke watchlist", watchRemove: "Hapus dari watchlist", statWatch: "Di watchlist",
    anomalyHint: "Skor anomali = kombinasi rasio volume/market-cap dan besarnya gerak 24 jam. Skor tinggi berarti aktivitas tidak biasa — bukan sinyal beli.",
    trendingTitle: "Trending di CoinGecko",
    narrativeTitle: "Panas narasi (heuristik)",
    narrativeHint: "Segmen ditebak dari kata kunci nama token; angka = rata-rata perubahan 24 jam dan total volume segmen.",
    moversTitle: "Penggerak terbesar 24j",
    walletTitle: "Cek wallet Solana (read-only)",
    walletHint: "Tempel alamat publik Solana. Kami membaca token account dan delegate lewat RPC publik — tidak pernah meminta seed phrase, private key, atau tanda tangan.",
    walletPh: "Alamat Solana publik (base58)…", walletBtn: "Cek wallet",
    footerData: "Data pasar:", footerRpc: "Data wallet: RPC publik Solana",
    footerNote: "Bukan nasihat keuangan.",
    loading: "Memuat data CoinGecko…",
    live: (n, t) => `Data live CoinGecko · ${n} token kategori Solana ecosystem · ${t}`,
    demo: "CoinGecko tidak terjangkau / rate-limit — menampilkan DEMO DATA berlabel, bukan harga live. Tambahkan API key milikmu lalu muat ulang.",
    statTokens: "Token terpantau", statVolume: "Volume 24j total",
    statMcap: "Market cap total", statAnomaly: "Anomali tinggi (skor ≥ 70)",
    empty: "Tidak ada token yang cocok dengan filter ini.",
    trendingEmpty: "Data trending tidak tersedia saat ini.",
    gainers: "Naik", losers: "Turun",
    walletLoading: "Membaca wallet dari RPC publik Solana…",
    walletBad: "Alamat tidak valid. Tempel alamat publik Solana base58 (32–44 karakter).",
    walletErr: (m) => `Gagal membaca wallet: ${m}`,
    walletNone: "Tidak ada token account SPL/Token-2022 di alamat ini.",
    solBalance: "Saldo SOL", tokenAccounts: "token account",
    colMint: "Mint", colAmount: "Jumlah", colValue: "Nilai ~USD",
    colDelegate: "Delegate", colRisk: "Risiko",
    riskDelegate: "⚠ Ada delegate aktif — periksa izin ini",
    riskOk: "Tidak ada delegate",
    frozen: "frozen",
    segments: { Meme: "Meme", DeFi: "DeFi", AI: "AI", Gaming: "Gaming", Infra: "Infrastruktur", Other: "Lainnya" },
  },
  en: {
    tagline: "Solana long-tail token analytics from CoinGecko data — read-only, no signing.",
    refresh: "Refresh data", apply: "Use key",
    keyLabel: "CoinGecko API key (optional, your own)",
    keyHint: "Your key is used only in this browser for CoinGecko requests and is never stored or sent to our server. Without a key, public endpoints are used and may hit rate limits.",
    marketTitle: "Solana token market", searchPh: "Search name / symbol…",
    fAll: "All", fGainers: "Up 24h", fLosers: "Down 24h",
    fAnomaly: "High volume anomaly", fLongtail: "Long-tail (mcap < $50M)", fWatchlist: "★ My watchlist",
    sVolume: "Sort: Volume", sAnomaly: "Sort: Anomaly score",
    sChange: "Sort: 24h change", sMcap: "Sort: Market cap",
    exportCsv: "Export CSV",
    thToken: "Token", thPrice: "Price", thVolume: "Volume 24h", thAnomaly: "Anomaly score", thTrend: "7-day trend",
    watchAdd: "Add to watchlist", watchRemove: "Remove from watchlist", statWatch: "On your watchlist",
    anomalyHint: "Anomaly score combines the volume/market-cap ratio with the size of the 24h move. A high score means unusual activity — not a buy signal.",
    trendingTitle: "Trending on CoinGecko",
    narrativeTitle: "Narrative heat (heuristic)",
    narrativeHint: "Segments are guessed from token-name keywords; figures are the segment's average 24h change and total volume.",
    moversTitle: "Biggest 24h movers",
    walletTitle: "Check a Solana wallet (read-only)",
    walletHint: "Paste a public Solana address. We read token accounts and delegates via a public RPC — never asking for a seed phrase, private key, or signature.",
    walletPh: "Public Solana address (base58)…", walletBtn: "Check wallet",
    footerData: "Market data:", footerRpc: "Wallet data: Solana public RPC",
    footerNote: "Not financial advice.",
    loading: "Loading CoinGecko data…",
    live: (n, t) => `Live CoinGecko data · ${n} Solana-ecosystem tokens · ${t}`,
    demo: "CoinGecko unreachable / rate-limited — showing labelled DEMO DATA, not live prices. Add your own API key and refresh.",
    statTokens: "Tokens tracked", statVolume: "Total 24h volume",
    statMcap: "Total market cap", statAnomaly: "High anomaly (score ≥ 70)",
    empty: "No tokens match this filter.",
    trendingEmpty: "Trending data is unavailable right now.",
    gainers: "Gainers", losers: "Losers",
    walletLoading: "Reading wallet from the Solana public RPC…",
    walletBad: "Invalid address. Paste a base58 public Solana address (32–44 characters).",
    walletErr: (m) => `Could not read wallet: ${m}`,
    walletNone: "No SPL/Token-2022 token accounts at this address.",
    solBalance: "SOL balance", tokenAccounts: "token accounts",
    colMint: "Mint", colAmount: "Amount", colValue: "Value ~USD",
    colDelegate: "Delegate", colRisk: "Risk",
    riskDelegate: "⚠ Active delegate — review this permission",
    riskOk: "No delegate",
    frozen: "frozen",
    segments: { Meme: "Meme", DeFi: "DeFi", AI: "AI", Gaming: "Gaming", Infra: "Infrastructure", Other: "Other" },
  },
};

let lang = "en";
let tokens = [];
let usingDemo = false;
/* Watchlist: token ids starred by this visitor, kept only in their browser. */
const watchlist = new Set(JSON.parse(localStorage.getItem("slr-watchlist") || "[]"));
function saveWatchlist() { localStorage.setItem("slr-watchlist", JSON.stringify([...watchlist])); }
const $ = (id) => document.getElementById(id);
const t = () => I18N[lang];

/* Clearly-labelled fallback so the demo never renders blank. */
const DEMO = [
  ["solana","SOL","Solana",182.4,2.1,5.4,3.1e9,9.4e10],["jupiter-exchange-solana","JUP","Jupiter",0.62,-3.4,-8.2,8.4e7,1.9e9],
  ["bonk","BONK","Bonk",0.000021,9.8,14.2,1.6e8,1.5e9],["dogwifcoin","WIF","dogwifhat",1.84,-6.1,3.3,2.2e8,1.8e9],
  ["pyth-network","PYTH","Pyth Network",0.16,1.2,-2.4,3.1e7,8.9e8],["raydium","RAY","Raydium",2.41,12.6,21.0,9.7e7,6.4e8],
  ["jito-governance-token","JTO","Jito",2.05,-1.8,4.1,2.6e7,6.1e8],["render-token","RENDER","Render",6.92,4.4,9.9,5.5e7,3.6e9],
  ["popcat","POPCAT","Popcat",0.71,18.9,-5.6,6.8e7,7.0e8],["cat-in-a-dogs-world","MEW","cat in a dogs world",0.0041,-9.3,-12.8,2.9e7,3.6e8],
  ["ai16z","AI16Z","ai16z",0.42,22.4,31.5,4.4e7,4.6e8],["fartcoin","FARTCOIN","Fartcoin",0.88,-14.2,6.7,8.1e7,8.8e8],
].map(([id,symbol,name,price,c24,c7,vol,mcap],i)=>({
  id, symbol, name, current_price: price,
  price_change_percentage_24h_in_currency: c24,
  price_change_percentage_7d_in_currency: c7,
  total_volume: vol, market_cap: mcap, market_cap_rank: i + 1, image: "",
  sparkline_in_7d: { price: Array.from({length: 28}, (_, k) =>
    price * (1 - c7 / 100 * (1 - k / 27)) * (1 + 0.012 * Math.sin(k * 1.7 + i))) },
}));

function cgBase() {
  const key = $("apiKey").value.trim();
  if (key && $("keyPlan").value === "pro") return "https://pro-api.coingecko.com/api/v3";
  return "https://api.coingecko.com/api/v3";
}
function cgHeaders() {
  const key = $("apiKey").value.trim();
  if (!key) return {};
  return $("keyPlan").value === "pro"
    ? { "x-cg-pro-api-key": key }
    : { "x-cg-demo-api-key": key };
}
async function cg(path) {
  const res = await fetch(cgBase() + path, { headers: cgHeaders() });
  if (!res.ok) throw new Error("CoinGecko HTTP " + res.status);
  return res.json();
}

function anomalyScore(tok) {
  const ratio = tok.market_cap > 0 ? tok.total_volume / tok.market_cap : 0;
  const move = Math.abs(tok.price_change_percentage_24h_in_currency ?? 0);
  // ratio 0→0, 0.5→55, ≥1→75 ; move 0→0, 20%→25 (capped)
  return Math.min(100, Math.round(75 * (1 - Math.exp(-2.2 * ratio)) + Math.min(25, move * 1.25)));
}
function fmtUsd(v) {
  if (v == null || !isFinite(v)) return "—";
  if (v !== 0 && Math.abs(v) < 0.01) return "$" + v.toPrecision(3);
  return "$" + Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 2 }).format(v);
}
function fmtPrice(v) {
  if (v == null) return "—";
  if (v >= 1) return "$" + v.toLocaleString("en-US", { maximumFractionDigits: 2 });
  return "$" + v.toPrecision(3);
}
function pct(v) {
  if (v == null || !isFinite(v)) return "<td>—</td>";
  const cls = v >= 0 ? "up" : "down";
  return `<td class="${cls}">${v >= 0 ? "+" : ""}${v.toFixed(1)}%</td>`;
}
function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function renderStats() {
  const vol = tokens.reduce((a, x) => a + (x.total_volume || 0), 0);
  const mcap = tokens.reduce((a, x) => a + (x.market_cap || 0), 0);
  const hot = tokens.filter((x) => x._score >= 70).length;
  $("stats").innerHTML = [
    [tokens.length, t().statTokens], [fmtUsd(vol), t().statVolume],
    [fmtUsd(mcap), t().statMcap], [hot, t().statAnomaly], [watchlist.size, t().statWatch],
  ].map(([v, l]) => `<div class="stat"><b>${v}</b><span>${l}</span></div>`).join("");
}

function visibleTokens() {
  const q = $("search").value.trim().toLowerCase();
  const f = $("filter").value, s = $("sort").value;
  let rows = tokens.filter((x) =>
    (!q || x.name.toLowerCase().includes(q) || x.symbol.toLowerCase().includes(q)) &&
    (f === "all" ||
      (f === "gainers" && (x.price_change_percentage_24h_in_currency ?? 0) > 0) ||
      (f === "losers" && (x.price_change_percentage_24h_in_currency ?? 0) < 0) ||
      (f === "anomaly" && x._score >= 55) ||
      (f === "longtail" && (x.market_cap ?? Infinity) < 5e7) ||
      (f === "watchlist" && watchlist.has(x.id))));
  const key = { volume: "total_volume", mcap: "market_cap",
    change: "price_change_percentage_24h_in_currency", anomaly: "_score" }[s];
  return rows.sort((a, b) => (b[key] ?? -Infinity) - (a[key] ?? -Infinity)).slice(0, 100);
}

function sparklineSvg(x) {
  const pts = (x.sparkline_in_7d?.price || []).filter((v) => isFinite(v) && v > 0);
  if (pts.length < 2) return "—";
  const min = Math.min(...pts), max = Math.max(...pts), span = (max - min) || 1;
  const step = 96 / (pts.length - 1);
  const line = pts.map((v, i) => `${(i * step).toFixed(1)},${(30 - 26 * (v - min) / span).toFixed(1)}`).join(" ");
  const cls = pts[pts.length - 1] >= pts[0] ? "spark up-line" : "spark down-line";
  return `<svg class="${cls}" viewBox="0 0 96 32" width="96" height="32" role="img" aria-label="7-day price trend"><polyline points="${line}" fill="none" stroke-width="2"/></svg>`;
}
function renderTable() {
  const rows = visibleTokens();
  $("tokenRows").innerHTML = rows.length ? rows.map((x, i) => {
    const badge = x._score >= 70 ? "hot" : x._score >= 45 ? "warm" : "calm";
    const starred = watchlist.has(x.id);
    return `<tr><td>${i + 1}</td>
      <td><div class="token"><button type="button" class="star${starred ? " on" : ""}" data-star="${esc(x.id)}" aria-pressed="${starred}" title="${starred ? t().watchRemove : t().watchAdd}">${starred ? "★" : "☆"}</button>${x.image ? `<img src="${esc(x.image)}" alt="" loading="lazy">` : ""}
        <span>${esc(x.name)} <small>${esc(x.symbol)}</small></span></div></td>
      <td>${fmtPrice(x.current_price)}</td>
      ${pct(x.price_change_percentage_24h_in_currency)}
      ${pct(x.price_change_percentage_7d_in_currency)}
      <td>${fmtUsd(x.total_volume)}</td><td>${fmtUsd(x.market_cap)}</td><td>${sparklineSvg(x)}</td>
      <td><span class="badge ${badge}">${x._score}</span></td></tr>`;
  }).join("") : `<tr><td colspan="9" class="empty">${t().empty}</td></tr>`;
}

const SEGMENTS = [
  ["AI", /\b(ai|agent|gpt|neural|compute|render|io\.net)\b|ai16z|virtual/i],
  ["Meme", /bonk|wif|popcat|mew|fart|dog|cat|pepe|meme|book of/i],
  ["Gaming", /game|gaming|star atlas|aurory|nft|metaverse/i],
  ["DeFi", /jupiter|raydium|jito|marinade|orca|kamino|drift|lend|swap|finance|pyth/i],
  ["Infra", /solana|helium|hivemapper|depin|network|protocol|chain/i],
];
function renderNarratives() {
  const groups = {};
  for (const x of tokens) {
    const seg = (SEGMENTS.find(([, re]) => re.test(x.name + " " + x.symbol)) || ["Other"])[0];
    (groups[seg] ||= []).push(x);
  }
  const maxVol = Math.max(1, ...Object.values(groups).map((g) => g.reduce((a, x) => a + (x.total_volume || 0), 0)));
  $("narratives").innerHTML = Object.entries(groups)
    .map(([seg, g]) => {
      const vol = g.reduce((a, x) => a + (x.total_volume || 0), 0);
      const avg = g.reduce((a, x) => a + (x.price_change_percentage_24h_in_currency || 0), 0) / g.length;
      return { seg, vol, avg, n: g.length };
    })
    .sort((a, b) => b.vol - a.vol)
    .map(({ seg, vol, avg, n }) => `<div class="narr">
      <div class="row"><span>${t().segments[seg]} <small>(${n})</small></span>
      <span class="${avg >= 0 ? "up" : "down"}">${avg >= 0 ? "+" : ""}${avg.toFixed(1)}% · ${fmtUsd(vol)}</span></div>
      <div class="bar"><i style="width:${Math.round(100 * vol / maxVol)}%"></i></div></div>`).join("");
}

function renderMovers() {
  const sorted = [...tokens].sort((a, b) =>
    (b.price_change_percentage_24h_in_currency ?? 0) - (a.price_change_percentage_24h_in_currency ?? 0));
  const block = (label, list) => `<p class="hint">${label}</p>` + list.map((x) =>
    `<div class="mover"><span>${esc(x.name)} <small>${esc(x.symbol.toUpperCase())}</small></span>
     <b class="${(x.price_change_percentage_24h_in_currency ?? 0) >= 0 ? "up" : "down"}">${(x.price_change_percentage_24h_in_currency ?? 0).toFixed(1)}%</b></div>`).join("");
  $("movers").innerHTML = block(t().gainers, sorted.slice(0, 5)) +
    block(t().losers, sorted.slice(-5).reverse());
}

async function renderTrending() {
  try {
    const data = await cg("/search/trending");
    const coins = (data.coins || []).slice(0, 10);
    if (!coins.length) throw new Error("empty");
    $("trendingList").innerHTML = coins.map(({ item }) =>
      `<li><span>${esc(item.name)} <small>${esc(item.symbol)}</small></span>
       <small>#${item.market_cap_rank ?? "—"}</small></li>`).join("");
  } catch {
    $("trendingList").innerHTML = `<li class="empty">${t().trendingEmpty}</li>`;
  }
}

function setStatus(msg, cls = "") {
  const el = $("statusBar");
  el.textContent = msg;
  el.className = "status " + cls;
}

async function loadMarket() {
  setStatus(t().loading);
  try {
    const data = await cg("/coins/markets?vs_currency=usd&category=solana-ecosystem" +
      "&order=volume_desc&per_page=100&page=1&sparkline=true" +
      "&price_change_percentage=24h,7d");
    if (!Array.isArray(data) || !data.length) throw new Error("empty");
    tokens = data; usingDemo = false;
    setStatus(t().live(tokens.length, new Date().toLocaleTimeString()));
  } catch (e) {
    tokens = DEMO; usingDemo = true;
    setStatus(t().demo, "warn");
  }
  tokens.forEach((x) => { x._score = anomalyScore(x); });
  renderStats(); renderTable(); renderNarratives(); renderMovers();
  renderTrending();
}

/* ---- Wallet lookup (read-only, public Solana RPC) ---- */
const RPC = "https://api.mainnet-beta.solana.com";
async function rpc(method, params) {
  const res = await fetch(RPC, {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }),
  });
  const data = await res.json();
  if (data.error) throw new Error(data.error.message || "RPC error");
  return data.result;
}
const TOKEN_PROGRAMS = [
  "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA",   // SPL Token
  "TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb",   // Token-2022
];
async function checkWallet() {
  const addr = $("walletAddr").value.trim();
  const out = $("walletResult");
  if (!/^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(addr)) {
    out.innerHTML = `<p class="empty">${t().walletBad}</p>`; return;
  }
  out.innerHTML = `<p class="empty">${t().walletLoading}</p>`;
  try {
    const [balance, ...perProgram] = await Promise.all([
      rpc("getBalance", [addr]),
      ...TOKEN_PROGRAMS.map((programId) =>
        rpc("getTokenAccountsByOwner", [addr, { programId }, { encoding: "jsonParsed" }])
          .catch(() => ({ value: [] }))),
    ]);
    const accounts = perProgram.flatMap((r) => r.value || [])
      .map(({ account }) => account.data.parsed.info)
      .filter((info) => Number(info.tokenAmount.uiAmount) > 0)
      .sort((a, b) => Number(b.tokenAmount.uiAmount) - Number(a.tokenAmount.uiAmount))
      .slice(0, 50);

    // Optional USD valuation via CoinGecko token price by mint address.
    let prices = {};
    if (accounts.length) {
      try {
        prices = await cg("/simple/token_price/solana?contract_addresses=" +
          accounts.map((a) => a.mint).join(",") + "&vs_currencies=usd");
      } catch { prices = {}; }
    }
    const sol = (balance.value / 1e9).toLocaleString("en-US", { maximumFractionDigits: 6 });
    if (!accounts.length) {
      out.innerHTML = `<p><b>${t().solBalance}: ${sol} SOL</b></p><p class="empty">${t().walletNone}</p>`;
      return;
    }
    out.innerHTML = `<p><b>${t().solBalance}: ${sol} SOL</b> · ${accounts.length} ${t().tokenAccounts}</p>
      <div class="table-wrap"><table><thead><tr>
        <th style="text-align:left">${t().colMint}</th><th>${t().colAmount}</th>
        <th>${t().colValue}</th><th style="text-align:left">${t().colDelegate}</th>
        <th style="text-align:left">${t().colRisk}</th></tr></thead><tbody>
      ${accounts.map((a) => {
        const amt = Number(a.tokenAmount.uiAmount);
        const price = prices[a.mint.toLowerCase()]?.usd ?? prices[a.mint]?.usd;
        const short = (s) => s.slice(0, 6) + "…" + s.slice(-6);
        return `<tr><td style="text-align:left" title="${esc(a.mint)}">${short(a.mint)}${a.state === "frozen" ? ` <span class="flag">(${t().frozen})</span>` : ""}</td>
          <td>${amt.toLocaleString("en-US", { maximumFractionDigits: 6 })}</td>
          <td>${price ? fmtUsd(amt * price) : "—"}</td>
          <td style="text-align:left" title="${esc(a.delegate || "")}">${a.delegate ? short(a.delegate) : "—"}</td>
          <td style="text-align:left" class="${a.delegate ? "flag" : "ok"}">${a.delegate ? t().riskDelegate : t().riskOk}</td></tr>`;
      }).join("")}
      </tbody></table></div>`;
  } catch (e) {
    out.innerHTML = `<p class="empty">${esc(t().walletErr(e.message))}</p>`;
  }
}

/* ---- CSV export of the currently visible (filtered/sorted) tokens ---- */
function csvCell(v) {
  const s = String(v ?? "");
  return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
}
function exportCsv() {
  const rows = visibleTokens();
  const header = ["rank", "id", "symbol", "name", "price_usd", "change_24h_pct",
    "change_7d_pct", "volume_24h_usd", "market_cap_usd", "anomaly_score", "watchlisted", "data_source"];
  const lines = [header.join(",")].concat(rows.map((x, i) => [
    i + 1, x.id, (x.symbol || "").toUpperCase(), x.name, x.current_price,
    x.price_change_percentage_24h_in_currency, x.price_change_percentage_7d_in_currency,
    x.total_volume, x.market_cap, x._score, watchlist.has(x.id) ? "yes" : "no", usingDemo ? "demo" : "coingecko_live",
  ].map(csvCell).join(",")));
  const blob = new Blob([lines.join("\n") + "\n"], { type: "text/csv;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "solana-long-tail-radar-" + new Date().toISOString().slice(0, 10) + ".csv";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

/* ---- Wiring ---- */
function applyLang() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t()[el.dataset.i18n]; });
  document.querySelectorAll("[data-i18n-ph]").forEach((el) => { el.placeholder = t()[el.dataset.i18nPh]; });
  $("langToggle").textContent = lang === "id" ? "EN" : "ID";
  if (tokens.length) {
    renderStats(); renderTable(); renderNarratives(); renderMovers();
    setStatus(usingDemo ? t().demo : t().live(tokens.length, new Date().toLocaleTimeString()),
      usingDemo ? "warn" : "");
  }
}
$("langToggle").addEventListener("click", () => { lang = lang === "id" ? "en" : "id"; applyLang(); });
$("refreshBtn").addEventListener("click", loadMarket);
$("applyKey").addEventListener("click", loadMarket);
["search", "filter", "sort"].forEach((id) =>
  $(id).addEventListener("input", renderTable));
$("exportBtn").addEventListener("click", exportCsv);
$("tokenRows").addEventListener("click", (e) => {
  const btn = e.target.closest("[data-star]");
  if (!btn) return;
  const id = btn.dataset.star;
  watchlist.has(id) ? watchlist.delete(id) : watchlist.add(id);
  saveWatchlist(); renderStats(); renderTable();
});
$("walletBtn").addEventListener("click", checkWallet);
$("walletAddr").addEventListener("keydown", (e) => { if (e.key === "Enter") checkWallet(); });

applyLang();
loadMarket();
