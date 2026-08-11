document.addEventListener("DOMContentLoaded", () => {
  document
    .querySelectorAll(".director-card")
    .forEach((c) =>
      c.addEventListener("mouseenter", () =>
        c.classList.add("ring-1", "ring-[#d7df23]"),
      ),
    );
  document
    .querySelectorAll(".director-card")
    .forEach((c) =>
      c.addEventListener("mouseleave", () =>
        c.classList.remove("ring-1", "ring-[#d7df23]"),
      ),
    );
});
