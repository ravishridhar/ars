document.addEventListener("DOMContentLoaded", () => {
  const menuBtn = document.querySelector("[data-menu-button]");
  const menu = document.querySelector("[data-mobile-menu]");
  if (menuBtn && menu) {
    const panel = menu.querySelector(".container-ars");
    const backdrop = document.createElement("div");
    const drawerHead = document.createElement("div");
    const closeBtn = document.createElement("button");
    const currentPath = window.location.pathname.split("/").pop() || "index.html";

    backdrop.className = "mobile-menu-backdrop xl:hidden";
    backdrop.setAttribute("aria-hidden", "true");
    document.body.append(backdrop, menu);

    drawerHead.className = "mobile-drawer-head";
    drawerHead.innerHTML = '<span><small>ARS</small> Navigation</span>';
    closeBtn.type = "button";
    closeBtn.className = "mobile-drawer-close";
    closeBtn.setAttribute("aria-label", "Close navigation");
    closeBtn.innerHTML = "<span></span><span></span>";
    drawerHead.appendChild(closeBtn);
    panel.prepend(drawerHead);

    menuBtn.classList.add("mobile-menu-trigger");
    menuBtn.innerHTML = '<span></span><span></span><span></span>';
    menuBtn.setAttribute("aria-controls", "mobile-navigation");
    menu.id = "mobile-navigation";

    menu.querySelectorAll('a[href]').forEach((link, index) => {
      link.style.setProperty("--drawer-index", index);
      const linkPath = link.getAttribute("href").split("#")[0];
      if (linkPath === currentPath) {
        link.classList.add("mobile-current");
        link.setAttribute("aria-current", "page");
      }
    });

    const setMenu = (open) => {
      menu.classList.toggle("open", open);
      backdrop.classList.toggle("open", open);
      menuBtn.classList.toggle("open", open);
      document.body.classList.toggle("drawer-open", open);
      menuBtn.setAttribute("aria-expanded", String(open));
      menu.setAttribute("aria-hidden", String(!open));
      menu.inert = !open;
      if (open) closeBtn.focus();
      else if (document.activeElement === closeBtn) menuBtn.focus();
    };

    menuBtn.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
    closeBtn.addEventListener("click", () => setMenu(false));
    backdrop.addEventListener("click", () => setMenu(false));
    menu.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenu(false)));
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menu.classList.contains("open")) setMenu(false);
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth >= 1280 && menu.classList.contains("open")) setMenu(false);
    });
    setMenu(false);
  }
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 },
    );
    reveals.forEach((el) => io.observe(el));
  } else reveals.forEach((el) => el.classList.add("in"));
  document
    .querySelectorAll("[data-year]")
    .forEach((el) => (el.textContent = new Date().getFullYear()));
});

window.addEventListener("DOMContentLoaded", () => {
  if (window.lucide) window.lucide.createIcons();
});
