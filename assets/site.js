/* Small, progressively enhanced interactions. The content is rendered at build time. */
(() => {
  "use strict";

  const sectionNav = document.querySelector(".section-nav");
  if (sectionNav) {
    const header = document.querySelector("#quarto-header");
    const items = [...sectionNav.querySelectorAll('a[href^="#"]')].map(anchor => ({
      anchor,
      section: document.getElementById(anchor.hash.slice(1)),
    })).filter(item => item.section);
    let scheduled = false;
    function updateSections() {
      scheduled = false;
      const headerHeight = header?.getBoundingClientRect().height || 0;
      const navHeight = getComputedStyle(sectionNav).position === "fixed" ? 0 : sectionNav.getBoundingClientRect().height;
      document.documentElement.style.setProperty("--site-header-height", `${headerHeight}px`);
      document.documentElement.style.setProperty("--section-nav-height", `${navHeight}px`);
      let active = items[0];
      for (const item of items) {
        if (item.section.getBoundingClientRect().top <= headerHeight + navHeight + 32) active = item;
      }
      if (window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) active = items.at(-1);
      for (const item of items) {
        if (item === active) item.anchor.setAttribute("aria-current", "location");
        else item.anchor.removeAttribute("aria-current");
      }
    }
    function scheduleSections() {
      if (!scheduled) {
        scheduled = true;
        requestAnimationFrame(updateSections);
      }
    }
    sectionNav.addEventListener("click", event => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = event.target.closest("a");
      const item = items.find(item => item.anchor === anchor);
      if (!item) return;
      event.preventDefault();
      if (location.hash !== anchor.hash) history.pushState(null, "", anchor.hash);
      item.section.scrollIntoView({
        block: "start",
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      });
      scheduleSections();
    });
    window.addEventListener("scroll", scheduleSections, {passive: true});
    window.addEventListener("resize", scheduleSections);
    window.addEventListener("hashchange", scheduleSections);
    if ("ResizeObserver" in window) {
      const observer = new ResizeObserver(scheduleSections);
      observer.observe(sectionNav);
      if (header) observer.observe(header);
    }
    document.fonts?.ready.then(scheduleSections);
    updateSections();
  }

  for (const demo of document.querySelectorAll("[data-temperature-demo]")) {
    const slider = demo.querySelector("input[type='range']");
    const output = demo.querySelector("output");
    const rows = [...demo.querySelectorAll(".probability-row")];
    const logits = [2.0, 1.2, 0.4, -0.1];
    function update() {
      const temperature = Number(slider.value);
      const peak = Math.max(...logits);
      const weights = logits.map((value) => Math.exp((value - peak) / temperature));
      const total = weights.reduce((sum, value) => sum + value, 0);
      const labels = [];
      rows.forEach((row, index) => {
        const percent = ((weights[index] / total) * 100).toFixed(1);
        row.querySelector(".bar-fill").style.width = `${percent}%`;
        row.querySelector(".probability-value").textContent = `${percent}%`;
        labels.push(`${row.querySelector(".token-label").textContent} ${percent}%`);
      });
      output.value = temperature.toFixed(1);
      slider.setAttribute("aria-valuetext", `${temperature.toFixed(1)}; ${labels.join(", ")}`);
      demo.querySelector(".probability-bars").setAttribute("aria-label", `Illustrative next-token probabilities at temperature ${temperature.toFixed(1)}: ${labels.join(", ")}.`);
    }
    slider.disabled = false;
    slider.addEventListener("input", update);
    update();
  }

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  for (const media of document.querySelectorAll("[data-work-media]")) {
    const video = media.querySelector("[data-work-video]");
    const panels = [...media.querySelectorAll("[data-media-panel]")];
    const choices = [...media.querySelectorAll("[data-media-choice]")];
    const note = media.querySelector(".media-note");
    let selected = "preview";
    let visible = false;
    let userPaused = false;
    let internalPause = false;

    function stop() {
      if (!video.paused) {
        internalPause = true;
        video.pause();
      }
    }
    function shouldPlay() {
      return selected === "preview" && visible && !document.hidden &&
        !reducedMotion.matches && !navigator.connection?.saveData && !userPaused;
    }
    function sync() {
      if (!shouldPlay()) return stop();
      video.play().then(() => { if (!shouldPlay()) stop(); }).catch(() => {});
    }
    function choose(value) {
      selected = value;
      for (const panel of panels) panel.hidden = panel.dataset.mediaPanel !== value;
      for (const choice of choices) choice.setAttribute("aria-pressed", String(choice.dataset.mediaChoice === value));
      if (note) note.hidden = value !== "preview";
      sync();
    }

    video.muted = true;
    video.addEventListener("play", () => { userPaused = false; });
    video.addEventListener("pause", () => {
      if (internalPause) internalPause = false;
      else userPaused = true;
    });
    video.addEventListener("error", () => {
      if (panels.some(panel => panel.dataset.mediaPanel === "method")) choose("method");
      const previewChoice = media.querySelector('[data-media-choice="preview"]');
      if (previewChoice) previewChoice.disabled = true;
    });
    for (const choice of choices) {
      choice.addEventListener("click", () => choose(choice.dataset.mediaChoice));
    }
    const mediaSwitch = media.querySelector(".media-switch");
    if (mediaSwitch) mediaSwitch.hidden = false;
    choose("preview");
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting && entry.intersectionRatio >= 0.35;
        sync();
      }, {threshold: [0, 0.35]});
      observer.observe(media);
    }
    reducedMotion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
  }

})();
