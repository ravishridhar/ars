document.addEventListener("DOMContentLoaded", () => {
  document
    .querySelectorAll(".impact-card")
    .forEach((c) =>
      c.addEventListener("mouseenter", () => c.classList.add("shadow-xl")),
    );
  document
    .querySelectorAll(".impact-card")
    .forEach((c) =>
      c.addEventListener("mouseleave", () => c.classList.remove("shadow-xl")),
    );
});
