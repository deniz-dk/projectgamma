/* ============================================================
   ACCOUNTS: one login for Project Gamma, Project Infrared and Project UltraViolet
   (they share one Supabase project; public.site_members records which sites an account has joined).
   Gamma keeps review progress in this browser as before (gm-med-<block>, gm-med-set). Signed in,
   the same data is also saved to gamma.progress, one row per block, so it follows you to any device.
   The database enforces every rule; these pages only show what the rules allow.
   ============================================================ */
const GA_CFG = { url: "https://bazqlqgoqamqofgzoioq.supabase.co", key: "sb_publishable_Mz5qAsulfYLQQdzHXCTSyA_Yc0WUge4" }; // publishable key: safe to ship
const ACCT_SITE = "gamma";
const ACCT_SISTER_TXT = "Project Infrared or Project UltraViolet";

/* Small logos of the sister sites, under log-in and sign-up. Each opens that site in a new tab. */
const GA_SIS_LOGOS = [
  { name: "Project Infrared", url: "https://projectinfrared.org", svg: (g) => `<defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e8132f"/><stop offset=".6" stop-color="#f0204a"/><stop offset="1" stop-color="#ff4f86"/></linearGradient></defs><circle cx="32" cy="32" r="28" fill="none" stroke="url(#${g})" stroke-width="5"/><text x="32" y="41.4" text-anchor="middle" font-family="Archivo, sans-serif" font-weight="800" style="font-stretch:112%" font-size="26" fill="url(#${g})">iR</text>` },
  { name: "Project UltraViolet", url: "https://projectuv.com", svg: (g) => `<defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8b5cf6"/><stop offset=".55" stop-color="#6366f1"/><stop offset="1" stop-color="#38bdf8"/></linearGradient></defs><circle cx="32" cy="32" r="28" fill="none" stroke="url(#${g})" stroke-width="5"/><text x="32" y="41.4" text-anchor="middle" font-family="Archivo, sans-serif" font-weight="800" style="font-stretch:112%" font-size="26" fill="url(#${g})">uV</text>` }
];

/* ---------- one-tap sign-in from a sister site ----------
   "Continue with X" sends you to site X (#sso-go=<this site>.<state>). If you're signed in there, X asks the sso
   function for a one-time 60-second code and sends you straight back (#sso-back=<code>.<state>). This site checks the
   state it saved, swaps the code for a one-time sign-in token and signs you in. Addresses come only from SSO_SITES;
   no session token ever goes in an address. */
const SSO_SITES = {
  ir: { name: "Project Infrared", short: "Infrared", url: "https://projectinfrared.org/" },
  uv: { name: "Project UltraViolet", short: "UltraViolet", url: "https://projectuv.com/" },
  ga: { name: "Project Gamma", short: "Gamma", url: "https://deniz-dk.github.io/projectgamma/" },
};
const SSO_ME = "ga";
const SSO_IN = (() => {
  const h = location.hash;
  const g = /^#sso-go=(ir|uv|ga)\.([0-9a-f]{32})$/.exec(h), b = /^#sso-back=([0-9a-f]{64})\.([0-9a-f]{32})$/.exec(h);
  if (!g && !b) return null;
  try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {}
  return g ? (g[1] === SSO_ME ? null : { go: g[1], st: g[2] }) : { code: b[1], st: b[2] };
})();
const ssoHex = (n) => Array.from(crypto.getRandomValues(new Uint8Array(n)), (x) => x.toString(16).padStart(2, "0")).join("");
function ssoStart(to) {
  if (!SSO_SITES[to] || to === SSO_ME) return;
  const st = ssoHex(16);
  try { sessionStorage.setItem("sso-st", st); sessionStorage.removeItem("sso-go"); } catch (e) {}
  location.href = SSO_SITES[to].url + "#sso-go=" + SSO_ME + "." + st;
}
function ssoPending() {
  try {
    const p = JSON.parse(sessionStorage.getItem("sso-go") || "null");
    if (p && SSO_SITES[p.go] && Date.now() - p.t < 300000) return p;
    sessionStorage.removeItem("sso-go");
  } catch (e) {}
  return null;
}
let ssoBusy = false;
async function ssoIssue(p) {
  if (ssoBusy) return;
  ssoBusy = true;
  try { sessionStorage.removeItem("sso-go"); } catch (e) {}
  const { data, error } = await Acct.sb.functions.invoke("sso", { body: { action: "issue", to: p.go } });
  if (error || !data || !/^[0-9a-f]{64}$/.test(data.code || "")) return (ssoBusy = false), ssoFail();
  location.replace(SSO_SITES[p.go].url + "#sso-back=" + data.code + "." + p.st);
}
async function ssoRedeem(p) {
  let ok = false;
  try { ok = sessionStorage.getItem("sso-st") === p.st; sessionStorage.removeItem("sso-st"); } catch (e) {}
  if (!ok) return ssoFail();
  const { data, error } = await Acct.sb.functions.invoke("sso", { body: { action: "redeem", code: p.code } });
  if (error || !data || !data.token_hash) return ssoFail();
  const r = await Acct.sb.auth.verifyOtp({ token_hash: data.token_hash, type: "magiclink" });
  if (r.error) ssoFail();
}
/* After the first session check: finish what the address asked for */
let ssoRan = false;
function ssoRun(signedIn) {
  if (ssoRan || !SSO_IN) return;
  ssoRan = true;
  if (SSO_IN.code) return ssoRedeem(SSO_IN);
  if (signedIn) return ssoIssue(SSO_IN);
  try { sessionStorage.setItem("sso-go", JSON.stringify({ go: SSO_IN.go, st: SSO_IN.st, t: Date.now() })); } catch (e) {}
  ssoLogin("Log in to continue to " + SSO_SITES[SSO_IN.go].name + ".");
}
/* Someone just signed in here: if a sister site was waiting on it, send them back */
function ssoOnSignIn() {
  const p = ssoPending();
  if (p) ssoIssue(p);
}
function ssoLine() {
  return `<p class="gaalt gasso">Signed in on a sister site? ` + Object.keys(SSO_SITES).filter((k) => k !== SSO_ME)
    .map((k) => `<button type="button" data-sso="${k}">Continue with ${SSO_SITES[k].short}</button>`).join(" · ") + `</p>`;
}
document.addEventListener("click", (e) => {
  const b = e.target.closest && e.target.closest("[data-sso]");
  if (b) { e.preventDefault(); ssoStart(b.dataset.sso); }
});
function ssoLogin(note) { Acct.note = note; location.hash = "#login"; }
function ssoFail() { Acct.msg = ["That didn’t work", "Try Continue again, or log in with your email and password."]; location.hash === "#login/msg" ? render() : (location.hash = "#login/msg"); }

