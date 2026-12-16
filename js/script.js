(function () {
  "use strict";

  /* ---------- Header: solid background once the page scrolls ---------- */
  const header = document.querySelector(".site-header");

  /* ---------- Mobile navigation ---------- */
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("site-nav");

  function setNav(open) {
    toggle.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("is-open", open);
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      setNav(toggle.getAttribute("aria-expanded") !== "true");
    });

    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setNav(false);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        setNav(false);
        toggle.focus();
      }
    });

    window.matchMedia("(min-width: 761px)").addEventListener("change", function (mq) {
      if (mq.matches) setNav(false);
    });
  }

  /* ---------- System timeline: the playhead follows the scroll ---------- */
  const steps = document.querySelector(".steps");
  const items = steps ? Array.from(steps.querySelectorAll(".step")) : [];

  let ticking = false;

  function update() {
    ticking = false;

    if (header) header.classList.toggle("is-scrolled", window.scrollY > 8);

    if (!steps) return;
    const rect = steps.getBoundingClientRect();
    const playhead = window.innerHeight * 0.6;
    const progress = Math.min(Math.max((playhead - rect.top) / rect.height, 0), 1);
    const reached = progress * rect.height;

    steps.style.setProperty("--progress", progress.toFixed(4));
    items.forEach(function (item) {
      const dot = item.querySelector(".step-dot");
      const dotY = item.offsetTop + (dot ? dot.offsetTop + dot.offsetHeight / 2 : 0);
      item.classList.toggle("is-active", reached >= dotY);
    });
  }

  function requestUpdate() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(update);
    }
  }

  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener("resize", requestUpdate);
  update();
})();
