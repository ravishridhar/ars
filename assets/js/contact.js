document.addEventListener("DOMContentLoaded", () => {
  const p = new URLSearchParams(location.search);
  if (p.get("success") === "1")
    document.querySelector(".success-note")?.classList.add("show");
  const form = document.querySelector("form");
  form?.addEventListener("input", () => {
    const req = form.querySelector('[name="requirement"]');
    const count = document.querySelector("[data-countchars]");
    if (req && count) count.textContent = req.value.length;
  });
});