let gaSisLogosN = 0;
function gaSisLogos() {
  return `<p class="gasislogos">` + GA_SIS_LOGOS.map((s) => {
    const g = "sislg" + (++gaSisLogosN);
    return `<a href="${s.url}" target="_blank" rel="noopener" title="${s.name}" aria-label="${s.name} (opens in a new tab)"><svg width="22" height="22" viewBox="0 0 64 64" aria-hidden="true">${s.svg(g)}</svg></a>`;
  }).join("") + `</p>`;
}
const ACCT_NAMES = { infrared: "Project Infrared", ultraviolet: "Project UltraViolet" };
const Acct = { sb: null, on: false, known: false, user: null, guest: false, sites: null, mode: "login", note: "", email: "", reset: false };
const acctHome = () => location.origin + location.pathname;
const acctOther = () => (Acct.sites || []).filter((x) => ACCT_NAMES[x]).map((x) => ACCT_NAMES[x]).join(" and ");

/* ---------- saving progress to the account ----------
   Every tick carries when it changed (block.t[lectureId][i], in ms; settings carry MEDSET.t). This browser's copy and
   the account's are merged section by section, and the newer change wins, so a tab left open on one device can't wipe
   ticks made on another. A save reads the account's rows first, merges, then writes. Keys waiting to be saved stay
   listed in this browser (gm-dirty) until the account has them, so a refresh or a closed tab never drops a tick.
   An open tab checks the account again when you come back to it, and every minute while it's on screen.
   Ticks from before the times were kept (0 on both sides) follow the old rule: the account is the record once this
   browser has synced with it; until then, a tick on either side wins. */
