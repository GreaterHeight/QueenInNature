(() => {
  "use strict";
  const sections = [...document.querySelectorAll("[data-editorial-section]")];
  if (!sections.length) return;
  const safe = value => String(value ?? "").replace(/[&<>"']/g, c => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  })[c]);
  const safeHref = value => {
    if (typeof value !== "string" || !value.trim() || /[\u0000-\u001f\\]/.test(value) || value.startsWith("//")) return null;
    try {
      const target = new URL(value, location.href);
      if (!["http:", "https:"].includes(target.protocol)) return null;
      return target.href;
    } catch (_) { return null; }
  };
  fetch("content/content-index.json")
    .then(response => { if (!response.ok) throw new Error("Catalogue unavailable"); return response.json(); })
    .then(catalogue => sections.forEach(section => {
      const kind = section.getAttribute("data-editorial-section");
      const items = (catalogue[kind] || []).filter(item => item.status === "published");
      const list = section.querySelector("[data-editorial-list]");
      const filter = section.querySelector("[data-editorial-filter]");
      const search = section.querySelector("[data-editorial-search]");
      if (!list) return;
      const categories = [...new Set(items.map(item => item.category).filter(Boolean))].sort();
      if (filter) categories.forEach(category => {
        const option = document.createElement("option");
        option.value = category; option.textContent = category; filter.append(option);
      });
      const render = () => {
        const category = filter?.value || "";
        const query = (search?.value || "").trim().toLocaleLowerCase();
        const visible = items.filter(item => {
          const text = [item.title,item.summary,item.category,...(item.tags || [])].join(" ").toLocaleLowerCase();
          return (!category || item.category === category) && (!query || text.includes(query));
        }).sort((a,b) => String(b.datePublished || "").localeCompare(String(a.datePublished || "")));
        if (!visible.length) {
          list.innerHTML = `<div class="editorial-empty"><span class="editorial-mark">Q.</span><h3>${items.length ? "No matching items" : (kind === "insights" ? "No articles published yet" : "No resources published yet")}</h3><p>${items.length ? "Try another search term or category." : "Approved material will appear here when it is ready for publication."}</p></div>`;
          return;
        }
        list.innerHTML = visible.map(item => {
          const tags = (item.tags || []).map(tag => `<span class="editorial-tag">${safe(tag)}</span>`).join("");
          const date = item.datePublished ? new Date(`${item.datePublished}T12:00:00`).toLocaleDateString(undefined,{year:"numeric",month:"short",day:"numeric"}) : "";
          const type = kind === "insights" ? `${Number(item.readingTime) > 0 ? `${Number(item.readingTime)} min read` : "Article"}` : safe(item.resourceType || "Resource");
          const href = safeHref(item.url);
          if (!href) return "";
          return `<article class="editorial-card">
            <a class="editorial-card-image" href="${safe(href)}" tabindex="-1" aria-hidden="true"><img src="${safe(item.image || "assets/images/Queen001.webp")}" alt="" loading="lazy" decoding="async"></a>
            <div class="editorial-card-content">
            <div class="editorial-card-meta"><span>${safe(item.category || "General")}</span><span>${safe(date)}</span></div>
            <h3><a href="${safe(href)}">${safe(item.title)}</a></h3>
            <p>${safe(item.summary)}</p>
            <div class="editorial-card-footer"><span>${safe(item.author || "Queen Obiwulu")}</span><span>${type}</span></div>
            ${tags ? `<div class="editorial-tags">${tags}</div>` : ""}
            <a class="text-link" href="${safe(href)}">Read article <span aria-hidden="true">→</span></a>
            </div>
          </article>`;
        }).join("");
      };
      filter?.addEventListener("change",render);
      search?.addEventListener("input",render);
      render();
    }))
    .catch(() => sections.forEach(section => {
      const list=section.querySelector("[data-editorial-list]");
      if (list) list.innerHTML='<div class="editorial-empty"><h3>Content is temporarily unavailable</h3><p>Please use the main navigation and try again later.</p></div>';
    }));
})();
