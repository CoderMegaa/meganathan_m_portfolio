/* Fills solution.html with the entry named in the address (?s=<id>).
   Runs before main.js, so the new content also gets its animations. */
(function () {
  "use strict";

  const id = new URLSearchParams(window.location.search).get("s");
  const solution = SOLUTIONS.find((item) => item.id === id);
  if (!solution) {
    window.location.replace("index.html#solutions");
    return;
  }

  const get = (name) => document.getElementById(name);
  const isService = solution.type === "service";
  const fullTitle = (item) => item.title.join(" ");

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }
  function icon(name, weight = "duotone") {
    const node = el("i", "ph-" + weight + " ph-" + name);
    node.setAttribute("aria-hidden", "true");
    return node;
  }
  function badge(name) {
    const node = el("span", "ico");
    node.append(icon(name));
    return node;
  }
  function heading(target, parts) {
    get(target).append(parts[0] + " ", el("span", "gt", parts[1]));
  }
  function checkList(target, items) {
    items.forEach((text) => {
      const item = el("li");
      item.append(icon("check-circle"), el("span", "", text));
      get(target).append(item);
    });
  }

  /* ---------- Page details ---------- */
  document.title = fullTitle(solution) + " | Meganathan M";
  document.querySelector('meta[name="description"]').content = solution.tagline;
  heading("s-title", solution.title);
  heading("s-flow-title", solution.flowTitle);
  get("s-tagline").textContent = solution.tagline;
  get("s-why").textContent = solution.why;
  get("s-icon").append(icon(solution.icon));
  get("s-mine-title").textContent = isService ? "How I can help" : "My experience";
  get("s-mine").textContent = solution.mine;
  document.querySelectorAll("[data-discuss]").forEach((link) => {
    link.href = "index.html?topic=" + encodeURIComponent(fullTitle(solution)) + "#contact";
  });

  checkList("s-web", solution.web);
  checkList("s-mobile", solution.mobile);
  checkList("s-quality", solution.quality);

  solution.flow.forEach(([name, title, text], i) => {
    const step = el("li", "rv");
    step.style.setProperty("--d", i);
    step.append(icon(name), el("b", "", title), el("span", "", text));
    get("s-flow").append(step);
  });

  solution.modules.forEach(([name, title, text], i) => {
    const column = el("div", "col-md-6 col-lg-4");
    const tile = el("div", "tile h-100 rv");
    tile.style.setProperty("--n", i);
    tile.style.setProperty("--d", i % 3);
    tile.append(badge(name), el("h3", "", title), el("p", "", text));
    column.append(tile);
    get("s-modules").append(column);
  });

  solution.tech.forEach((text) => get("s-tech").append(el("li", "", text)));

  /* ---------- The next three solutions ---------- */
  const start = SOLUTIONS.indexOf(solution);
  [1, 2, 3].forEach((offset) => {
    const item = SOLUTIONS[(start + offset) % SOLUTIONS.length];
    const column = el("div", "col-md-6 col-lg-4");
    const tile = el("a", "tile h-100 rv");
    tile.href = "solution.html?s=" + item.id;
    tile.style.setProperty("--n", offset);
    tile.style.setProperty("--d", offset - 1);
    const meta = el("span", "meta");
    const go = el("span", "go");
    go.append(icon("arrow-right", "bold"));
    meta.append(el("span", "", "View details"), go);
    tile.append(badge(item.icon), el("h3", "", fullTitle(item)), el("p", "", item.tagline), meta);
    column.append(tile);
    get("s-related").append(column);
  });
})();