const GA_DIRTY = new Set();
let gaPushTimer = null, gaRetryTimer = null, gaChain = Promise.resolve();
const gaSynced = () => { try { return localStorage.getItem("gm-sync") === (Acct.user && Acct.user.id); } catch (e) { return false; } };
const gaLocal = () => { try { return JSON.parse(localStorage.getItem("gm-dirty") || "[]"); } catch (e) { return []; } };
const gaKeep = (ks) => { try { localStorage.setItem("gm-dirty", JSON.stringify([...new Set([...gaLocal(), ...ks])].slice(-200))); } catch (e) {} };
const gaDrop = (ks) => { try { const d = gaLocal().filter((k) => !ks.includes(k)); d.length ? localStorage.setItem("gm-dirty", JSON.stringify(d)) : localStorage.removeItem("gm-dirty"); } catch (e) {} };
const gaOk = (k) => k === "set" || /^[a-z0-9-]{1,60}$/.test(k);
// Called by med.js whenever a block's ticks or the notes settings change ("set" for settings)
function gaQueue(k) {
  gaKeep([k]); // remembered until the account has it, signed in or not
  if (!Acct.user || Acct.guest || !Acct.ready) return;
  GA_DIRTY.add(k);
  clearTimeout(gaPushTimer);
  gaPushTimer = setTimeout(gaPush, 800);
}
// One block, section by section: the newer change wins. With no times on either side, trust the account (trustR),
// or keep a tick from either side.
function gaMerge(L, R, trustR) {
  const one = (lr = {}, rr = {}, lt = {}, rt = {}) => {
    const v = {}, t = {};
    for (const id of new Set([...Object.keys(lr), ...Object.keys(rr)])) {
      const a = lr[id] || [], b = rr[id] || [], ta = lt[id] || [], tb = rt[id] || [], tr = trustR && id in rr;
      v[id] = []; t[id] = [];
      for (let i = 0; i < Math.max(a.length, b.length); i++) {
        const x = +ta[i] || 0, y = +tb[i] || 0;
        v[id][i] = x > y ? !!a[i] : y > x ? !!b[i] : tr ? !!b[i] : !!(a[i] || b[i]);
        t[id][i] = Math.max(x, y);
      }
    }
    return [v, t];
  };
  // Reviewed ticks (rev, times in t) and the course review sheet's picks (pin, times in pt) merge the same way
  const [rev, t] = one(L.rev, R.rev, L.t, R.t), [pin, pt] = one(L.pin, R.pin, L.pt, R.pt);
  return { rev, t, pin, pt };
}
const GA_F = ["rev", "t", "pin", "pt"];
const gaSame = (a, b) => JSON.stringify(a || {}) === JSON.stringify(b || {});
// Merge the account's rows (remote) into this browser for keys ks. Returns whether anything here changed;
// keys where the account is now behind are queued to save, keys already in step are dropped from gm-dirty.
function gaApply(remote, ks, dirty) {
  const synced = gaSynced(), done = [];
  let changed = false;
  for (const k of ks) {
    if (!gaOk(k)) continue;
    if (k === "set") {
      const R = remote.set, lt = +MEDSET.t || 0, rt = R ? +R.t || 0 : 0;
      if (R && (rt > lt || (rt === lt && synced && !dirty.has("set")))) {
        const before = JSON.stringify(MEDSET);
        Object.assign(MEDSET, R);
        if (JSON.stringify(MEDSET) !== before) { changed = true; try { localStorage.setItem("gm-med-set", JSON.stringify(MEDSET)); } catch (e) {} }
      }
      gaSame(MEDSET, R) ? done.push(k) : GA_DIRTY.add(k);
      continue;
    }
    const L = medS(k), R = remote[k], M = gaMerge(L, R || {}, synced && !dirty.has(k) && !!R);
    if (GA_F.some((f) => !gaSame(M[f], L[f]))) {
      changed = changed || !gaSame(M.rev, L.rev) || !gaSame(M.pin, L.pin);
      GA_F.forEach((f) => (L[f] = M[f]));
      try { localStorage.setItem("gm-med-" + k, JSON.stringify(L)); } catch (e) {}
    }
    R && GA_F.every((f) => gaSame(M[f], R[f])) ? done.push(k) : GA_DIRTY.add(k);
  }
  gaDrop(done.filter((k) => !GA_DIRTY.has(k)));
  return changed;
}
// Saves run one at a time
const gaPush = () => (clearTimeout(gaPushTimer), (gaChain = gaChain.then(gaPushNow, gaPushNow)));
async function gaPushNow() {
  const ks = [...GA_DIRTY].filter(gaOk);
  GA_DIRTY.clear();
  if (!ks.length || !Acct.user || Acct.guest || !Acct.ready) return;
  const uid = Acct.user.id, tbl = () => Acct.sb.schema("gamma").from("progress");
  const fail = (e) => { ks.forEach((k) => GA_DIRTY.add(k)); console.warn("Couldn't save your progress to your account:", e.message); clearTimeout(gaRetryTimer); gaRetryTimer = setTimeout(gaPush, 15000); };
  const { data, error } = await tbl().select("k,data").in("k", ks);
  if (error) return fail(error);
  if (!Acct.user || Acct.user.id !== uid) return;
  const changed = gaApply(Object.fromEntries((data || []).map((r) => [r.k, r.data || {}])), ks, new Set(ks));
  ks.forEach((k) => GA_DIRTY.delete(k)); // these go out now, merged
  const rows = ks.map((k) => ({ user_id: uid, k, data: k === "set" ? MEDSET : medS(k), updated_at: new Date().toISOString() }));
  const r = await tbl().upsert(rows);
  if (r.error) return fail(r.error);
  gaDrop(ks.filter((k) => !GA_DIRTY.has(k))); // a tick made during the save stays listed for the next one
  if (changed) gaPaint();
}
function gaPaint() { const y = window.scrollY; render(); window.scrollTo(0, y); }
async function gaPull(quiet) {
  if (!Acct.user || Acct.guest) return;
  const uid = Acct.user.id;
  const { data, error } = await Acct.sb.schema("gamma").from("progress").select("k,data");
  if (error) return console.warn("Couldn't load your progress:", error.message);
  if (!Acct.user || Acct.user.id !== uid) return;
  const remote = Object.fromEntries((data || []).map((r) => [r.k, r.data || {}]));
  const dirty = new Set([...gaLocal(), ...GA_DIRTY]), ks = new Set([...Object.keys(remote), ...dirty]);
  if (!gaSynced()) { // the first time this account is used in this browser: everything here is added to it
    ks.add("set");
    try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (/^gm-med-/.test(k) && k !== "gm-med-set") ks.add(k.slice(7)); } } catch (e) {}
  }
  const changed = gaApply(remote, ks, dirty);
  try { localStorage.setItem("gm-sync", uid); } catch (e) {}
  Acct.ready = true;
  if (GA_DIRTY.size) gaPush();
  if (!quiet || changed) gaPaint();
}
// Back on this tab (or every minute while it's on screen): pick up ticks made on another device.
// Leaving it: save what's waiting straight away.
let gaLast = 0;
function gaCheck() {
  if (document.hidden || !Acct.ready || Date.now() - gaLast < 5000) return;
  gaLast = Date.now();
  gaPull(true);
}
document.addEventListener("visibilitychange", () => { if (document.hidden) { if (GA_DIRTY.size) gaPush(); } else gaCheck(); });
window.addEventListener("focus", gaCheck);
window.addEventListener("pagehide", () => { if (GA_DIRTY.size) gaPush(); });
setInterval(gaCheck, 60000);

