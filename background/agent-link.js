// Added by chapter2reel-agent (scripts/sync-background.sh keeps this file): the Project One page
// is the app's landing page, and its Project Two button opens the agent instead of the
// "still working on it" placeholder. When the build has slides (scripts/build-showcase.sh), the cover
// also gets a Slides button that opens the PDF picker.
(() => {
  const AGENT = "agent/";
  const SLIDES = "slides/";
  const veil = document.getElementById("veil");

  const cover = document.querySelector('.proj[data-go="p2"]');
  if (cover) {
    cover.removeAttribute("data-go"); // app.js already bound its jump; the capture listener below wins anyway
    cover.dataset.agent = "";
    const note = cover.querySelector("span");
    if (note) note.textContent = "open the agent";
  }

  const box = document.querySelector("#p2 .p2-box");
  if (box) {
    const lede = box.querySelector(".lede");
    if (lede) lede.textContent = "An agent that turns a web-novel chapter into an anime motion comic.";
    const dots = box.querySelector(".p2-dots");
    const open = Object.assign(document.createElement("button"), { className: "proj primary" });
    open.dataset.agent = "";
    open.innerHTML = "<small>Project Two</small><b>Open the agent</b><span>→</span>";
    if (dots) dots.replaceWith(open);
    else box.append(open);
  }

  // The Slides button only appears when slides.json lists at least one PDF (none in `pnpm dev`).
  const projects = document.querySelector(".hero-projects");
  if (projects) {
    fetch(SLIDES + "slides.json", { cache: "no-cache" })
      .then((r) => (r.ok ? r.json() : []))
      .then((list) => {
        if (!Array.isArray(list) || !list.length) return;
        const b = Object.assign(document.createElement("button"), { className: "proj" });
        b.dataset.slides = "";
        b.innerHTML = `<small>Slides</small><b></b><span>PDF</span>`;
        b.querySelector("b").textContent = list.length === 1 ? list[0].title || "Our slides" : "Our slides";
        projects.append(b);
      })
      .catch(() => {});
  }

  // Capture phase, so this runs before the page's own [data-go] handlers.
  window.addEventListener(
    "click",
    (e) => {
      const el = e.target instanceof Element ? e.target : null;
      const to = el?.closest("[data-agent]") ? AGENT : el?.closest("[data-slides]") ? SLIDES : null;
      if (!to) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      veil?.classList.add("on");
      setTimeout(() => location.assign(to), 280);
    },
    true,
  );
  // Coming back with the browser's Back button restores the page from cache with the veil still on.
  window.addEventListener("pageshow", () => veil?.classList.remove("on"));
})();
