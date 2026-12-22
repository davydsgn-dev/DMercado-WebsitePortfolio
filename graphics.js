// ============================================================
// GRAPHIC DESIGN — add your images here
// To add one: copy a line, change "file" (the name inside
// Images/Graphics/) and "alt" (a short description).
// ============================================================
const graphics = [
  { file: "Campaign 1.png", alt: "Campaign 1 graphic design" },
  { file: "Campaign 2.png", alt: "Campaign 2 graphic design" },
  { file: "Campaign 3.webp", alt: "Campaign 3 graphic design" },
  { file: "Campaign 4.png", alt: "Campaign 4 graphic design" },
  // { file: "Your Next Image.png", alt: "Describe the design" },
];

// How many graphics show before the "Show more" button appears.
// With this many or fewer, the button is not shown at all.
const GRAPHICS_VISIBLE = 6;

// ---------- you don't need to edit below this line ----------
(function setupGraphics() {
  const grid = document.getElementById("graphicsGrid");
  if (!grid) return;

  // encodeURIComponent handles spaces, so you can type the name as-is
  const srcFor = (file) => "./Images/Graphics/" + encodeURIComponent(file);

  // ---------- Lightbox (reuses the certificate modal's look) ----------
  const modal = document.createElement("div");
  modal.className = "certificate-modal";
  modal.id = "graphicModal";
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");
  modal.setAttribute("aria-label", "Graphic design preview");
  modal.innerHTML = `
    <button class="certificate-modal__close" id="closeGraphicModal" aria-label="Close">
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
        <path d="M2 2L16 16M16 2L2 16" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
      </svg>
    </button>
    <span class="graphic-modal__hint" id="graphicModalHint" aria-hidden="true"></span>
    <div class="certificate-modal__panel">
      <img class="certificate-modal__image" id="graphicModalImage" alt="" />
    </div>
  `;
  document.body.appendChild(modal);

  const modalImg = modal.querySelector("#graphicModalImage");
  const closeBtn = modal.querySelector("#closeGraphicModal");
  const hint     = modal.querySelector("#graphicModalHint");
  let lastTrigger = null;
  let clearTimer = null;

  // ---------- Zoom (tall graphics) ----------
  // Tall graphics open fitted to the screen. Click (or tap) to zoom in:
  //   mouse  -> move the mouse to look around, like a magnifier
  //   touch  -> drag to move around
  // Click (or tap) again to zoom back out.
  const MARGIN  = 24;                                       // gap kept at the screen sides
  const isTouch = window.matchMedia("(hover: none)").matches;
  const zoom = { on: false, s: 1, x: 0, y: 0, fit: null, fx: null, fy: null };
  let drag = null;
  let suppressClick = false;
  let zoomOffTimer = null;

  function setHint() {
    hint.textContent = zoom.on
      ? (isTouch ? "Drag to move, tap to zoom out" : "Move your mouse to look around, click to zoom out")
      : (isTouch ? "Tap to zoom" : "Click to zoom");
  }

  // where the zoomed image's start edge goes on one axis (follows the pointer)
  function axisPos(pointer, frameStart, frameSize, zoomSize) {
    if (zoomSize <= frameSize) return frameStart + (frameSize - zoomSize) / 2;   // fits: stay centred
    const f = Math.min(1, Math.max(0, (pointer - frameStart) / frameSize));
    return frameStart + f * (frameSize - zoomSize);
  }

  // keeps a dragged image inside its frame
  function axisClamp(pos, frameStart, frameSize, zoomSize) {
    if (zoomSize <= frameSize) return frameStart + (frameSize - zoomSize) / 2;
    return Math.min(frameStart, Math.max(frameStart + frameSize - zoomSize, pos));
  }

  function applyZoom() {
    modalImg.style.transform =
      `translate(${zoom.x - zoom.fit.left}px, ${zoom.y - zoom.fit.top}px) scale(${zoom.s})`;
  }

  // mouse: the image follows the pointer
  function lookAt(px, py) {
    zoom.x = axisPos(px, zoom.fx.start, zoom.fx.size, zoom.fit.width  * zoom.s);
    zoom.y = axisPos(py, zoom.fy.start, zoom.fy.size, zoom.fit.height * zoom.s);
    applyZoom();
  }

  function zoomIn(px, py) {
    clearTimeout(zoomOffTimer);
    const r = modalImg.getBoundingClientRect();             // the fitted size, before zooming
    if (!r.width || !r.height) return;
    const vw = modal.clientWidth;
    // zoom to the file's real width, but never wider than the screen
    const wanted = Math.min(vw - MARGIN * 2, Math.max(modalImg.naturalWidth, r.width * 2));
    zoom.s   = Math.min(6, Math.max(1.5, wanted / r.width));
    zoom.fit = { left: r.left, top: r.top, width: r.width, height: r.height };
    zoom.fx  = { start: MARGIN, size: vw - MARGIN * 2 };
    zoom.fy  = { start: r.top,  size: r.height };
    zoom.on  = true;
    modal.classList.add("is-zoomed");
    lookAt(px, py);
    setHint();
  }

  function zoomOut() {
    zoom.on = false;
    modalImg.style.transform = "";
    setHint();
    // keep the image un-clipped until the zoom-out animation has finished
    zoomOffTimer = setTimeout(() => modal.classList.remove("is-zoomed"), 320);
  }

  // back to the fitted size straight away, no animation
  function resetZoom() {
    clearTimeout(zoomOffTimer);
    zoom.on = false;
    drag = null;
    modal.classList.remove("is-zoomed", "is-dragging");
    modalImg.style.transition = "none";
    modalImg.style.transform = "";
    void modalImg.offsetWidth;
    modalImg.style.transition = "";
    setHint();
  }

  modalImg.addEventListener("click", (e) => {
    if (!modal.classList.contains("is-zoomable") || suppressClick) return;
    if (zoom.on) zoomOut(); else zoomIn(e.clientX, e.clientY);
  });

  // touch / pen: drag to move around while zoomed
  modalImg.addEventListener("pointerdown", (e) => {
    if (!zoom.on || e.pointerType === "mouse" || drag) return;
    drag = { id: e.pointerId, sx: e.clientX, sy: e.clientY, x: e.clientX, y: e.clientY, moved: false };
    modalImg.setPointerCapture(e.pointerId);
    modal.classList.add("is-dragging");
  });

  modal.addEventListener("pointermove", (e) => {
    if (!zoom.on) return;
    if (e.pointerType === "mouse") { lookAt(e.clientX, e.clientY); return; }
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x;
    const dy = e.clientY - drag.y;
    drag.x = e.clientX;
    drag.y = e.clientY;
    if (Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) > 6) drag.moved = true;
    zoom.x = axisClamp(zoom.x + dx, zoom.fx.start, zoom.fx.size, zoom.fit.width  * zoom.s);
    zoom.y = axisClamp(zoom.y + dy, zoom.fy.start, zoom.fy.size, zoom.fit.height * zoom.s);
    applyZoom();
  });

  function endDrag(e) {
    if (!drag || e.pointerId !== drag.id) return;
    // a drag must not count as a tap (which would zoom out or close)
    if (drag.moved) {
      suppressClick = true;
      setTimeout(() => { suppressClick = false; }, 60);
    }
    drag = null;
    modal.classList.remove("is-dragging");
  }
  modal.addEventListener("pointerup", endDrag);
  modal.addEventListener("pointercancel", endDrag);

  window.addEventListener("resize", () => { if (zoom.on) resetZoom(); });

  // ---------- Open / close ----------
  function openModal(item, trigger) {
    lastTrigger = trigger;
    clearTimeout(clearTimer);

    // tall images (like a long infographic) can be zoomed in the lightbox
    const thumb = trigger && trigger.querySelector("img");
    const isSvg = /\.svg$/i.test(item.file);
    const isTall = !isSvg && !!thumb && thumb.naturalWidth > 0 &&
                   thumb.naturalHeight > thumb.naturalWidth * 1.3;
    resetZoom();
    modal.classList.toggle("is-zoomable", isTall);
    setHint();

    modalImg.src = srcFor(item.file);
    modalImg.alt = item.alt || "";
    // SVGs get an explicit size in the lightbox (see style.css)
    modalImg.classList.toggle("is-svg", isSvg);
    modal.classList.add("active");
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  }

  function closeModal() {
    modal.classList.remove("active");
    document.body.style.overflow = "";
    clearTimer = setTimeout(() => {
      modalImg.removeAttribute("src");
      resetZoom();
    }, 250);
    if (lastTrigger) lastTrigger.focus();
  }

  closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => { if (e.target === modal && !suppressClick) closeModal(); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("active")) closeModal();
  });

  // ---------- Thumbnails ----------
  graphics.forEach((item, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "graphic-item";
    // anything past the limit is hidden until "Show more" is clicked
    if (i >= GRAPHICS_VISIBLE) btn.classList.add("graphic-item--extra");
    btn.dataset.index = i;
    btn.setAttribute("aria-label", "View " + (item.alt || item.file));

    const img = document.createElement("img");
    img.src = srcFor(item.file);
    img.alt = item.alt || "";
    img.loading = "lazy";
    img.decoding = "async";
    img.addEventListener("error", () => console.warn("Graphic not found:", img.src));

    const tag = document.createElement("span");
    tag.className = "graphic-item__view";
    tag.textContent = "";

    btn.append(img, tag);
    grid.appendChild(btn);
  });

  grid.addEventListener("click", (e) => {
    const btn = e.target.closest(".graphic-item");
    if (!btn) return;
    openModal(graphics[Number(btn.dataset.index)], btn);
  });

  // ---------- Show more / Show less (bottom-right) ----------
  if (graphics.length > GRAPHICS_VISIBLE) {
    const controls = document.createElement("div");
    controls.className = "graphics-controls";

    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "graphics-toggle";
    toggle.setAttribute("aria-controls", "graphicsGrid");
    toggle.setAttribute("aria-expanded", "false");
    toggle.textContent = "Show more";

    toggle.addEventListener("click", () => {
      const willExpand = !grid.classList.contains("is-expanded");
      const topBefore = toggle.getBoundingClientRect().top;

      grid.classList.toggle("is-expanded", willExpand);
      toggle.setAttribute("aria-expanded", String(willExpand));
      toggle.textContent = willExpand ? "Show less" : "Show more";

      // when hiding, keep the button where it was under the cursor
      // instead of letting the page jump up
      if (!willExpand) {
        const shift = toggle.getBoundingClientRect().top - topBefore;
        window.scrollBy({ top: shift, left: 0, behavior: "instant" });
      }
    });

    controls.appendChild(toggle);
    grid.insertAdjacentElement("afterend", controls);
  }
})();