/* ---------- signed in or out ---------- */
async function acctEnter() {
  const uid = Acct.user && Acct.user.id;
  const { data, error } = await Acct.sb.rpc("my_sites");
  if (!Acct.user || Acct.user.id !== uid) return;
  const sites = error ? null : Array.isArray(data) ? data : [];
  Acct.sites = sites || [ACCT_SITE];
  if (sites && !sites.includes(ACCT_SITE)) {
    // Made on a sister site and not used here yet: nothing is loaded or saved until they accept.
    Acct.guest = true;
    if (!Acct.reset) location.hash = "#login/join";
    acctTop();
    if (hashParts()[0] === "login" || hashParts()[0] === "account") render();
    return;
  }
  Acct.guest = false;
  acctTop();
  gaNickLoad();
  await gaPull();
  if (typeof qsOnAcct === "function") qsOnAcct();
}
/* ---------- top bar: an outlined Log in button (plus Sign up), or your initial and name once you're logged in.
   Same buttons and menu as Project Infrared and Project UltraViolet, in Gamma's colours. ---------- */
const acctIsPhone = () => { try { return matchMedia("(max-width: 860px)").matches; } catch (e) { return false; } };
const acctName = () => { const u = Acct.user; return Acct.nick || (u && u.email ? u.email.split("@")[0] : "") || "?"; };
/* Nickname: one per account, kept in the shared sign-in (user_metadata.nickname), so a change here, on Project Infrared
   or on Project UltraViolet shows on all three. An account that set a name on Infrared before nicknames were shared
   brings it over the first time. */
