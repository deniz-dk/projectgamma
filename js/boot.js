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
  });
  // Search finder: the Search button, "/" or Ctrl/Cmd+K
  $("#searchbtn").onclick = openSearch;
  $("#pq").oninput = runSearch;
  $("#pq").onkeydown = (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); moveSel(1); }
    else if (e.key === "ArrowUp") { e.preventDefault(); moveSel(-1); }
    else if (e.key === "Enter") { const a = document.querySelector('#pres .pitem[aria-selected="true"]'); if (a) { e.preventDefault(); go(a.getAttribute("href").slice(1)); closeSearch(); } }
  };
  $("#pclose").onclick = closeSearch;
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { closeMega(); closeSearch(); return; }
    const typing = e.target.closest && e.target.closest("input, textarea, select, [contenteditable]");
    if (!typing && (e.key === "/" || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k"))) { e.preventDefault(); openSearch(); }
  });
  render();
})();
