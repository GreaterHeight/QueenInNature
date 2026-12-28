(() => {
  const form = document.querySelector("[data-site-search-form]");
  if (!form) return;
  const input = form.querySelector("#site-search-input");
  const status = document.querySelector("[data-search-status]");
  const results = document.querySelector("[data-search-results]");
  let index = [];
  const normalise = value => (value || "").toLocaleLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "");
  const escapeHTML = value => String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  function safeInternalUrl(value) {
    if (typeof value !== "string" || !value.trim() || /[\u0000-\u001f\\]/.test(value) || value.startsWith("//")) return null;
    try {
      const target = new URL(value, location.href);
      const basePath = new URL("./", location.href).pathname;
      return target.origin === location.origin && target.pathname.startsWith(basePath) ? target.href : null;
    } catch (_) { return null; }
  }
  Promise.all([
    fetch("assets/js/search-index.json").then(r => { if (!r.ok) throw new Error("Page index unavailable"); return r.json(); }),
    fetch("content/content-index.json").then(r => { if (!r.ok) throw new Error("Editorial index unavailable"); return r.json(); })
  ]).then(([pages,catalogue]) => {
    index = [...pages];
    ["insights","resources"].forEach(kind => {
      (catalogue[kind] || []).filter(item => item.status === "published").forEach(item => {
        index.push({
          url:item.url,title:item.title,description:item.summary,
          content:[item.title,item.summary,item.category,...(item.tags || [])].join(" ")
        });
      });
    });
    const q = new URLSearchParams(location.search).get("q");
    if (q) { input.value=q; run(q); }
  }).catch(() => { status.textContent = "Search is temporarily unavailable. Please use the navigation to explore the site."; });
  function run(query) {
    const terms = normalise(query).split(/\s+/).filter(Boolean);
    if (!terms.length) { status.textContent = "Enter a word or phrase to search the site."; results.replaceChildren(); return; }
    const matches = index.map(page => {
      const haystack = normalise(page.title + " " + page.description + " " + page.content);
      const score = terms.reduce((sum,t) => sum + (haystack.includes(t) ? 1 : 0),0);
      return {...page,score};
    }).filter(p => p.score === terms.length).sort((a,b) => b.score-a.score);
    status.textContent = matches.length ? `${matches.length} result${matches.length===1?"":"s"} for “${query}”` : `No results found for “${query}”. Try a different term.`;
    results.innerHTML = matches.map(p => {
      const href = safeInternalUrl(p.url);
      return href ? `<article class="search-result"><span class="eyebrow">${escapeHTML(p.title)}</span><h2><a href="${escapeHTML(href)}">${escapeHTML(p.title)}</a></h2><p>${escapeHTML(p.description)}</p><a class="text-link" href="${escapeHTML(href)}">Open page →</a></article>` : "";
    }).join("");
  }
  form.addEventListener("submit", event => { event.preventDefault(); const q=input.value.trim(); if(!q)return; const url=new URL(location.href); url.searchParams.set("q",q); history.replaceState({}, "", url); run(q); });
})();
