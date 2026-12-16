/* Lightbox sin dependencias: capturas del Mac y galería de iPhone/iPad. */
(() => {
  const isEnglish = (document.documentElement.lang || "es").toLowerCase().startsWith("en");
  const labels = isEnglish
    ? { dialog: "Enlarged screenshot", close: "Close", prev: "Previous", next: "Next" }
    : { dialog: "Captura ampliada", close: "Cerrar", prev: "Anterior", next: "Siguiente" };

  const items = [];
  const add = (src, alt, trigger) => {
    if (!src) return;
    const item = { src, alt: alt || "", trigger };
    items.push(item);
    trigger.addEventListener("click", (event) => {
      event.preventDefault();
      open(item);
    });
    trigger.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        open(item);
      }
    });
  };

  document.querySelectorAll(".screen.carousel img").forEach((img) => {
    img.tabIndex = 0;
    img.setAttribute("role", "button");
    add(img.currentSrc || img.src, img.alt, img);
  });

  document.querySelectorAll("a[data-lightbox]").forEach((link) => {
    const img = link.querySelector("img");
    add(link.getAttribute("href"), img ? img.alt : link.textContent, link);
  });

  if (!items.length) return;

  const overlay = document.createElement("div");
  overlay.className = "lightbox";
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.setAttribute("aria-label", labels.dialog);
  overlay.innerHTML = `
    <button class="lightbox-close" type="button" aria-label="${labels.close}">&times;</button>
    <button class="lightbox-prev" type="button" aria-label="${labels.prev}">&lsaquo;</button>
    <figure>
      <img alt="">
      <figcaption></figcaption>
    </figure>
    <button class="lightbox-next" type="button" aria-label="${labels.next}">&rsaquo;</button>`;
  document.body.appendChild(overlay);

  const image = overlay.querySelector("img");
  const caption = overlay.querySelector("figcaption");
  const closeButton = overlay.querySelector(".lightbox-close");
  const prevButton = overlay.querySelector(".lightbox-prev");
  const nextButton = overlay.querySelector(".lightbox-next");
  let index = 0;
  let lastFocus = null;

  const show = (nextIndex) => {
    index = (nextIndex + items.length) % items.length;
    const item = items[index];
    image.src = item.src;
    image.alt = item.alt;
    caption.textContent = item.alt;
    const multiple = items.length > 1;
    prevButton.hidden = !multiple;
    nextButton.hidden = !multiple;
  };

  const open = (item) => {
    lastFocus = document.activeElement;
    show(items.indexOf(item));
    overlay.classList.add("is-open");
    document.body.style.overflow = "hidden";
    closeButton.focus();
  };

  const close = () => {
    overlay.classList.remove("is-open");
    document.body.style.overflow = "";
    image.removeAttribute("src");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  };

  closeButton.addEventListener("click", close);
  prevButton.addEventListener("click", () => show(index - 1));
  nextButton.addEventListener("click", () => show(index + 1));
  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) close();
  });
  document.addEventListener("keydown", (event) => {
    if (!overlay.classList.contains("is-open")) return;
    if (event.key === "Escape") close();
    else if (event.key === "ArrowLeft" && items.length > 1) show(index - 1);
    else if (event.key === "ArrowRight" && items.length > 1) show(index + 1);
  });
})();
