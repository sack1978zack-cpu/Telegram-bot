/* PickADip — shared app logic */
(function () {
  "use strict";

  const $ = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));
  const money = (n) => "£" + n.toFixed(2);
  const brandById = (id) => BRANDS.find((b) => b.id === id);

  /* ---------- Header / mobile nav ---------- */
  const header = $("#siteHeader");
  const nav = $("#mainNav");
  const toggle = $("#menuToggle");
  window.addEventListener("scroll", () => {
    header && header.classList.toggle("scrolled", window.scrollY > 8);
  }, { passive: true });
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", String(open));
    });
    $$(".nav-link, .nav-cta", nav).forEach((a) =>
      a.addEventListener("click", () => {
        nav.classList.remove("open");
        toggle.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      })
    );
  }

  /* ---------- Footer year ---------- */
  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Reveal on scroll ---------- */
  const revealEls = $$(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("in"));
  }

  /* ---------- Shared card templates ---------- */
  const BADGE_CLASS = {
    "Vegan": "badge-vegan", "Vegetarian": "badge-veg",
    "Dairy-Free": "badge-df", "Gluten-Free": "badge-gf"
  };
  function badgesHTML(badges) {
    return badges.map((b) =>
      `<span class="badge ${BADGE_CLASS[b] || "badge-veg"}">${b}</span>`).join("");
  }
  function dipCard(dip) {
    const brand = brandById(dip.brandId);
    return `
    <article class="dip-card">
      <a class="dip-card-img" href="brand.html?brand=${brand.id}" aria-label="${dip.name} by ${brand.name}">
        <img src="${dip.image}" alt="${dip.name}" loading="lazy">
        <span class="dip-type ${dip.type === "Sweet" ? "type-sweet" : "type-savoury"}">${dip.type}</span>
        <span class="dip-price">${money(dip.price)}</span>
      </a>
      <div class="dip-card-body">
        <p class="dip-brand"><a href="brand.html?brand=${brand.id}">${brand.name}</a> · ${brand.location}</p>
        <h3><a href="brand.html?brand=${brand.id}">${dip.name}</a></h3>
        <p class="dip-desc">${dip.description}</p>
        <div class="dip-badges">${badgesHTML(dip.badges)}</div>
        <div class="dip-card-foot">
          <span class="dip-rating" title="Dip-lover rating">★ ${dip.rating.toFixed(1)}</span>
          <a class="btn btn-primary btn-sm" href="brand.html?brand=${brand.id}">Visit Brand</a>
        </div>
      </div>
    </article>`;
  }
  function brandCard(brand) {
    const count = DIPS.filter((d) => d.brandId === brand.id).length;
    const initials = brand.name.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();
    return `
    <a class="brand-card" href="brand.html?brand=${brand.id}">
      <span class="brand-logo" style="--bc:${brand.color}">${initials}</span>
      <span class="brand-card-name">${brand.name}</span>
      <span class="brand-card-meta">📍 ${brand.location} · ${count} dip${count === 1 ? "" : "s"}</span>
      <span class="brand-card-tag">${brand.tagline}</span>
      <span class="brand-card-link">View brand →</span>
    </a>`;
  }
  function renderBrands(el, list) {
    if (el) el.innerHTML = (list || BRANDS).map(brandCard).join("");
  }

  /* ---------- Homepage: featured carousel ---------- */
  const carousel = $("#featuredCarousel");
  if (carousel) {
    const featured = DIPS.filter((d) => d.featured);
    carousel.innerHTML = featured.map(dipCard).join("");
    const dotsWrap = $("#carouselDots");
    const prev = $("#carPrev"), next = $("#carNext");
    const cardW = () => {
      const card = carousel.querySelector(".dip-card");
      return card ? card.offsetWidth + 20 : 300;
    };
    const pageCount = () => Math.max(1, Math.ceil(carousel.scrollWidth / carousel.clientWidth));
    function renderDots() {
      if (!dotsWrap) return;
      const idx = Math.min(pageCount() - 1, Math.round(carousel.scrollLeft / carousel.clientWidth));
      dotsWrap.innerHTML = Array.from({ length: pageCount() }, (_, i) =>
        `<span class="dot ${i === idx ? "active" : ""}"></span>`).join("");
    }
    prev && prev.addEventListener("click", () => carousel.scrollBy({ left: -cardW() * 2, behavior: "smooth" }));
    next && next.addEventListener("click", () => carousel.scrollBy({ left: cardW() * 2, behavior: "smooth" }));
    carousel.addEventListener("scroll", () => requestAnimationFrame(renderDots), { passive: true });
    window.addEventListener("resize", renderDots);
    renderDots();
  }

  /* ---------- Homepage + Browse: brand grids ---------- */
  renderBrands($("#brandGrid"));

  /* ---------- Browse page: search, filters, sort ---------- */
  const grid = $("#dipGrid");
  if (grid) {
    const searchInput = $("#searchInput");
    const sortSelect = $("#sortSelect");
    const regionWrap = $("#regionFilters");
    const countEl = $("#resultCount");
    const emptyEl = $("#emptyState");
    const activeWrap = $("#activeFilters");

    // Build region checkboxes from data
    if (regionWrap) {
      regionWrap.innerHTML = REGIONS.map((r) =>
        `<label><input type="checkbox" name="region" value="${r}"> ${r}</label>`).join("");
    }

    // Preset filters from URL (?type=Sweet&dietary=Vegan&q=...)
    const params = new URLSearchParams(window.location.search);
    function preset(name, value) {
      $$(`input[name="${name}"]`).forEach((i) => { if (i.value === value) i.checked = true; });
    }
    if (params.get("type")) preset("type", params.get("type"));
    if (params.get("dietary")) preset("dietary", params.get("dietary"));
    if (params.get("q") && searchInput) searchInput.value = params.get("q");

    function getState() {
      const price = ($('input[name="price"]:checked') || {}).value || "all";
      const dietary = $$('input[name="dietary"]:checked').map((i) => i.value);
      const types = $$('input[name="type"]:checked').map((i) => i.value);
      const regions = $$('input[name="region"]:checked').map((i) => i.value);
      const q = (searchInput ? searchInput.value : "").trim().toLowerCase();
      return { price, dietary, types, regions, q, sort: sortSelect ? sortSelect.value : "featured" };
    }

    function applyFilters() {
      const s = getState();
      let list = DIPS.filter((d) => {
        const brand = brandById(d.brandId);
        if (s.price === "under3" && d.price >= 3) return false;
        if (s.price === "3to4" && (d.price < 3 || d.price > 4)) return false;
        if (s.price === "over4" && d.price <= 4) return false;
        if (s.dietary.length && !s.dietary.every((b) => d.badges.includes(b))) return false;
        if (s.types.length && !s.types.includes(d.type)) return false;
        if (s.regions.length && !s.regions.includes(brand.region)) return false;
        if (s.q) {
          const hay = `${d.name} ${d.description} ${brand.name} ${brand.location} ${brand.region}`.toLowerCase();
          if (!hay.includes(s.q)) return false;
        }
        return true;
      });
      if (s.sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
      else if (s.sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
      else if (s.sort === "name") list = [...list].sort((a, b) => a.name.localeCompare(b.name));
      else list = [...list].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || b.rating - a.rating);

      grid.innerHTML = list.map(dipCard).join("");
      if (countEl) countEl.textContent = `${list.length} dip${list.length === 1 ? "" : "s"} found`;
      if (emptyEl) emptyEl.hidden = list.length > 0;
      renderActiveChips(s);
    }

    function renderActiveChips(s) {
      if (!activeWrap) return;
      const chips = [];
      if (s.q) chips.push(`“${s.q}”`);
      s.types.forEach((t) => chips.push(t));
      s.dietary.forEach((d) => chips.push(d));
      s.regions.forEach((r) => chips.push(r));
      if (s.price !== "all") chips.push({ under3: "Under £3", "3to4": "£3–£4", over4: "Over £4" }[s.price]);
      activeWrap.innerHTML = chips.length
        ? `<span class="chips-label">Active:</span>` + chips.map((c) => `<span class="chip">${c}</span>`).join("")
        : "";
    }

    function clearAll() {
      $$('input[name="price"]').forEach((i) => { i.checked = i.value === "all"; });
      $$('input[name="dietary"], input[name="type"], input[name="region"]').forEach((i) => { i.checked = false; });
      if (searchInput) searchInput.value = "";
      if (sortSelect) sortSelect.value = "featured";
      applyFilters();
    }

    $("#filters").addEventListener("change", applyFilters);
    sortSelect && sortSelect.addEventListener("change", applyFilters);
    searchInput && searchInput.addEventListener("input", applyFilters);
    $("#searchForm") && $("#searchForm").addEventListener("submit", (e) => { e.preventDefault(); applyFilters(); });
    $("#clearFilters") && $("#clearFilters").addEventListener("click", clearAll);
    $("#emptyClear") && $("#emptyClear").addEventListener("click", clearAll);

    applyFilters();
  }

  /* ---------- Brand page ---------- */
  const brandHero = $("#brandHero");
  if (brandHero) {
    const slug = new URLSearchParams(window.location.search).get("brand") || BRANDS[0].id;
    const brand = brandById(slug) || BRANDS[0];
    const dips = DIPS.filter((d) => d.brandId === brand.id);
    document.title = `${brand.name} — PickADip`;
    $("#crumbBrand").textContent = brand.name;
    const initials = brand.name.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();
    const heroImg = dips[0] ? dips[0].image : "images/dip-hummus.jpg";

    brandHero.innerHTML = `
      <div class="brand-hero-card">
        <span class="brand-logo brand-logo-lg" style="--bc:${brand.color}">${initials}</span>
        <div class="brand-hero-copy">
          <h1>${brand.name}</h1>
          <p class="brand-hero-tag">${brand.tagline}</p>
          <p class="brand-meta">📍 ${brand.location} · ${brand.region} · Making dips since ${brand.since}</p>
          <p class="brand-story">${brand.story}</p>
          <div class="brand-hero-actions">
            <a class="btn btn-primary" href="${brand.website}" target="_blank" rel="noopener">Visit website ↗</a>
            <a class="btn btn-outline" href="mailto:${brand.email}?subject=Enquiry%20via%20PickADip%20—%20${encodeURIComponent(brand.name)}">✉️ Contact / Enquire</a>
          </div>
        </div>
      </div>
      <div class="brand-hero-img"><img src="${heroImg}" alt="${brand.name} dips"></div>`;

    $("#brandDipsTitle").textContent = `${brand.name}'s dips`;
    $("#brandDipsSub").textContent = `${dips.length} dip${dips.length === 1 ? "" : "s"} — buy direct from the maker.`;
    $("#brandDips").innerHTML = dips.map(dipCard).join("");

    $("#brandBuy").innerHTML = `
      <article class="buy-card">
        <span class="why-icon">🛒</span>
        <h3>Where to buy locally</h3>
        <p>${brand.buyLocal}</p>
        <p class="buy-note">Also available direct from ${brand.name} — tap “Visit Brand” on any dip above.</p>
      </article>
      <article class="buy-card buy-card-accent">
        <span class="why-icon">💬</span>
        <h3>Wholesale &amp; enquiries</h3>
        <p>Stocking ${brand.name}, planning an event, or just want to say hi?</p>
        <a class="btn btn-primary" href="mailto:${brand.email}?subject=Enquiry%20via%20PickADip%20—%20${encodeURIComponent(brand.name)}">Send an enquiry</a>
      </article>`;

    renderBrands($("#moreBrands"), BRANDS.filter((b) => b.id !== brand.id).slice(0, 4));
  }

  /* ---------- Get Listed form ---------- */
  const form = $("#listingForm");
  if (form) {
    const showErr = (id, show) => { const e = $("#err-" + id); if (e) e.classList.toggle("show", show); };
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("#bizName").value.trim();
      const email = $("#bizEmail").value.trim();
      const desc = $("#bizDesc").value.trim();
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      showErr("bizName", name.length < 2);
      showErr("bizEmail", !emailOk);
      showErr("bizDesc", desc.length < 20);
      if (name.length < 2 || !emailOk || desc.length < 20) return;
      const plan = $("#bizPlan").checked ? "Featured (£10/month)" : "Free Basic";
      $("#successMsg").textContent =
        `Thanks, ${name}! We've received your request for a ${plan} listing and will be in touch at ${email} within 2 working days.`;
      form.hidden = true;
      $("#formSuccess").hidden = false;
      $("#formSuccess").scrollIntoView({ behavior: "smooth", block: "center" });
    });
    ["bizName", "bizEmail", "bizDesc"].forEach((id) =>
      $("#" + id).addEventListener("input", () => showErr(id, false)));
  }
})();
