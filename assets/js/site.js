(() => {
  "use strict";
  const config = window.QUEEN_SITE_CONFIG || {};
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

  // Persistent light/dark theme preference.
  const themeToggle = document.querySelector("[data-theme-toggle]");
  const applyTheme = theme => {
    document.documentElement.dataset.theme = theme;
    if (themeToggle) {
      const dark = theme === "dark";
      themeToggle.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
      themeToggle.setAttribute("title", dark ? "Switch to light mode" : "Switch to dark mode");
    }
  };
  let savedTheme = "light";
  try { savedTheme = localStorage.getItem("queen-theme") || "light"; } catch (_) {}
  applyTheme(savedTheme === "dark" ? "dark" : "light");
  if (themeToggle) themeToggle.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(next);
    try { localStorage.setItem("queen-theme", next); } catch (_) {}
  });

  // Compact FR/EN language toggle. English is the authored default;
  // French is offered through Google Translate until reviewed French pages exist.
  const languageToggle = document.querySelector("[data-language-toggle]");
  if (languageToggle) {
    const params = new URLSearchParams(window.location.search);
    const translatedSource = params.get("u") || params.get("url");
    const isTranslateHost = /(^|\\.)translate\\.google\\./i.test(window.location.hostname);
    const isFrenchView = isTranslateHost && (params.get("tl") === "fr" || params.get("hl") === "fr" || Boolean(translatedSource));
    const setLanguageControl = french => {
      languageToggle.textContent = french ? "EN" : "FR";
      languageToggle.dataset.languageState = french ? "fr" : "en";
      languageToggle.setAttribute("aria-label", french ? "Afficher le site en anglais" : "Afficher le site en français");
      languageToggle.setAttribute("title", french ? "View the website in English" : "Afficher le site en français");
    };
    setLanguageControl(isFrenchView);
    languageToggle.addEventListener("click", () => {
      if (isFrenchView) {
        const original = translatedSource;
        if (original) window.location.assign(original);
        else window.location.assign("https://greaterheight.github.io/QueenInNature/");
        return;
      }
      const target = "https://translate.google.com/translate?sl=en&tl=fr&u=" + encodeURIComponent(window.location.href);
      window.location.assign(target);
    });
  }

  const year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();

  // Provider-configured enquiry form. No submission is attempted until a
  // verified HTTPS endpoint is explicitly supplied in integration-config.js.
  const form = document.querySelector("[data-contact-form]");
  if (form) {
    const select = form.querySelector("#contact-purpose");
    const requested = new URLSearchParams(location.search).get("type");
    if (select && requested) {
      const option = [...select.options].find(o => o.textContent.trim() === requested);
      if (option) select.value = option.value || option.textContent;
    }
    const status = form.querySelector("[data-form-status]");
    const submit = form.querySelector("[data-contact-submit], [type='submit']");
    const endpoint = String(config.contactFormEndpoint || "").trim();
    let validEndpoint = false;
    try {
      const parsed = new URL(endpoint);
      validEndpoint = parsed.protocol === "https:" && Boolean(parsed.hostname);
    } catch (_) {}
    if (submit) {
      submit.disabled = !validEndpoint;
      submit.textContent = validEndpoint ? "Submit enquiry" : "Online enquiry service not connected";
      submit.setAttribute("aria-disabled", String(!validEndpoint));
    }
    if (!validEndpoint && status) {
      status.textContent = "The online enquiry service is not active. Your information has not been sent.";
    }
    form.addEventListener("submit", async event => {
      event.preventDefault();
      if (!validEndpoint) {
        if (status) status.textContent = "The online enquiry service is not active. Your information has not been sent.";
        return;
      }
      if (!form.reportValidity()) return;
      if (submit) { submit.disabled = true; submit.setAttribute("aria-busy", "true"); }
      if (status) status.textContent = "Sending your enquiry…";
      const controller = new AbortController();
      const timeout = window.setTimeout(() => controller.abort(), 15000);
      try {
        const response = await fetch(endpoint, {
          method: "POST",
          body: new FormData(form),
          headers: { "Accept": "application/json" },
          mode: "cors",
          credentials: "omit",
          redirect: "error",
          signal: controller.signal
        });
        if (!response.ok) throw new Error("Submission failed");
        form.reset();
        if (status) status.textContent = "Thank you. Your enquiry has been submitted.";
        window.dispatchEvent(new CustomEvent("queen:conversion", { detail: { name: "enquiry_submitted" } }));
      } catch (_) {
        if (status) status.textContent = "We could not confirm submission. Please try again later; do not assume your enquiry was received.";
      } finally {
        window.clearTimeout(timeout);
        if (submit) { submit.disabled = false; submit.removeAttribute("aria-busy"); }
      }
    });
  }

  // Conversion event hooks are intentionally local-only until an approved
  // analytics provider and measurement ID are supplied and consent is defined.
  document.addEventListener("click", event => {
    const target = event.target.closest("[data-conversion]");
    if (!target) return;
    window.dispatchEvent(new CustomEvent("queen:conversion", {
      detail: { name: target.getAttribute("data-conversion") }
    }));
  });
})();
