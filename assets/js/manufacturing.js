document.addEventListener("DOMContentLoaded", () => {
  document
    .querySelectorAll(".process-card")
    .forEach((c) =>
      c.addEventListener("mouseenter", () =>
        c.querySelector("h3")?.classList.add("text-[#737800]"),
      ),
    );
  document
    .querySelectorAll(".process-card")
    .forEach((c) =>
      c.addEventListener("mouseleave", () =>
        c.querySelector("h3")?.classList.remove("text-[#737800]"),
      ),
    );
});
