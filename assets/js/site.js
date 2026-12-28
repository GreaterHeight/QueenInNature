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

  // Native, local English/French switching. No external translation service,
  // navigation, postback, or page reload is used.
  const languageToggle = document.querySelector("[data-language-toggle]");
  const translations = window.QUEEN_TRANSLATIONS || {};
  const translateText = (language) => {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        const parent = node.parentElement;
        if (!parent || parent.closest("script,style,noscript,svg,code,pre,[data-no-translate]")) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(node => {
      if (typeof node.__queenEnglish !== "string") node.__queenEnglish = node.nodeValue;
      const english = node.__queenEnglish;
      const trimmed = english.trim();
      const translated = translations[trimmed];
      node.nodeValue = language === "fr" && translated
        ? english.replace(trimmed, translated)
        : english;
    });
    document.querySelectorAll("[placeholder],[title],[aria-label]").forEach(element => {
      ["placeholder","title","aria-label"].forEach(attribute => {
        const value = element.getAttribute(attribute);
        if (value && !element.dataset["queenEn" + attribute]) element.dataset["queenEn" + attribute] = value;
        const english = element.dataset["queenEn" + attribute];
        if (english) element.setAttribute(attribute, language === "fr" ? (translations[english] || english) : english);
      });
    });
    document.documentElement.lang = language;
    document.documentElement.dataset.language = language;
    if (languageToggle) {
      languageToggle.textContent = language === "fr" ? "EN" : "FR";
      languageToggle.setAttribute("aria-label", language === "fr" ? "Afficher le site en anglais" : "Afficher le site en français");
      languageToggle.setAttribute("title", language === "fr" ? "Afficher le site en anglais" : "Afficher le site en français");
    }
  };
  let savedLanguage = "en";
  try { savedLanguage = localStorage.getItem("queen-language") || "en"; } catch (_) {}
  translateText(savedLanguage === "fr" ? "fr" : "en");
  if (languageToggle) languageToggle.addEventListener("click", () => {
    const next = document.documentElement.dataset.language === "fr" ? "en" : "fr";
    translateText(next);
    try { localStorage.setItem("queen-language", next); } catch (_) {}
  });

  // Back-to-top control: visible near the page top and smoothly scrolls on activation.
  const backTop = document.getElementById("back-top");
  if (backTop) {
    const updateBackTop = () => backTop.classList.toggle("visible", window.scrollY > 280);
    updateBackTop();
    window.addEventListener("scroll", updateBackTop, { passive: true });
    backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }));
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
