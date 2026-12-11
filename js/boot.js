/* ---------- start ---------- */
(function boot() {
  let t = "auto";
  try { t = localStorage.getItem("gm-theme") || "auto"; } catch (e) {}
  setTheme(t);
  $("#themebtn").onclick = () => {
    const cur = document.documentElement.dataset.theme || "auto";
    setTheme({ auto: "light", light: "dark", dark: "auto" }[cur]);
  };
  $("#q").oninput = buildNav;
  // Phone: the search button opens the sidebar as a full-screen menu
  $(".drawerbtn").onclick = () => {
    document.documentElement.classList.add("drawer");
    setTimeout(() => $("#q").focus(), 50);
  };
  $(".drawerclose").onclick = () => document.documentElement.classList.remove("drawer");
  document.addEventListener("keydown", (e) => e.key === "Escape" && document.documentElement.classList.remove("drawer"));
  render();
})();