const nickClean = (v) => String(v || "").replace(/\s+/g, " ").trim().slice(0, 30);
async function gaNickLoad() {
  const uid = Acct.user && Acct.user.id;
  if (!uid) return;
  let nk = "";
  try {
    const { data } = await Acct.sb.auth.getUser();
    if (data && data.user) nk = nickClean((data.user.user_metadata || {}).nickname);
  } catch (e) {}
  if (!nk) {
    try {
      const { data } = await Acct.sb.schema("public").from("user_prefs").select("username").eq("user_id", uid).maybeSingle();
      nk = nickClean(data && data.username);
      if (nk) Acct.sb.auth.updateUser({ data: { nickname: nk } }).then(() => {}, () => {});
    } catch (e) {}
  }
  if (!Acct.user || Acct.user.id !== uid) return;
  Acct.nick = nk;
  acctTop();
  if (hashParts()[0] === "account") render();
}
async function gaNickSave(v) {
  const nk = nickClean(v);
  const { error } = await Acct.sb.auth.updateUser({ data: { nickname: nk || null } });
  if (error) throw error;
  Acct.nick = nk;
  acctTop();
}
function acctTop() {
  const w = $("#tbacct");
  if (!w) return;
  closeAcctMenu();
  const inn = !!(Acct.user && !Acct.guest);
  if (inn) {
    const name = acctName();
    w.innerHTML = `<button type="button" class="tbme" id="mebtn" aria-expanded="false" aria-controls="mepop" aria-label="Your account, ${esc(name)}"><span class="tbini">${esc(name[0].toUpperCase())}</span><span class="tbname">${esc(name)}</span>${ico("caret", "tbcaret")}</button>`;
    $("#mebtn").onclick = (e) => { e.stopPropagation(); $("#mepop").hidden ? openAcctMenu() : closeAcctMenu(); };
    return;
  }
  w.innerHTML = `<a class="tblogin" id="loginbtn" href="#login" aria-expanded="false" aria-controls="mepop" aria-label="Log in" title="Log in">${ico("user")}<span>Log in</span></a>`;
  // One person button, no separate Sign up (Nali, Dec 27): on a phone it opens a small menu (Create an account, Log in);
  // on a computer it goes straight to Log in, which links to Create an account
  $("#loginbtn").onclick = (e) => {
    if (!acctIsPhone()) return;
    e.preventDefault();
    e.stopPropagation();
    $("#mepop").hidden ? openGuestMenu() : closeAcctMenu();
  };
}
// Sections ticked as reviewed in this browser, across every block
function acctReviewed() {
  let n = 0;
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (!/^gm-med-/.test(k) || k === "gm-med-set") continue;
      const rev = (JSON.parse(localStorage.getItem(k) || "{}") || {}).rev || {};
      Object.values(rev).forEach((a) => Array.isArray(a) && a.forEach((x) => x && n++));
    }
  } catch (e) {}
  return n;
}
function acctMenuShut() {
  if (typeof closeMega === "function") closeMega();
  if (typeof qsToolsMenu === "function") qsToolsMenu(false);
}
// Not logged in, on a phone: a green card with Create an account and Log in
function openGuestMenu() {
  acctMenuShut();
  const p = $("#mepop");
  p.innerHTML = `<div class="mehero meguest"><span class="mekick">${ico("user")}Free account</span><b class="metitle">Make Gamma yours</b><small class="mesub">Save your review ticks and pick up on any device.</small>
    <span class="meacts"><a class="mego" href="#login/signup">Create an account ${ico("chev")}</a><a class="meghost" href="#login">Log in</a></span></div>`;
  p.hidden = false;
  const lb = $("#loginbtn");
  if (lb) lb.setAttribute("aria-expanded", "true");
}
function openAcctMenu() {
  acctMenuShut();
  const p = $("#mepop"), name = acctName(), n = acctReviewed();
  const stats = typeof qico === "function" ? qico("stats") : ico("check");
  p.innerHTML = `<div class="mehero"><span class="meav">${esc(name[0].toUpperCase())}</span><span class="mehx"><small class="mehi">Signed in as</small><b>${esc(name)}</b><small>${n ? `${n.toLocaleString()} section${n === 1 ? "" : "s"} reviewed` : "Your review ticks follow you to any device"}</small></span></div>
    <div class="metiles"><a class="ttile" href="#account"><span class="ttico">${ico("user")}</span><span class="ttx"><strong>My account</strong><small>Your email, password and saved progress</small></span></a>
    <a class="ttile" href="#qs/stats"><span class="ttico">${stats}</span><span class="ttx"><strong>Question Suite stats</strong><small>Accuracy, trends and weak spots</small></span></a></div>
    <div class="mefoot"><a href="#account/password">${ico("key")}Change password</a><button type="button" data-me="logout">${ico("logout")}Log out</button></div>`;
  p.querySelector('[data-me="logout"]').onclick = () => { closeAcctMenu(); acctLogout().then(() => { if (["account", "login"].includes(hashParts()[0])) location.hash = "#home"; }); };
  p.hidden = false;
  $("#mebtn").setAttribute("aria-expanded", "true");
}
function closeAcctMenu() {
  const p = $("#mepop");
  if (!p || p.hidden) return;
  p.hidden = true;
  const b = $("#mebtn") || $("#loginbtn");
  if (b) b.setAttribute("aria-expanded", "false");
}
document.addEventListener("click", (e) => {
  const p = $("#mepop");
  if (!p || p.hidden) return;
  if (!e.target.closest("#mepop, #mebtn, #loginbtn") || e.target.closest("#mepop a")) closeAcctMenu();
});
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeAcctMenu(); });
window.addEventListener("hashchange", () => closeAcctMenu());
window.addEventListener("resize", () => { if ($("#loginbtn") && !acctIsPhone()) closeAcctMenu(); });
async function acctLogout() {
  if (GA_DIRTY.size) await gaPush();
  await Acct.sb.auth.signOut();
}

