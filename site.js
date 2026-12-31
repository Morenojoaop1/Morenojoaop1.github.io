(function () {
  var raiz = document.documentElement;
  var $ = function (id) { return document.getElementById(id); };

  var tema = $("tema");
  if (tema) tema.addEventListener("click", function () {
    var escuro = raiz.dataset.theme ? raiz.dataset.theme === "dark"
      : matchMedia("(prefers-color-scheme: dark)").matches;
    raiz.dataset.theme = escuro ? "light" : "dark";
    try { localStorage.setItem("tema", raiz.dataset.theme); } catch (e) {}
  });

  var pdf = $("pdf");
  if (pdf) pdf.addEventListener("click", function () { window.print(); });

  /* destaca no menu lateral a seção visível (só na página do currículo) */
  var menu = [].slice.call(document.querySelectorAll(".secoes a"));
  if (!menu.length) return;
  var marcar = function (id) {
    menu.forEach(function (a) {
      a.setAttribute("aria-current", a.getAttribute("href") === "#" + id ? "true" : "false");
    });
  };
  marcar("sobre");
  if (!("IntersectionObserver" in window)) return;
  var obs = new IntersectionObserver(function (es) {
    var vis = es.filter(function (e) { return e.isIntersecting; })
      .sort(function (a, b) { return a.boundingClientRect.top - b.boundingClientRect.top; })[0];
    if (vis) marcar(vis.target.id);
  }, { rootMargin: "-15% 0px -70% 0px" });
  menu.forEach(function (a) {
    var s = document.querySelector(a.getAttribute("href"));
    if (s) obs.observe(s);
  });
})();
