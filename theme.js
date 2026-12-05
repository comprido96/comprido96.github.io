// Light/dark theme switch. The saved choice is applied before first paint by an
// inline snippet in each page's <head>; this file wires up the header button.
(function () {
  var root = document.documentElement;
  var themeColor = { dark: "#070a08", light: "#f2f2f0" };

  function current() {
    return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function sync() {
    var theme = current();
    var italian = root.getAttribute("lang") === "it";
    var label;
    if (italian) {
      label = theme === "dark" ? "Passa al tema chiaro" : "Passa al tema scuro";
    } else {
      label = theme === "dark" ? "Switch to light theme" : "Switch to dark theme";
    }
    document.querySelectorAll(".theme-toggle").forEach(function (button) {
      button.hidden = false;
      button.setAttribute("aria-label", label);
      button.setAttribute("title", label);
    });
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", themeColor[theme]);
  }

  document.addEventListener("click", function (event) {
    var button = event.target.closest(".theme-toggle");
    if (!button) return;
    var next = current() === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) { /* storage blocked: choice lasts this page only */ }
    sync();
  });

  document.addEventListener("languagechange", sync);

  sync();
})();