/* ---------- pages: #login (and its steps), #account ---------- */
const gaField = (id, label, type, auto, extra = "") => `<label class="gaf"><span>${label}</span><input id="${id}" type="${type}" autocomplete="${auto}" required ${extra}></label>`;
const gaPw = (id, label, auto) => gaField(id, label, "password", auto, 'minlength="8"');
const GA_VIEWS = {
  login: () => `<h1>Log in</h1>${Acct.note ? `<p class="note">${esc(Acct.note)}</p>` : `<p class="note">Save your review progress and pick up on any device.</p>`}
    <form data-f="login">${gaField("a_email", "Email", "email", "email")}${gaPw("a_pw", "Password", "current-password")}
    <p class="gaerr" role="alert"></p><button class="btn big" type="submit">Log in</button></form>
    <p class="gasis">Have an account on ${ACCT_SISTER_TXT}? It works here too.</p>
    <p class="gaalt"><a href="#login/forgot">Forgot your password?</a> · <a href="#login/signup">Create an account</a></p>${ssoLine()}${gaSisLogos()}`,
  signup: () => `<h1>Create your account</h1><p class="note">Free. Your review ticks follow you to any device.</p>
    <form data-f="signup">${gaField("a_email", "Email", "email", "email")}${gaPw("a_pw", "Password (8+ characters)", "new-password")}
    <label class="gacheck"><input id="a_terms" type="checkbox" required><span>I’m 16 or older, and I agree that Project Gamma keeps my email and my review progress in this account until I delete it.</span></label>
    <p class="gaerr" role="alert"></p><button class="btn big" type="submit">Create account</button></form>
    <p class="gaalt">Already have an account here, or on ${ACCT_SISTER_TXT}? <a href="#login">Log in</a></p>${ssoLine()}${gaSisLogos()}`,
  join: () => {
    if (!Acct.user) return GA_VIEWS.login();
    const meta = Acct.user.user_metadata || {}, from = ACCT_NAMES[meta.site] || acctOther();
    return `<h1>Welcome to Project Gamma</h1><p class="note">You’re signed in with ${from ? `the account you made on <b>${esc(from)}</b>` : "your account"}. Same email and password; your Project Gamma progress is kept separately.</p>
    <form data-f="join"><label class="gacheck"><input id="a_terms" type="checkbox" required><span>I’m 16 or older, and I agree that Project Gamma keeps my review progress in this account until I delete it.</span></label>
    <p class="gaerr" role="alert"></p><button class="btn big" type="submit">Continue</button></form>
    <p class="gaalt"><button type="button" class="galink" data-out>Not now, log me out</button></p>`;
  },
  existing: () => `<h1>Check your email</h1><p class="note">If <b>${esc(Acct.email)}</b> is new, we’ve sent an email to confirm it. If you already have an account here or on ${ACCT_SISTER_TXT}, log in with that email and password instead.</p>
    <a class="btn big" href="#login">Log in</a><p class="gaalt"><a href="#login/forgot">Forgot your password?</a></p>`,
  verify: () => `<h1>Check your email</h1><p class="note">We sent an email to <b>${esc(Acct.email)}</b>. Tap <b>Confirm my email</b> in it, or type the code here. Check spam if it isn’t there.</p>
    <form data-f="verify">${gaField("a_code", "Code from the email", "text", "one-time-code", 'inputmode="numeric" maxlength="12"')}
    <p class="gaerr" role="alert"></p><button class="btn big" type="submit">Confirm</button></form>`,
  confirmlink: () => `<h1>Confirm your email</h1><p class="note">One more tap and your account is ready.</p>
    <form data-f="confirmlink"><p class="gaerr" role="alert"></p><button class="btn big" type="submit">Confirm my email</button></form>`,
  forgot: () => `<h1>Reset your password</h1><p class="note">We’ll email you a link. Open it on this device and browser.</p>
    <form data-f="forgot">${gaField("a_email", "Email", "email", "email")}
    <p class="gaerr" role="alert"></p><button class="btn big" type="submit">Send reset link</button></form>
    <p class="gaalt"><a href="#login">Back to log in</a></p>`,
  password: () => `<h1>${Acct.reset ? "Choose a new password" : "Change your password"}</h1>
    <form data-f="password">${gaPw("a_pw", "New password (8+ characters)", "new-password")}${gaPw("a_pw2", "Confirm new password", "new-password")}
    <p class="gaerr" role="alert"></p><button class="btn big" type="submit">Save password</button></form>`,
  delete: () => `<h1>Delete your Project Gamma data?</h1><p class="note">${acctOther() ? `This removes your review progress from your account. Your login keeps working on ${esc(acctOther())}.` : "This removes your account and the review progress saved to it."} Ticks stay in this browser. This can’t be undone.</p>
    <form data-f="delete">${gaField("a_confirm", "Type DELETE to confirm", "text", "off")}
    <p class="gaerr" role="alert"></p><button class="btn big gadanger" type="submit">Delete</button></form>
    <p class="gaalt"><a href="#account">Cancel</a></p>`,
  msg: () => `<h1>${esc(Acct.msg[0])}</h1><p class="note">${Acct.msg[1]}</p><a class="btn big" href="#home">Go to the notes</a>`,
  off: () => `<h1>Log in</h1><p class="note">Accounts couldn’t load just now. Check your connection and reload the page.</p>`,
};
function gaShow(mode) {
  const v = !Acct.on ? "off" : GA_VIEWS[mode] ? mode : "login";
  $("#main").innerHTML = `<section class="logincard gacard">${LOGO(52)}${GA_VIEWS[v]()}</section>`;
  const f = $("#main form");
  if (f) f.onsubmit = (e) => (e.preventDefault(), gaSubmit(f.dataset.f, f));
  const out = $("#main [data-out]");
  if (out) out.onclick = () => acctLogout().then(() => (location.hash = "#login"));
  const first = $("#main input:not([type=checkbox])");
  if (first) first.focus();
}
PAGES.login = (mode) => {
  if (Acct.user && !Acct.guest && !["password", "msg"].includes(mode || "")) return (location.hash = "#account");
  if (Acct.guest && mode !== "password") mode = "join";
  if (!["password", "msg", "join"].includes(mode || "")) Acct.reset = false;
  gaShow(mode || "login");
  Acct.note = "";
};
PAGES.account = (mode) => {
  if (!Acct.known && Acct.on) return ($("#main").innerHTML = `<section class="logincard gacard">${LOGO(52)}<p class="note">Loading your account…</p></section>`);
  if (!Acct.user || Acct.guest) return (location.hash = "#login");
  if (mode === "delete" || mode === "password") return gaShow(mode);
  const other = acctOther();
  $("#main").innerHTML = `<section class="logincard gacard">${LOGO(52)}<h1>My account</h1>
    <p class="note">Signed in as <b>${esc(Acct.user.email)}</b>. Your review ticks are saved to this account and follow you to any device.</p>
    <form data-f="nick">${gaField("a_nick", "Nickname", "text", "nickname", `maxlength="30" placeholder="What should we call you?" value="${esc(Acct.nick || "")}"`).replace(" required", "")}
    <p class="gasis">Shown in the top bar. It’s the same on Project Infrared and Project UltraViolet.</p>
    <p class="gaerr" role="alert"></p><button class="btn" type="submit">Save nickname</button></form>
    ${other ? `<p class="gasis">This login also works on ${esc(other)}.</p>` : ""}
    <div class="gaacts"><a class="btn ghost" href="#account/password">Change password</a><button type="button" class="btn ghost" data-out>Log out</button></div>
    <p class="gaalt"><a href="#account/delete" class="gadel">Delete my Project Gamma data</a></p></section>`;
  $("#main [data-out]").onclick = () => acctLogout().then(() => (location.hash = "#home"));
  const nf = $('#main form[data-f="nick"]');
  nf.onsubmit = async (e) => {
    e.preventDefault();
    const er = nf.querySelector(".gaerr"), b = nf.querySelector("button");
    er.textContent = "";
    b.disabled = true;
    b.textContent = "Saving…";
    try { await gaNickSave($("#a_nick").value); b.textContent = "Saved"; setTimeout(() => { b.textContent = "Save nickname"; b.disabled = false; }, 1500); }
    catch (err) { er.textContent = gaErr(err); b.textContent = "Save nickname"; b.disabled = false; }
  };
};

