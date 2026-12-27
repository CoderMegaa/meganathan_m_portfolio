/* Shared behaviour for index.html and solution.html:
   menu, scroll line, reveal, ribbons, pointer effects, journey line, contact form. */
(function () {
  "use strict";

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clamp = (value) => Math.max(0, Math.min(1, value));

  /* ---------- Reveal on scroll ----------
     Checks positions rather than waiting for each element to cross the screen,
     so nothing stays hidden after a fast scroll or a jump to a section. */
  let hiddenItems = $$(".rv");
  function reveal() {
    const edge = window.innerHeight * 0.94;
    hiddenItems = hiddenItems.filter((el) => {
      if (!reduceMotion && el.getBoundingClientRect().top > edge) return true;
      el.classList.add("in");
      // After arriving, cards switch from arrival timing to hover timing
      if (el.classList.contains("tile")) setTimeout(() => el.classList.add("settled"), 1700);
      return false;
    });
  }

  /* ---------- Menu: gradient pill follows the pointer and the current section ---------- */
  const menu = $(".menu");
  const pill = $(".menu-pill");
  const links = $$("a", menu);
  let current = null;

  function movePill() {
    const started = performance.now();
    // Links change width while their icon opens, so keep measuring until that ends
    (function follow() {
      const target = $("a:hover", menu) || current;
      menu.classList.toggle("has-pill", Boolean(target));
      if (target) {
        pill.style.left = target.offsetLeft + "px";
        pill.style.width = target.offsetWidth + "px";
      }
      if (performance.now() - started < 520) requestAnimationFrame(follow);
    })();
  }

  function setCurrent(link) {
    if (link === current) return;
    if (current) { current.classList.remove("on"); current.removeAttribute("aria-current"); }
    current = link;
    if (current) { current.classList.add("on"); current.setAttribute("aria-current", "true"); }
    movePill();
  }

  links.forEach((link) => link.addEventListener("mouseenter", movePill));
  menu.addEventListener("mouseleave", movePill);

  const collapse = $("#mainNav");
  collapse.addEventListener("click", (event) => {
    if (event.target.closest("a") && collapse.classList.contains("show") && window.bootstrap) {
      bootstrap.Collapse.getOrCreateInstance(collapse).hide();
    }
  });

  /* ---------- Scroll line: shows progress, jumps to sections, can be dragged ---------- */
  const rail = $(".rail");
  const sections = $$("[data-section]");
  const isHome = Boolean($("#about"));
  const maxScroll = () => Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const topOf = (el) => el.getBoundingClientRect().top + window.scrollY;

  sections.forEach((section) => {
    const dot = document.createElement("a");
    dot.href = "#" + section.id;
    dot.tabIndex = -1; // the menu offers the same links to keyboard users
    const label = document.createElement("span");
    label.textContent = section.dataset.section;
    dot.append(label);
    rail.append(dot);
  });
  const dots = $$("a", rail);

  function placeDots() {
    dots.forEach((dot, i) => { dot.style.top = clamp(topOf(sections[i]) / maxScroll()) * 100 + "%"; });
  }

  let dragging = false;
  const dragTo = (event) => {
    const box = rail.getBoundingClientRect();
    window.scrollTo({ top: clamp((event.clientY - box.top) / box.height) * maxScroll(), behavior: "instant" });
  };
  rail.addEventListener("pointerdown", (event) => {
    if (event.target.closest("a")) return;
    event.preventDefault();
    dragging = true;
    rail.setPointerCapture(event.pointerId);
    dragTo(event);
  });
  rail.addEventListener("pointermove", (event) => { if (dragging) dragTo(event); });
  ["pointerup", "pointercancel"].forEach((name) => rail.addEventListener(name, () => { dragging = false; }));

  /* ---------- Updates on scroll ---------- */
  const journey = $("#journeyList");
  const journeyLine = $("#journeyLine");
  let labelTimer;

  function onScroll() {
    reveal();
    const marker = window.scrollY + window.innerHeight * 0.4;
    let active = 0;
    sections.forEach((section, i) => { if (marker >= topOf(section)) active = i; });
    rail.style.setProperty("--p", clamp(window.scrollY / maxScroll()));
    dots.forEach((dot, i) => {
      dot.classList.toggle("on", i <= active);
      dot.classList.toggle("cur", i === active);
    });
    if (isHome) setCurrent(links.find((link) => link.hash === "#" + sections[active].id) || null);
    if (journeyLine && !reduceMotion) {
      const box = journey.getBoundingClientRect();
      const drawn = clamp((window.innerHeight * 0.7 - box.top) / box.height);
      journeyLine.style.clipPath = "inset(0 -60px " + (1 - drawn) * 100 + "% -60px)";
    }
  }

  let queued = false;
  window.addEventListener("scroll", () => {
    rail.classList.add("show");
    clearTimeout(labelTimer);
    labelTimer = setTimeout(() => rail.classList.remove("show"), 900);
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; onScroll(); });
  }, { passive: true });
  const refresh = () => { placeDots(); onScroll(); movePill(); };
  window.addEventListener("resize", refresh);
  window.addEventListener("load", refresh);
  if (!isHome) setCurrent(links.find((link) => link.hash === "#solutions"));
  refresh();

  /* ---------- Cards: every value eases toward the pointer, frame by frame ----------
     The card leans, its light and border turn to the pointer, and all of it
     glides back when the pointer leaves. */
  const LEAN = 6;   // degrees
  const LIFT = 10;  // pixels
  const EASE = 7;   // higher follows the pointer faster
  const moving = new Map();
  let litTile = null;
  let lastFrame = 0;

  $$(".tile").forEach((tile) => {
    ["tile-glow", "tile-hold", "tile-sheen"].forEach((name) => {
      const layer = document.createElement("span");
      layer.className = name;
      layer.setAttribute("aria-hidden", "true");
      tile.append(layer);
    });
  });

  function stateOf(tile) {
    if (!moving.has(tile)) {
      // Measured while the card is at rest, in page coordinates
      const box = tile.getBoundingClientRect();
      const rest = { lift: 0, tx: 0, ty: 0, mx: box.width / 2, my: 0, angle: 0 };
      moving.set(tile, {
        left: box.left + window.scrollX, top: box.top + window.scrollY, w: box.width, h: box.height,
        rest, now: { ...rest }, goal: { ...rest }
      });
    }
    return moving.get(tile);
  }

  function light(tile) {
    if (tile === litTile) return;
    if (litTile) {
      litTile.classList.remove("lit");
      const old = moving.get(litTile);
      if (old) old.goal = { ...old.rest, angle: old.now.angle };
    }
    litTile = tile;
    if (!tile) return;
    tile.classList.add("lit");
    if (reduceMotion) return;
    const state = stateOf(tile);
    state.goal.lift = 1;
    if (moving.size === 1) { lastFrame = performance.now(); requestAnimationFrame(animateTiles); }
  }

  function aim(tile, event) {
    const state = moving.get(tile);
    if (!state) return;
    const x = clamp((event.pageX - state.left) / state.w);
    const y = clamp((event.pageY - state.top) / state.h);
    const goal = state.goal;
    goal.tx = x * 2 - 1;
    goal.ty = y * 2 - 1;
    goal.mx = x * state.w;
    goal.my = y * state.h;
    // Turn the border the short way round
    const angle = Math.atan2(goal.ty, goal.tx) * 180 / Math.PI;
    goal.angle = state.now.angle + ((angle - state.now.angle) % 360 + 540) % 360 - 180;
  }

  function animateTiles(time) {
    const step = 1 - Math.exp(-EASE * Math.min(0.05, Math.max(0, time - lastFrame) / 1000));
    lastFrame = time;
    moving.forEach((state, tile) => {
      const { now, goal } = state;
      let distance = 0;
      Object.keys(now).forEach((key) => {
        const gap = goal[key] - now[key];
        now[key] += gap * step;
        distance = Math.max(distance, Math.abs(gap) * (key === "mx" || key === "my" || key === "angle" ? 0.01 : 1));
      });
      if (tile !== litTile && distance < 0.002) {
        tile.style.transform = "";
        ["--mx", "--my", "--tx", "--ty"].forEach((name) => tile.style.removeProperty(name));
        moving.delete(tile);
        return;
      }
      tile.style.transform = "perspective(1000px) translate3d(0," + (-LIFT * now.lift).toFixed(2) + "px,0) rotateX(" +
        (-now.ty * LEAN).toFixed(3) + "deg) rotateY(" + (now.tx * LEAN).toFixed(3) + "deg)";
      tile.style.setProperty("--mx", now.mx.toFixed(1) + "px");
      tile.style.setProperty("--my", now.my.toFixed(1) + "px");
      tile.style.setProperty("--tx", now.tx.toFixed(3));
      tile.style.setProperty("--ty", now.ty.toFixed(3));
      tile.style.setProperty("--a", now.angle.toFixed(1) + "deg");
    });
    if (moving.size) requestAnimationFrame(animateTiles);
  }

  /* ---------- Pointer: cards and the hero devices ---------- */
  const tilt = $(".tilt");
  document.addEventListener("pointermove", (event) => {
    if (event.pointerType === "touch") return;
    const hovered = event.target.closest ? event.target.closest(".tile") : null;
    // Wait until a card has finished arriving
    const tile = hovered && (reduceMotion || hovered.classList.contains("settled")) ? hovered : null;
    light(tile);
    if (reduceMotion) return;
    if (tile) aim(tile, event);
    if (tilt) {
      tilt.style.setProperty("--rx", (event.clientX / window.innerWidth - 0.5).toFixed(3));
      tilt.style.setProperty("--ry", (event.clientY / window.innerHeight - 0.5).toFixed(3));
    }
  }, { passive: true });
  document.documentElement.addEventListener("pointerleave", () => light(null));
  // Keyboard users get the same highlight
  document.addEventListener("focusin", (event) => {
    if (event.target.matches(".tile:focus-visible")) light(event.target);
  });
  document.addEventListener("focusout", (event) => { if (event.target === litTile) light(null); });

  /* ---------- Flowing ribbons that bend toward the pointer ---------- */
  $$("canvas.ribbons").forEach((canvas) => {
    const ctx = canvas.getContext("2d");
    const pointer = { x: 0.7, y: 0.45 };
    const target = { x: 0.7, y: 0.45 };
    const LINES = 46;
    let running = false;

    canvas.parentElement.addEventListener("pointermove", (event) => {
      const box = canvas.getBoundingClientRect();
      target.x = (event.clientX - box.left) / box.width;
      target.y = (event.clientY - box.top) / box.height;
    }, { passive: true });

    function draw(now) {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
      pointer.x += (target.x - pointer.x) * 0.04;
      pointer.y += (target.y - pointer.y) * 0.04;
      ctx.clearRect(0, 0, w, h);
      const colour = ctx.createLinearGradient(0, 0, w, 0);
      colour.addColorStop(0, "#2350f0");
      colour.addColorStop(0.4, "#8b3fe0");
      colour.addColorStop(0.72, "#ff5c93");
      colour.addColorStop(1, "#ffb223");
      ctx.strokeStyle = colour;
      ctx.lineWidth = 1.3;
      const time = now / 4200;
      const step = w < 700 ? 8 : 20;
      for (let i = 0; i < LINES; i++) {
        const k = i / LINES;
        ctx.globalAlpha = 0.08 + 0.42 * Math.sin(k * Math.PI) ** 2;
        ctx.beginPath();
        for (let x = 0; x <= w + step; x += step) {
          const u = x / w;
          const near = Math.exp(-(((u - pointer.x) * 3.2) ** 2));
          const y = h * 0.6
            + Math.sin(u * 4.2 + time + k * 1.7) * h * 0.17
            + Math.sin(u * 8.5 - time * 1.3 + k * 3.4) * h * 0.055
            + (k - 0.5) * h * (0.16 + 0.42 * Math.sin(u * 3 + time * 0.6) ** 2)
            + (pointer.y - 0.6) * h * 0.34 * near;
          if (x) ctx.lineTo(x, y); else ctx.moveTo(x, y);
        }
        ctx.stroke();
      }
      if (running) requestAnimationFrame(draw);
    }

    if (reduceMotion || !("IntersectionObserver" in window)) {
      requestAnimationFrame(draw);
      return;
    }
    // Draw only while the ribbons are on screen
    new IntersectionObserver((entries) => {
      const visible = entries[entries.length - 1].isIntersecting;
      if (visible && !running) { running = true; requestAnimationFrame(draw); }
      if (!visible) running = false;
    }).observe(canvas);
  });

  /* ---------- Rotating job title: two rounds, then rests on the first ---------- */
  const rotator = $("#role-rotator");
  const roles = ["Full-Stack Developer", "Web, Mobile & ERP Solutions", "Python & Django Developer", "Flutter App Developer"];
  if (rotator && !reduceMotion) {
    let turn = 0;
    const timer = setInterval(() => {
      turn += 1;
      rotator.classList.add("is-out");
      setTimeout(() => {
        rotator.textContent = roles[turn % roles.length];
        rotator.classList.remove("is-out");
      }, 380);
      if (turn >= roles.length * 2) clearInterval(timer);
    }, 3200);
  }

  /* ---------- Contact form ----------
     GitHub Pages has no server, so the form opens the visitor's email app
     with the message already written. */
  const form = $("#contactForm");
  if (!form) return;

  // Arriving from a details page fills in the subject
  const topic = new URLSearchParams(window.location.search).get("topic");
  if (topic) form.elements.subject.value = "Enquiry: " + topic.slice(0, 80);

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    form.classList.add("was-validated");
    if (!form.checkValidity()) {
      form.querySelector(":invalid").focus();
      return;
    }
    const data = new FormData(form);
    const body = data.get("message") + "\n\n" + data.get("name") + "\n" + data.get("email");
    window.location.href = "mailto:" + form.dataset.to +
      "?subject=" + encodeURIComponent(data.get("subject")) +
      "&body=" + encodeURIComponent(body);
    $("#formStatus").textContent = "Your email app should now be open. If it isn't, please write to " + form.dataset.to + ".";
  });
})();
