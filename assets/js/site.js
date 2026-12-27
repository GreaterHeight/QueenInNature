
(() => {
  const menuToggle = document.querySelector("[data-menu-toggle]");
  const siteNav = document.querySelector("[data-site-nav]");
  const closeMenu = () => {
    if (!menuToggle || !siteNav) return;
    menuToggle.setAttribute("aria-expanded", "false");
    siteNav.classList.remove("is-open");
    menuToggle.textContent = "Menu";
  };
  if (menuToggle && siteNav) {
    menuToggle.addEventListener("click", () => {
      const open = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!open));
      siteNav.classList.toggle("is-open", !open);
      menuToggle.textContent = open ? "Menu" : "Close";
    });
    siteNav.querySelectorAll("a").forEach(a => a.addEventListener("click", closeMenu));
    document.addEventListener("keydown", e => { if (e.key === "Escape") closeMenu(); });
    document.addEventListener("click", e => {
      if (siteNav.classList.contains("is-open") && !siteNav.contains(e.target) && !menuToggle.contains(e.target)) closeMenu();
    });
    window.addEventListener("resize", () => { if (window.innerWidth > 720) closeMenu(); });
  }
  const year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();

  const form = document.querySelector("[data-contact-form]");
  if (form) {
    const select = form.querySelector("#contact-purpose");
    const requested = new URLSearchParams(location.search).get("type");
    if (select && requested) {
      const option = [...select.options].find(o => o.textContent.trim() === requested);
      if (option) select.value = option.value || option.textContent;
    }
    form.addEventListener("submit", event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const data = new FormData(form);
      const fields = [["Name", data.get("name")], ["Email", data.get("email")], ["Enquiry type", data.get("purpose")], ["Message", data.get("message")]];
      const body = fields.map(([label, value]) => `${label}:\n${value}`).join("\n\n");
      const subject = `Queen In Nature — ${data.get("purpose")}`;
      // PROVISIONAL: replace with Queen's confirmed public contact email before launch.
      const recipient = "queeninnature@gmail.com";
      const status = form.querySelector("[data-form-status]");
      if (status) status.textContent = "Your email application should open with the enquiry prepared. Please review and send it there.";
      location.href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    });
  }
})();
