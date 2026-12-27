/* ---------- start ---------- */
(function boot() {
  let t = "auto";
  try { t = localStorage.getItem("gm-theme") || "auto"; } catch (e) {}
  setTheme(t);
  $("#themebtn").onclick = () => {
    const cur = document.documentElement.dataset.theme || "auto";
    setTheme({ auto: "light", light: "dark", dark: "auto" }[cur]);
  };
  // Explore menu
  $("#explorebtn").onclick = () => ($("#mega").hidden ? openMega() : closeMega());
  document.addEventListener("click", (e) => {
    if (!$("#mega").hidden && !e.target.closest("#mega, #explorebtn")) closeMega();
    if (!$("#palette").hidden && !e.target.closest(".pbox, #searchbtn")) closeSearch();
    // The block outline: the lecture bar opens it (a drawer on phones); the X, a tap outside or Escape closes it
    if (e.target.closest(".lbar .obtn")) openOutline(!document.body.classList.contains("outline-open"));
    else if (document.body.classList.contains("outline-open") && (e.target.closest(".oclose") || !e.target.closest("#side"))) openOutline(false);
  });
  // Search finder: the Search button, "/" or Ctrl/Cmd+K
  $("#searchbtn").onclick = openSearch;
  $("#pq").oninput = searchInput;
  $("#pres").addEventListener("click", (e) => { const a = e.target.closest("a.pitem, a.pgl"); if (a) searchFollow(a, e); });
  $("#pq").onkeydown = (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); moveSel(1); }
    else if (e.key === "ArrowUp") { e.preventDefault(); moveSel(-1); }
    else if (e.key === "Enter") { if (searchEnter()) e.preventDefault(); }
  };
  $("#pclose").onclick = closeSearch;
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { closeMega(); closeSearch(); openOutline(false); return; }
    const typing = e.target.closest && e.target.closest("input, textarea, select, [contenteditable]");
    if (!typing && (e.key === "/" || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k"))) { e.preventDefault(); openSearch(); }
  });
  acctInit();
  render();
})();

/* ---------- new versions: a saved copy of the page reloads itself once a newer one is live ----------
   The home-screen app (and Safari) can keep showing an old copy of the page. build.py writes the page's version
   into GM_BUILD and into version.txt; when they differ, the page loads the new one. It waits while you're typing
   or answering a Question Suite set, and tries once per version, so a stubborn cache can't make it loop. */
const GM_BUILD = "{{BUILD}}";
let gmVerAt = 0;
async function gmCheckVersion() {
  if (!/^[0-9a-f]{12}$/.test(GM_BUILD) || location.protocol !== "https:" || Date.now() - gmVerAt < 60000) return;
  gmVerAt = Date.now();
  try {
    const r = await fetch("version.txt?t=" + Date.now(), { cache: "no-store" });
    if (!r.ok) return;
    const v = (await r.text()).trim();
    if (!/^[0-9a-f]{12}$/.test(v) || v === GM_BUILD) return;
    const busy = /^#qs\/run\//.test(location.hash) || (document.activeElement && document.activeElement.closest && document.activeElement.closest("input, textarea, select, [contenteditable]"));
    // links from emails carry their own query (sign-up, reset); leave those alone
    const plain = !location.search || /^\?v=[0-9a-f]{12}$/.test(location.search);
    if (busy || !plain) return (gmVerAt = 0);
    try { if (sessionStorage.getItem("gm-reloaded") === v) return; sessionStorage.setItem("gm-reloaded", v); } catch (e) { return; }
    location.replace(location.pathname + "?v=" + v + location.hash);
  } catch (e) {}
}
gmCheckVersion();
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") gmCheckVersion(); });
window.addEventListener("pageshow", (e) => { if (e.persisted) gmCheckVersion(); });
