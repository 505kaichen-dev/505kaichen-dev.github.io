(() => {
  "use strict";
  const toggle = document.querySelector(".toc-toggle");
  const links = document.getElementById("manual-toc-links");
  if (!toggle || !links) return;

  const narrow = window.matchMedia("(max-width: 760px)");
  function setExpanded(expanded) {
    toggle.setAttribute("aria-expanded", String(expanded));
    links.dataset.collapsed = String(!expanded);
  }
  toggle.hidden = false;
  setExpanded(!narrow.matches);
  toggle.addEventListener("click", () => {
    setExpanded(toggle.getAttribute("aria-expanded") !== "true");
  });
  narrow.addEventListener("change", (event) => setExpanded(!event.matches));
})();