const GA_ERRS = [
  [/invalid login/i, "That email and password don’t match. Check both, or reset your password."],
  [/email not confirmed/i, "Confirm your email first: tap the link we sent you, then log in."],
  [/rate limit|too many/i, "Too many tries. Wait a minute and try again."],
  [/password should|weak/i, "Pick a longer password: at least 8 characters."],
  [/token has expired|invalid.*(otp|token)/i, "That code didn’t work. Check it, or ask for a new email."],
  [/fetch|network/i, "Couldn’t reach the server. Check your connection and try again."],
];
const gaErr = (e) => (GA_ERRS.find(([re]) => re.test((e && e.message) || "")) || [, "Something went wrong. Try again."])[1];
async function gaSubmit(kind, f) {
  const err = f.querySelector(".gaerr"), btn = f.querySelector("button[type=submit]"), v = (id) => (f.querySelector("#" + id) || {}).value || "";
  const label = btn.textContent;
  err.textContent = "";
  btn.disabled = true;
  btn.textContent = "Working…";
  const done = (title, text) => ((Acct.msg = [title, text]), location.hash === "#login/msg" ? gaShow("msg") : (location.hash = "#login/msg"));
  try {
    if (kind === "login") {
      const { error } = await Acct.sb.auth.signInWithPassword({ email: v("a_email").trim(), password: v("a_pw") });
      if (error) throw error;
      return; // onAuthStateChange takes it from here
    } else if (kind === "signup") {
      if (!f.querySelector("#a_terms").checked) throw new Error("Please tick the box to create an account.");
      const email = (Acct.email = v("a_email").trim());
      const { data, error } = await Acct.sb.auth.signUp({ email, password: v("a_pw"), options: { emailRedirectTo: acctHome() + "?confirmed=1", data: { site: ACCT_SITE, terms_accepted_at: new Date().toISOString() } } });
      if (error) throw error;
      if (data.user && Array.isArray(data.user.identities) && !data.user.identities.length) return (location.hash = "#login/existing");
      if (!data.session) return (location.hash = "#login/verify");
      return;
    } else if (kind === "verify") {
      const { error } = await Acct.sb.auth.verifyOtp({ email: Acct.email, token: v("a_code").replace(/\D/g, ""), type: "signup" });
      if (error) throw error;
      return done("You’re in", "Your email is confirmed and you’re signed in. Tick sections as you review them and they’ll follow you to any device.");
    } else if (kind === "confirmlink") {
      const q = new URLSearchParams(location.search);
      // Only our own confirmation links (signup, email change)
      const type = q.get("type") === "email_change" ? "email_change" : "signup";
      const { data, error } = await Acct.sb.auth.verifyOtp({ token_hash: q.get("token_hash"), type });
      try { history.replaceState(null, "", location.pathname + "#login/msg"); } catch (e) {}
      if (error) return done("That link didn’t work", "It has expired or was already used. Try logging in: if your email is confirmed, you’re all set.");
      const em = data && data.user && data.user.email;
      return done("You’re in", `Your email is confirmed and you’re signed in${em ? ` as ${esc(em)}` : ""}. If that isn’t your email, log out now.`);
    } else if (kind === "join") {
      if (!f.querySelector("#a_terms").checked) throw new Error("Please tick the box to continue.");
      const { data, error } = await Acct.sb.rpc("join_site", { p_site: ACCT_SITE, p_consent: { terms: true, email_ok: false } });
      if (error) throw error;
      if (data !== true) {
        const s = await Acct.sb.rpc("my_sites");
        if (!(s.data || []).includes(ACCT_SITE)) throw new Error("That didn’t go through. Try again.");
      }
      Acct.guest = false;
      Acct.sites = Array.from(new Set([...(Acct.sites || []), ACCT_SITE]));
      acctTop();
      await gaPull();
      return done("You’re all set", "Tick sections as you review them and they’ll follow you to any device.");
    } else if (kind === "forgot") {
      const { error } = await Acct.sb.auth.resetPasswordForEmail(v("a_email").trim(), { redirectTo: acctHome() + "?reset=1" });
      if (error) throw error;
      return done("Check your email", "If there’s an account for that address, a reset link is on its way. It works on Project Gamma, Project Infrared and Project UltraViolet alike.");
    } else if (kind === "password") {
      if (v("a_pw") !== v("a_pw2")) throw new Error("The two passwords don’t match.");
      const { error } = await Acct.sb.auth.updateUser({ password: v("a_pw") });
      if (error) throw error;
      const wasReset = Acct.reset;
      Acct.reset = false;
      if (Acct.guest) return (location.hash = "#login/join");
      return done("Password saved", wasReset ? "You’re signed in. Use your new password next time you log in, here or on the sister sites." : "Use your new password next time you log in, here or on the sister sites.");
    } else if (kind === "delete") {
      if (v("a_confirm").trim() !== "DELETE") throw new Error("Type DELETE in capitals to confirm.");
      const other = acctOther();
      clearTimeout(gaPushTimer);
      GA_DIRTY.clear();
      const { error } = await Acct.sb.rpc("leave_site", { p_site: ACCT_SITE });
      if (error) throw error;
      try { localStorage.removeItem("gm-sync"); } catch (e) {}
      await Acct.sb.auth.signOut({ scope: "local" });
      return done(other ? "Your Project Gamma data is deleted" : "Your account is deleted", other ? `Your review progress has been removed from your account. Your login still works on ${esc(other)}.` : "Your account and the progress saved to it have been removed. Your ticks are still in this browser.");
    }
  } catch (e) {
    err.textContent = gaErr(e);
  }
  btn.disabled = false;
  btn.textContent = label;
}

