document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-product]").forEach((card) =>
    card.addEventListener("click", () => {
      document
        .querySelectorAll("[data-product]")
        .forEach((c) => c.classList.remove("ring-2", "ring-[#d7df23]"));
      card.classList.add("ring-2", "ring-[#d7df23]");
    }),
  );
});
