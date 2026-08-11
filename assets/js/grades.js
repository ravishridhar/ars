document.addEventListener("DOMContentLoaded", () => {
  const q = document.querySelector("#gradeSearch"),
    rows = [...document.querySelectorAll("#extendedTable tbody tr")];
  if (q)
    q.addEventListener("input", () => {
      const v = q.value.trim().toLowerCase();
      rows.forEach(
        (r) => (r.hidden = !r.cells[0].textContent.toLowerCase().includes(v)),
      );
    });
  document.querySelectorAll("[data-family]").forEach((b) =>
    b.addEventListener("click", () => {
      document
        .querySelectorAll("[data-family]")
        .forEach((x) => x.classList.remove("active"));
      b.classList.add("active");
      const f = b.dataset.family;
      rows.forEach((r) => {
        const g = r.cells[0].textContent;
        const ok =
          f === "all" ||
          (f === "AC" && g.startsWith("AC")) ||
          (f === "ADC" && g.startsWith("ADC")) ||
          (f === "LM" && g.startsWith("LM")) ||
          (f === "Other" && !/^(AC|ADC|LM)/.test(g));
        r.hidden = !ok;
      });
    }),
  );
});
