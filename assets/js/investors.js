document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".disclosure button").forEach((b) =>
    b.addEventListener("click", () => {
      const p = b.closest(".disclosure");
      p.classList.toggle("open");
      b.setAttribute("aria-expanded", String(p.classList.contains("open")));
    }),
  );
});
