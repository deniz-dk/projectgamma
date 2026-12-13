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
