(() => {
  const cursor = document.createElement("div");
  cursor.className = "cb-cursor";
  const label = document.createElement("div");
  label.className = "cb-cursor-text";
  cursor.appendChild(label);
  document.body.appendChild(cursor);

  document.body.addEventListener("mousemove", (event) => {
    cursor.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
    cursor.classList.add("-visible");
  });
  document.body.addEventListener("mouseenter", () => cursor.classList.add("-visible"));
  document.body.addEventListener("mouseleave", () => cursor.classList.remove("-visible"));
  document.body.addEventListener("mousedown", () => cursor.classList.add("-active"));
  document.body.addEventListener("mouseup", () => cursor.classList.remove("-active"));

  function updateHover(event, entering) {
    const target = event.target.closest("a, input, textarea, button, iframe, [data-cursor-text]");
    if (!target || (event.relatedTarget && target.contains(event.relatedTarget))) return;
    if (target.matches("a, input, textarea, button")) cursor.classList.toggle("-pointer", entering);
    if (target.matches("iframe")) cursor.classList.toggle("-visible", !entering);
    if (target.hasAttribute("data-cursor-text")) {
      label.textContent = entering ? target.dataset.cursorText : "";
      cursor.classList.toggle("-text", entering);
    }
  }

  document.body.addEventListener("mouseover", (event) => updateHover(event, true));
  document.body.addEventListener("mouseout", (event) => updateHover(event, false));
})();
