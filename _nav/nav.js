/*
 * Навігатор репо. Підключення на сторінці (data-root — шлях до кореня репо):
 *   <script src="../_nav/nav.js" data-root="../" defer></script>
 * Стилі та дерево скрипт підвантажує сам. Без fetch, тому працює і з диска.
 */
(function () {
  var script = document.currentScript;
  var root = script.getAttribute("data-root") || "./";
  if (root.slice(-1) !== "/") root += "/";

  var css = document.createElement("link");
  css.rel = "stylesheet";
  css.href = root + "_nav/nav.css";
  document.head.appendChild(css);

  var tree = document.createElement("script");
  tree.src = root + "_nav/tree.js";
  tree.onload = render;
  document.head.appendChild(tree);

  // "/тека/" і "/тека/index.html" — одна сторінка; Pages також віддає "page" замість "page.html".
  function normalize(pathname) {
    var p = decodeURIComponent(pathname);
    if (p.slice(-1) === "/") p += "index.html";
    return p.replace(/\.html$/, "");
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function list(pages) {
    var ul = el("ul");
    pages.forEach(function (page) {
      var li = el("li");
      var a = el("a", "", page.title);
      a.href = root + page.path;
      var target = new URL(a.href);
      if (normalize(target.pathname) === normalize(location.pathname) &&
          target.search === location.search && !target.hash) {
        a.setAttribute("aria-current", "page");
      }
      li.appendChild(a);
      if (page.children && page.children.length) li.appendChild(list(page.children));
      ul.appendChild(li);
    });
    return ul;
  }

  function render() {
    var nav = el("nav");
    nav.id = "repo-nav";
    nav.setAttribute("aria-label", "Навігатор репо");

    (window.NAV_TREE || []).forEach(function (group) {
      nav.appendChild(el("p", "repo-nav-branch", group.branch));
      nav.appendChild(list(group.pages));
    });

    var toggle = el("button", "", "☰");
    toggle.id = "repo-nav-toggle";
    toggle.type = "button";
    toggle.setAttribute("aria-label", "Показати або сховати навігатор");
    toggle.setAttribute("aria-expanded", "false");
    toggle.addEventListener("click", function () {
      var open = document.documentElement.classList.toggle("repo-nav-open");
      toggle.setAttribute("aria-expanded", String(open));
    });

    // На телефоні після переходу за посиланням (зокрема на якір тієї ж сторінки) меню ховається.
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        document.documentElement.classList.remove("repo-nav-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });

    document.documentElement.classList.add("has-repo-nav");
    document.body.appendChild(toggle);
    document.body.appendChild(nav);
  }
})();