function acctInit() {
  if (!window.supabase || !window.supabase.createClient) return acctTop();
  const qs = new URLSearchParams(location.search);
  // A real reset link arrives with type=recovery in the fragment; ?reset=1 alone shouldn't open the form
  const fromReset = !!qs.get("reset") && /(^|[#&])type=recovery(&|$)/.test(location.hash);
  Acct.sb = window.supabase.createClient(GA_CFG.url, GA_CFG.key, { auth: { persistSession: true, detectSessionInUrl: true } });
  Acct.on = true;
  Acct.sb.auth.onAuthStateChange((ev, session) => {
    const was = Acct.user && Acct.user.id;
    Acct.user = session ? session.user : null;
    Acct.known = true;
    if (ev === "PASSWORD_RECOVERY" || (fromReset && session && !Acct.resetShown)) {
      Acct.resetShown = Acct.reset = true;
      setTimeout(() => { try { history.replaceState(null, "", location.pathname + "#login/password"); } catch (e) {} render(); }, 0);
    }
    // Supabase advises not awaiting other Supabase calls inside this callback
    if (Acct.user && Acct.user.id !== was) {
      Acct.ready = false;
      // Just logged in (or signed up without needing to confirm): back to the notes
      const p = hashParts();
      if (p[0] === "login" && (!p[1] || p[1] === "signup") && !Acct.reset) location.hash = "#home";
      setTimeout(acctEnter, 0);
      setTimeout(ssoOnSignIn, 0);
    } else if (!Acct.user && was) {
      Acct.guest = false;
      Acct.nick = "";
      Acct.sites = null;
      Acct.ready = false;
      acctTop();
      if (typeof qsOnAcct === "function") qsOnAcct();
      if (hashParts()[0] === "account") location.hash = "#login";
    }
  });
  Acct.sb.auth.getSession().then(({ data }) => {
    Acct.known = true;
    if (!data.session && hashParts()[0] === "qs") render();
    ssoRun(!!data.session);
    if (qs.get("confirmed")) try { history.replaceState(null, "", location.pathname + location.hash); } catch (e) {}
    // Links from our emails: ?token_hash=…&type=signup asks for one tap (so email scanners can't use the link up)
    if (qs.get("token_hash")) {
      if (data.session) { try { history.replaceState(null, "", location.pathname + "#home"); } catch (e) {} }
      else location.hash = "#login/confirmlink";
    } else if (qs.get("error_description") || new URLSearchParams(location.hash.slice(1)).get("error_description")) {
      try { history.replaceState(null, "", location.pathname + "#login/msg"); } catch (e) {}
      Acct.msg = ["That link didn’t work", "It has expired or was already used. Links expire after an hour and work once; ask for a new one if you need to."];
      render();
    } else if (["account"].includes(hashParts()[0])) render();
  });
  acctTop();
}
