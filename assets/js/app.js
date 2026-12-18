(() => {
  "use strict";
  const { CATEGORIES, PRODUCTS, COMPANY } = window.MORSA;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const img = (name) => `assets/img/${name}.${name === "spiral-diagram" ? "jpg" : "png"}`;
  const byId = Object.fromEntries(PRODUCTS.map((p) => [p.id, p]));
  const catName = Object.fromEntries(CATEGORIES.map((c) => [c.id, c.name]));
  const num = (s) => { const m = String(s).match(/-?\d+(\.\d+)?/); return m ? parseFloat(m[0]) : NaN; };
  const range = (s) => { const m = String(s).match(/(\d+(?:\.\d+)?)\s*[–-]\s*(\d+(?:\.\d+)?)/); return m ? [parseFloat(m[1]), parseFloat(m[2])] : null; };
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------- toast ---------------- */
  let toastT;
  function toast(html) {
    const t = $("#toast");
    t.innerHTML = html;
    t.classList.add("show");
    clearTimeout(toastT);
    toastT = setTimeout(() => t.classList.remove("show"), 2400);
  }

  /* ---------------- nav, progress, scrollspy ---------------- */
  const nav = $("#nav");
  const progress = $("#progress");
  const totop = $("#totop");
  const sections = $$("section[id]");
  const navLinks = $$("#navLinks a");
  function onScroll() {
    const y = scrollY;
    nav.classList.toggle("is-scrolled", y > 40);
    totop.classList.toggle("show", y > 800);
    const h = document.documentElement.scrollHeight - innerHeight;
    progress.style.width = (h > 0 ? (y / h) * 100 : 0) + "%";
    let current = "";
    sections.forEach((s) => { if (s.offsetTop - 120 <= y) current = s.id; });
    navLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === "#" + current));
  }
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  totop.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));
  $("#burger").addEventListener("click", () => nav.classList.toggle("menu-open"));
  navLinks.forEach((a) => a.addEventListener("click", () => nav.classList.remove("menu-open")));
  $("#year").textContent = new Date().getFullYear();

  /* ---------------- ripple ---------------- */
  document.addEventListener("click", (e) => {
    const b = e.target.closest(".btn");
    if (!b) return;
    const r = b.getBoundingClientRect();
    const s = document.createElement("span");
    const d = Math.max(r.width, r.height);
    s.className = "ripple";
    s.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`;
    b.appendChild(s);
    setTimeout(() => s.remove(), 600);
  });

  /* ---------------- hero canvas: blueprint grid with travelling signals ---------------- */
  (function heroCanvas() {
    const c = $("#heroCanvas");
    const ctx = c.getContext("2d");
    const G = 48;
    let w, h, dpr, pulses = [], mouse = { x: -999, y: -999 };
    function resize() {
      dpr = Math.min(devicePixelRatio || 1, 2);
      w = c.clientWidth; h = c.clientHeight;
      c.width = w * dpr; c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function spawn() {
      const horiz = Math.random() < 0.5;
      const dir = Math.random() < 0.5 ? 1 : -1;
      pulses.push(horiz
        ? { x: dir > 0 ? 0 : w, y: Math.floor(Math.random() * (h / G)) * G, vx: dir * (1.5 + Math.random() * 2.5), vy: 0, life: 0 }
        : { x: Math.floor(Math.random() * (w / G)) * G, y: dir > 0 ? 0 : h, vx: 0, vy: dir * (1.5 + Math.random() * 2.5), life: 0 });
    }
    function frame() {
      ctx.clearRect(0, 0, w, h);
      ctx.lineWidth = 1;
      for (let x = 0; x <= w; x += G) {
        ctx.strokeStyle = "rgba(94,194,242,0.06)";
        ctx.beginPath(); ctx.moveTo(x + 0.5, 0); ctx.lineTo(x + 0.5, h); ctx.stroke();
      }
      for (let y = 0; y <= h; y += G) {
        ctx.beginPath(); ctx.moveTo(0, y + 0.5); ctx.lineTo(w, y + 0.5); ctx.stroke();
      }
      // mouse glow on intersections
      const R = 180;
      for (let x = 0; x <= w; x += G) for (let y = 0; y <= h; y += G) {
        const d = Math.hypot(x - mouse.x, y - mouse.y);
        if (d < R) {
          const a = 1 - d / R;
          ctx.fillStyle = `rgba(94,194,242,${a * 0.8})`;
          ctx.fillRect(x - 1.5, y - 1.5, 3, 3);
        }
      }
      if (!reduceMotion && pulses.length < 14 && Math.random() < 0.08) spawn();
      pulses = pulses.filter((p) => p.x >= -100 && p.x <= w + 100 && p.y >= -100 && p.y <= h + 100);
      for (const p of pulses) {
        p.x += p.vx; p.y += p.vy;
        const tx = p.x - p.vx * 30, ty = p.y - p.vy * 30;
        const g = ctx.createLinearGradient(tx, ty, p.x, p.y);
        g.addColorStop(0, "rgba(94,194,242,0)");
        g.addColorStop(1, "rgba(94,194,242,0.9)");
        ctx.strokeStyle = g; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(tx, ty + 0.5); ctx.lineTo(p.x, p.y + 0.5); ctx.stroke();
        ctx.fillStyle = "#f5a524";
        ctx.beginPath(); ctx.arc(p.x, p.y, 2.2, 0, Math.PI * 2); ctx.fill();
      }
      if (!reduceMotion) requestAnimationFrame(frame);
    }
    addEventListener("resize", () => { resize(); if (reduceMotion) frame(); });
    c.parentElement.addEventListener("mousemove", (e) => { const r = c.getBoundingClientRect(); mouse = { x: e.clientX - r.left, y: e.clientY - r.top }; });
    c.parentElement.addEventListener("mouseleave", () => (mouse = { x: -999, y: -999 }));
    resize();
    frame();
  })();

  /* ---------------- typewriter ---------------- */
  (function typer() {
    const el = $("#typeTarget");
    const words = ["every condition.", "dust & washdown.", "-30°C to +100°C.", "outdoor kiosks.", "solar fields.", "every condition."];
    if (reduceMotion) return;
    let wi = 0, ci = words[0].length, del = true;
    setTimeout(function tick() {
      const word = words[wi];
      if (del) { ci--; if (ci <= 0) { del = false; wi = (wi + 1) % words.length; } }
      else { ci++; if (ci >= words[wi].length) { del = true; el.textContent = words[wi]; return setTimeout(tick, 2200); } }
      el.textContent = (del ? word : words[wi]).slice(0, Math.max(ci, 0));
      setTimeout(tick, del ? 35 : 70);
    }, 3200);
  })();

  /* ---------------- marquee ---------------- */
  (function marquee() {
    const sizes = ["PG7", "PG9", "PG11", "PG13.5", "PG16", "PG21", "PG29", "PG36", "PG48", "M12×1.5", "M16×1.5", "M20×1.5", "M25×1.5", "M32×1.5", "M40×1.5", "M50×1.5"];
    const extras = ["IP68 SEALED", "POLYAMIDE 6", "MADE IN RAJKOT", "ROHS COMPLIANT", "HALOGEN FREE", "UV RESISTANT"];
    const items = sizes.map((s, i) => `<span><b>◆</b>${s}${i % 4 === 3 ? ` &nbsp; <b>●</b>${extras[(i / 4) | 0]}` : ""}</span>`).join("");
    $("#marquee").innerHTML = items + items;
  })();

  /* ---------------- reveal + counters ---------------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      $$("[data-count]", e.target).forEach(countUp);
      io.unobserve(e.target);
    });
  }, { threshold: 0.12 });
  $$(".reveal").forEach((el) => io.observe(el));
  function countUp(el) {
    const target = +el.dataset.count, pre = el.dataset.prefix || "", suf = el.dataset.suffix || "";
    const t0 = performance.now(), dur = reduceMotion ? 1 : 1400;
    (function step(t) {
      const k = Math.min(1, (t - t0) / dur);
      const v = Math.round(target * (1 - Math.pow(1 - k, 3)));
      el.textContent = pre + v + suf;
      if (k < 1) requestAnimationFrame(step);
    })(t0);
  }

  /* ---------------- 3D tilt ---------------- */
  function bindTilt(el, max = 8) {
    if (reduceMotion || matchMedia("(hover: none)").matches) return;
    el.addEventListener("mousemove", (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(900px) rotateY(${x * max}deg) rotateX(${-y * max}deg) translateY(-4px)`;
    });
    el.addEventListener("mouseleave", () => (el.style.transform = ""));
  }
  $$("[data-tilt]").forEach((el) => bindTilt(el, el.classList.contains("hero__visual") ? 10 : 6));

  /* ---------------- range slider fill ---------------- */
  function paintRange(r) { r.style.setProperty("--p", ((r.value - r.min) / (r.max - r.min)) * 100 + "%"); }
  $$(".range").forEach((r) => { paintRange(r); r.addEventListener("input", () => paintRange(r)); });

  /* =========================================================
     ENQUIRY CART
     ========================================================= */
  const CART_KEY = "morsa-enquiry";
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch { cart = []; }
  const saveCart = () => { localStorage.setItem(CART_KEY, JSON.stringify(cart)); renderCart(); };
  function addToCart(id, code = "", fromEl) {
    const key = id + "|" + code;
    const ex = cart.find((c) => c.key === key);
    if (ex) ex.qty += 1; else cart.push({ key, id, code, qty: 1 });
    saveCart();
    const p = byId[id];
    toast(`Added <b>${esc(code || p.name)}</b> to enquiry`);
    const badge = $("#cartCount");
    badge.classList.remove("bump"); void badge.offsetWidth; badge.classList.add("bump");
    if (fromEl && !reduceMotion) flyTo(fromEl, p.img);
  }
  function flyTo(fromEl, imgName) {
    const r = fromEl.getBoundingClientRect(), t = $("#cartBtn").getBoundingClientRect();
    const f = document.createElement("img");
    f.src = img(imgName); f.className = "fly";
    f.style.left = r.left + r.width / 2 - 30 + "px"; f.style.top = r.top + r.height / 2 - 30 + "px";
    document.body.appendChild(f);
    requestAnimationFrame(() => requestAnimationFrame(() => {
      f.style.left = t.left + t.width / 2 - 15 + "px"; f.style.top = t.top + t.height / 2 - 15 + "px";
      f.style.width = f.style.height = "30px"; f.style.opacity = "0.3";
    }));
    setTimeout(() => f.remove(), 750);
  }
  function renderCart() {
    const count = cart.reduce((a, c) => a + 1, 0);
    $("#cartCount").textContent = count;
    $("#formCartCount").textContent = count;
    const box = $("#cartItems");
    if (!cart.length) { box.innerHTML = `<div class="drawer__empty">Your enquiry list is empty.<br/>Tap <b>+</b> on any product, or click a row in a dimension table to add a specific part code.</div>`; }
    else box.innerHTML = cart.map((c, i) => {
      const p = byId[c.id];
      return `<div class="citem" data-i="${i}">
        <img src="${img(p.img)}" alt="" />
        <div><div class="citem__n">${esc(p.name)}</div>${c.code ? `<div class="citem__c">${esc(c.code)}</div>` : ""}
          <div class="qty"><button data-q="-1" aria-label="Decrease">−</button><input type="number" min="1" value="${c.qty}" aria-label="Quantity" /><button data-q="1" aria-label="Increase">+</button><small class="mono" style="color:var(--muted)">&nbsp;pcs/units</small></div>
        </div>
        <button class="citem__rm" aria-label="Remove">✕</button></div>`;
    }).join("");
    $$(".card__add").forEach((b) => b.classList.toggle("is-in", cart.some((c) => c.id === b.dataset.id)));
  }
  $("#cartItems").addEventListener("click", (e) => {
    const row = e.target.closest(".citem"); if (!row) return;
    const i = +row.dataset.i;
    if (e.target.closest(".citem__rm")) { cart.splice(i, 1); return saveCart(); }
    const q = e.target.closest("[data-q]");
    if (q) { cart[i].qty = Math.max(1, cart[i].qty + +q.dataset.q); saveCart(); }
  });
  $("#cartItems").addEventListener("change", (e) => {
    const row = e.target.closest(".citem"); if (!row || e.target.tagName !== "INPUT") return;
    cart[+row.dataset.i].qty = Math.max(1, parseInt(e.target.value) || 1); saveCart();
  });
  const drawer = $("#drawer");
  const openDrawer = () => { drawer.classList.add("is-open"); drawer.setAttribute("aria-hidden", "false"); };
  const closeDrawer = () => { drawer.classList.remove("is-open"); drawer.setAttribute("aria-hidden", "true"); };
  $("#cartBtn").addEventListener("click", openDrawer);
  $$("[data-close-drawer]").forEach((b) => b.addEventListener("click", closeDrawer));
  $("#cartClear").addEventListener("click", () => { cart = []; saveCart(); });
  function cartText() {
    return cart.map((c, i) => `${i + 1}. ${byId[c.id].name}${c.code ? " — " + c.code : ""} × ${c.qty}`).join("\n");
  }

  /* =========================================================
     PRODUCT CATALOGUE
     ========================================================= */
  let activeCat = "all", query = "";
  const filtersEl = $("#filters");
  const counts = PRODUCTS.reduce((a, p) => ((a[p.cat] = (a[p.cat] || 0) + 1), a), {});
  filtersEl.innerHTML = [`<button class="filter is-active" data-cat="all">All<small>${PRODUCTS.length}</small></button>`]
    .concat(CATEGORIES.map((c) => `<button class="filter" data-cat="${c.id}">${c.name}<small>${counts[c.id] || 0}</small></button>`)).join("");
  filtersEl.addEventListener("click", (e) => {
    const b = e.target.closest(".filter"); if (!b) return;
    activeCat = b.dataset.cat;
    $$(".filter", filtersEl).forEach((f) => f.classList.toggle("is-active", f === b));
    renderGrid();
  });
  const searchEl = $("#search");
  let sT;
  searchEl.addEventListener("input", () => { clearTimeout(sT); sT = setTimeout(() => { query = searchEl.value.trim(); renderGrid(); }, 120); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "/" && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); searchEl.focus(); searchEl.scrollIntoView({ block: "center", behavior: "smooth" }); }
  });

  const norm = (s) => String(s).toLowerCase().replace(/[\s×x\-_.]/g, "");
  function searchProduct(p, q) {
    if (!q) return { ok: true };
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    const text = (p.name + " " + p.desc + " " + p.tag + " " + catName[p.cat] + " " + p.specs.map((s) => s.join(" ")).join(" ") + " " + p.features.join(" ")).toLowerCase();
    if (words.every((w) => text.includes(w))) return { ok: true };
    // part code / table search
    const nq = norm(q);
    if (nq.length < 2) return { ok: false };
    for (let ti = 0; ti < p.tables.length; ti++) {
      const rows = p.tables[ti].rows;
      for (let ri = 0; ri < rows.length; ri++) {
        const cell = rows[ri].find((c) => norm(c).includes(nq));
        if (cell) return { ok: true, hit: { ti, ri, cell } };
      }
    }
    return { ok: false };
  }
  const hl = (s, q) => {
    if (!q) return esc(s);
    const words = q.split(/\s+/).filter((w) => w.length > 1).map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    if (!words.length) return esc(s);
    return esc(s).replace(new RegExp(`(${words.join("|")})`, "gi"), "<mark>$1</mark>");
  };
  let visible = [];
  function renderGrid() {
    const grid = $("#productGrid");
    const res = [];
    PRODUCTS.forEach((p) => {
      if (activeCat !== "all" && p.cat !== activeCat) return;
      const s = searchProduct(p, query);
      if (s.ok) res.push({ p, hit: s.hit });
    });
    visible = res.map((r) => r.p.id);
    $("#resultsInfo").textContent = query || activeCat !== "all"
      ? `${res.length} product${res.length === 1 ? "" : "s"}${query ? ` matching “${query}”` : ""}${activeCat !== "all" ? ` in ${catName[activeCat]}` : ""}`
      : `${res.length} products · ${PRODUCTS.reduce((a, p) => a + p.tables.reduce((b, t) => b + t.rows.length, 0), 0)} catalogued part variants`;
    if (!res.length) { grid.innerHTML = `<div class="empty"><h3 class="h3" style="margin:0 0 .5rem">No match</h3>Try a thread size like <b>PG21</b>, a code like <b>EBPA</b>, or a word like <b>stainless</b>.</div>`; return; }
    grid.innerHTML = res.map(({ p, hit }, i) => {
      const variants = p.tables.reduce((a, t) => a + t.rows.length, 0);
      return `<article class="card" data-id="${p.id}" ${hit ? `data-hit="${hit.ti},${hit.ri}"` : ""} style="animation-delay:${Math.min(i, 12) * 40}ms" tabindex="0">
        <div class="card__media"><span class="card__tag">${esc(p.tag)}</span><img loading="lazy" src="${img(p.img)}" alt="${esc(p.name)}" class="${p.range ? "crop" : ""}" /></div>
        <div class="card__body">
          <span class="card__cat">${esc(catName[p.cat])}</span>
          <h3 class="card__title">${hl(p.name, query)}</h3>
          ${hit ? `<span class="card__hit">matches ${esc(hit.cell)}</span>` : `<p class="card__desc">${esc(p.desc)}</p>`}
          <div class="card__foot">
            <span class="card__meta">${variants ? variants + " variants" : "Ask for sizes"}${p.temp ? ` · ${p.temp[0]}°…${p.temp[1]}°C` : ""}</span>
            <button class="card__add" data-id="${p.id}" aria-label="Add ${esc(p.name)} to enquiry">+</button>
          </div>
        </div></article>`;
    }).join("");
    $$(".card", grid).forEach((c) => bindTilt(c, 5));
    renderCart();
  }
  $("#productGrid").addEventListener("click", (e) => {
    const add = e.target.closest(".card__add");
    if (add) { e.stopPropagation(); return addToCart(add.dataset.id, "", add); }
    const card = e.target.closest(".card"); if (!card) return;
    const hit = card.dataset.hit ? card.dataset.hit.split(",").map(Number) : null;
    openModal(card.dataset.id, hit);
  });
  $("#productGrid").addEventListener("keydown", (e) => {
    if (e.key === "Enter" && e.target.classList.contains("card")) openModal(e.target.dataset.id);
  });

  /* ---------------- product modal ---------------- */
  const modal = $("#modal");
  let currentId = null, lastFocus = null;
  function openModal(id, hit) {
    const p = byId[id]; if (!p) return;
    currentId = id;
    lastFocus = lastFocus || document.activeElement;
    const gallery = p.gallery || [p.img];
    const tabs = [];
    if (p.specs.length) tabs.push({ label: "Specifications", html: `<table class="spec">${p.specs.map(([k, v]) => `<tr><td>${esc(k)}</td><td>${esc(v)}</td></tr>`).join("")}</table>` });
    p.tables.forEach((t, ti) => tabs.push({ label: t.title.replace("Dimension & Packaging", "Sizes"), html: tableHTML(t, ti) }));
    if (id === "spiral-gland") tabs.push({ label: "How it works", html: `<img src="${img("spiral-diagram")}" alt="Spiral strain relief diagram" style="max-width:320px;margin:0 auto;border-radius:12px" />` });
    const activeTab = hit ? hit[0] + (p.specs.length ? 1 : 0) : 0;

    $("#modalBody").innerHTML = `<div class="pd">
      <div class="pd__media">
        <div class="pd__zoom" id="pdZoom"><img src="${img(gallery[0])}" alt="${esc(p.name)}" /></div>
        ${gallery.length > 1 ? `<div class="pd__thumbs">${gallery.map((g, i) => `<button class="${i ? "" : "is-active"}" data-g="${g}"><img src="${img(g)}" alt="" /></button>`).join("")}</div>` : ""}
        <p class="pd__hint">Hover image to zoom · ← → to browse products</p>
      </div>
      <div class="pd__info">
        <p class="eyebrow">${esc(catName[p.cat])} · ${esc(p.tag)}</p>
        <h2 id="modalTitle">${esc(p.name)}</h2>
        <p>${esc(p.desc)}</p>
        ${p.features.length ? `<div class="pd__features">${p.features.map((f) => `<span>${esc(f)}</span>`).join("")}</div>` : ""}
        <div class="pd__actions">
          <button class="btn btn--primary" id="pdAdd">+ Add to enquiry</button>
          <a class="btn btn--ghost" href="https://wa.me/${COMPANY.phoneRaw}?text=${encodeURIComponent(`Hello MORSA, I'd like a quote / datasheet for: ${p.name}`)}" target="_blank" rel="noopener">Ask on WhatsApp</a>
        </div>
        ${tabs.length ? `<div class="ptabs">${tabs.map((t, i) => `<button class="ptab ${i === activeTab ? "is-active" : ""}" data-t="${i}">${esc(t.label)}</button>`).join("")}</div>
        ${tabs.map((t, i) => `<div class="ppanel ${i === activeTab ? "is-active" : ""}" data-p="${i}">${t.html}</div>`).join("")}` : `<p class="note">Sizes and variants available on request — add to your enquiry list and we'll send the datasheet.</p>`}
      </div></div>`;

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    $("#modalBody").scrollTop = 0;
    history.replaceState(null, "", "#product/" + id);

    // interactions
    $("#pdAdd").addEventListener("click", (e) => addToCart(id, "", e.currentTarget));
    $$(".ptab").forEach((b) => b.addEventListener("click", () => {
      $$(".ptab").forEach((x) => x.classList.toggle("is-active", x === b));
      $$(".ppanel").forEach((x) => x.classList.toggle("is-active", x.dataset.p === b.dataset.t));
    }));
    $$(".pd__thumbs button").forEach((b) => b.addEventListener("click", () => {
      $$(".pd__thumbs button").forEach((x) => x.classList.toggle("is-active", x === b));
      $("#pdZoom img").src = img(b.dataset.g);
    }));
    const zoom = $("#pdZoom");
    zoom.addEventListener("mousemove", (e) => {
      const r = zoom.getBoundingClientRect();
      zoom.firstElementChild.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`;
      zoom.classList.add("zooming");
    });
    zoom.addEventListener("mouseleave", () => zoom.classList.remove("zooming"));
    $$(".dt__block").forEach((block) => bindTable(block, p));
    if (hit) {
      const row = $(`.dt__block[data-ti="${hit[0]}"] tbody tr[data-ri="${hit[1]}"]`);
      if (row) setTimeout(() => { row.scrollIntoView({ block: "center", behavior: "smooth" }); row.classList.add("flash"); }, 350);
    }
    $(".modal__close").focus({ preventScroll: true });
  }
  function closeModal() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    currentId = null;
    history.replaceState(null, "", location.pathname + location.search);
    if (lastFocus) { lastFocus.focus?.({ preventScroll: true }); lastFocus = null; }
  }
  function stepModal(dir) {
    const list = visible.length ? visible : PRODUCTS.map((p) => p.id);
    let i = list.indexOf(currentId);
    i = (i + dir + list.length) % list.length;
    openModal(list[i]);
  }
  $$("[data-close]", modal).forEach((b) => b.addEventListener("click", closeModal));
  $("#modalPrev").addEventListener("click", () => stepModal(-1));
  $("#modalNext").addEventListener("click", () => stepModal(1));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { if (modal.classList.contains("is-open")) closeModal(); closeDrawer(); }
    if (modal.classList.contains("is-open") && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) {
      if (e.key === "ArrowRight") stepModal(1);
      if (e.key === "ArrowLeft") stepModal(-1);
    }
  });

  function tableHTML(t, ti) {
    return `<div class="dt__block" data-ti="${ti}">
      <div class="dt__tools"><input class="dt__filter" placeholder="Filter ${t.rows.length} rows…" /><span class="mono note dt__count">${t.rows.length} rows</span></div>
      <div class="dt__wrap"><table class="dt"><thead><tr>${t.head.map((h, i) => `<th data-c="${i}">${esc(h)}</th>`).join("")}</tr></thead>
      <tbody>${t.rows.map((r, ri) => `<tr data-ri="${ri}">${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>
      <p class="dt__hint">Click a column to sort · click a row to add that exact part to your enquiry</p></div>`;
  }
  function codeForRow(t, row) {
    // prefer a column that looks like a part code
    const idx = t.head.findIndex((h) => /code|part|cat\.|catalog|item|specification/i.test(h));
    const label = idx >= 0 ? row[idx] : row[0];
    const ctx = idx > 0 ? ` (${row[0]})` : "";
    return label + ctx;
  }
  function bindTable(block, p) {
    const t = p.tables[+block.dataset.ti];
    const tbody = $("tbody", block);
    const rows = $$("tr", tbody);
    $(".dt__filter", block).addEventListener("input", (e) => {
      const q = norm(e.target.value);
      let n = 0;
      rows.forEach((r) => { const ok = !q || norm(r.textContent).includes(q); r.style.display = ok ? "" : "none"; n += ok; });
      $(".dt__count", block).textContent = `${n} / ${rows.length} rows`;
    });
    $$("th", block).forEach((th) => th.addEventListener("click", () => {
      const c = +th.dataset.c;
      const dir = th.dataset.dir === "asc" ? "desc" : "asc";
      $$("th", block).forEach((x) => delete x.dataset.dir);
      th.dataset.dir = dir;
      const sorted = [...rows].sort((a, b) => {
        const A = a.children[c].textContent, B = b.children[c].textContent;
        const numLike = (x) => /^[\s≥Φ±~-]*\d/.test(x);
        const nA = numLike(A) ? num(A) : NaN, nB = numLike(B) ? num(B) : NaN;
        const v = !isNaN(nA) && !isNaN(nB) && nA !== nB ? nA - nB : A.localeCompare(B, undefined, { numeric: true });
        return dir === "asc" ? v : -v;
      });
      sorted.forEach((r) => tbody.appendChild(r));
    }));
    tbody.addEventListener("click", (e) => {
      const tr = e.target.closest("tr"); if (!tr) return;
      const row = t.rows[+tr.dataset.ri];
      tr.classList.add("is-picked");
      addToCart(p.id, codeForRow(t, row), tr);
    });
  }

  // deep link
  function fromHash() {
    const m = location.hash.match(/^#product\/(.+)$/);
    if (m && byId[m[1]]) openModal(m[1]);
  }

  /* =========================================================
     TOOL TABS
     ========================================================= */
  $("#toolTabs").addEventListener("click", (e) => {
    const b = e.target.closest(".tab"); if (!b) return;
    $$("#toolTabs .tab").forEach((x) => x.classList.toggle("is-active", x === b));
    $$(".tool").forEach((p) => { const on = p.dataset.panel === b.dataset.tool; p.classList.toggle("is-active", on); if (on) p.classList.add("in"); });
    if (b.dataset.tool === "conduit") updateConduit();
  });
  function segBind(el, cb) {
    el.addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return;
      $$("button", el).forEach((x) => x.classList.toggle("is-active", x === b));
      cb(b.dataset.v);
    });
  }
  function matchCard({ p, title, sub, min, max, d, best, code }) {
    const span = Math.max(max, d) - Math.min(min, d) || 1;
    const lo = Math.min(min, d);
    return `<div class="match ${best ? "match--best" : ""}" data-id="${p.id}" data-code="${esc(code || "")}" title="Click to open ${esc(p.name)}">
      <img src="${img(p.img)}" alt="" loading="lazy" />
      <div style="flex:1;min-width:0"><div class="match__t">${esc(title)}</div><div class="match__s">${sub}</div>
      ${min != null ? `<div class="fitbar"><i style="left:${((min - lo) / span) * 100}%;right:${100 - ((max - lo) / span) * 100}%"></i><b style="left:calc(${((d - lo) / span) * 100}% - 1px)"></b></div>` : ""}
      </div></div>`;
  }
  $$(".matches").forEach((m) => m.addEventListener("click", (e) => {
    const c = e.target.closest(".match"); if (!c) return;
    const p = byId[c.dataset.id];
    let hit = null;
    if (c.dataset.code) p.tables.forEach((t, ti) => t.rows.forEach((r, ri) => { if (!hit && r.includes(c.dataset.code)) hit = [ti, ri]; }));
    openModal(c.dataset.id, hit);
  }));

  /* ---------------- gland finder ---------------- */
  const GLANDS = [];
  (function buildGlands() {
    const pa = byId["pa-gland"], mg = byId["metal-gland"], sg = byId["spiral-gland"];
    if (!pa || !mg || !sg) return;
    pa.tables.forEach((t) => t.rows.forEach((r) => { const rg = range(r[4]); GLANDS.push({ p: pa, thread: r[0], type: /^PG/.test(r[0]) ? "PG" : "M", min: rg[0], max: rg[1], code: r[3], codes: `${r[1]} · ${r[2]} · ${r[3]}` }); }));
    mg.tables.forEach((t) => t.rows.forEach((r) => { const rg = range(r[2]); GLANDS.push({ p: mg, thread: r[1], type: /^PG/.test(r[1]) ? "PG" : "M", min: rg[0], max: rg[1], code: r[0], codes: `${r[0]} · MOQ ${r[3]}` }); }));
    sg.tables.forEach((t) => t.rows.forEach((r) => { const rg = range(r[5]); GLANDS.push({ p: sg, thread: r[1], type: /^PG/.test(r[1]) ? "PG" : "M", min: rg[0], max: rg[1], code: r[0], codes: `${r[0]} · spanner ${r[4]} mm` }); }));
  })();
  let gMat = "all", gThr = "all";
  const gR = $("#glandRange");
  function updateGland() {
    const d = parseFloat(gR.value);
    $("#glandVal").textContent = d.toFixed(1);
    const rr = 20 + (d / 48) * 58;
    $("#cableCircle").setAttribute("r", rr.toFixed(1));
    $("#cableCore").setAttribute("r", (rr * 0.38).toFixed(1));
    let list = GLANDS.filter((g) => d >= g.min && d <= g.max && (gMat === "all" || g.p.id === gMat) && (gThr === "all" || g.type === gThr));
    // best fit = cable closest to the middle of clamp range, per product
    const bestByProduct = {};
    list.forEach((g) => {
      const score = Math.abs(d - (g.min + g.max) / 2) / (g.max - g.min);
      if (!bestByProduct[g.p.id] || score < bestByProduct[g.p.id].score) bestByProduct[g.p.id] = { g, score };
    });
    list.sort((a, b) => (Math.abs(d - (a.min + a.max) / 2) / (a.max - a.min)) - (Math.abs(d - (b.min + b.max) / 2) / (b.max - b.min)));
    $("#glandSummary").innerHTML = list.length
      ? `${list.length} gland${list.length > 1 ? "s" : ""} fit a ${d} mm cable<small>Green bar = clamping range, black tick = your cable. ★ marks the most centred fit for each gland type — click any card for full specs.</small>`
      : `No gland fits ${d} mm<small>Try another material/thread filter or contact us for a custom solution.</small>`;
    $("#glandMatches").innerHTML = list.map((g) => matchCard({
      p: g.p, title: `${g.thread} · ${g.p.id === "pa-gland" ? "Polyamide" : g.p.id === "metal-gland" ? "Brass" : "Spiral"}`,
      sub: `Clamp ${g.min}–${g.max} mm<br><span class="mono">${esc(g.codes)}</span>`, min: g.min, max: g.max, d, best: bestByProduct[g.p.id]?.g === g, code: g.code,
    })).join("");
  }
  gR.addEventListener("input", updateGland);
  segBind($("#glandMaterial"), (v) => { gMat = v; updateGland(); });
  segBind($("#glandThread"), (v) => { gThr = v; updateGland(); });
  updateGland();

  /* ---------------- conduit sizer ---------------- */
  const CONDUITS = [
    ["pa6-conduit", 3, (r) => `${r[1]} / ${r[2]}`, (r) => r[1]],
    ["slit-conduit", 3, (r) => `${r[1]} / ${r[2]}`, (r) => r[1]],
    ["pe-conduit", 3, (r) => `${r[1]} / ${r[2]}`, (r) => r[1]],
    ["swr-conduit", 4, (r) => `${r[1]} / ${r[2]}`, (r) => r[1]],
    ["gi-conduit", 2, (r) => r[0], (r) => r[0]],
    ["gi-pvc-conduit", 2, (r) => r[0], (r) => r[0]],
    ["lt-conduit", 2, (r) => r[0], (r) => r[0]],
  ].filter(([id]) => Boolean(byId[id]));
  function updateConduit() {
    const n = +$("#nCables").value, d = +$("#dCable").value, fill = +$("#fill").value / 100;
    $("#nCablesVal").textContent = n; $("#dCableVal").textContent = d.toFixed(1) + " mm"; $("#fillVal").textContent = Math.round(fill * 100) + "%";
    const req = d * Math.sqrt(n / fill);
    const out = [];
    CONDUITS.forEach(([id, col, codes, code]) => {
      const p = byId[id];
      const rows = p.tables[0].rows.map((r) => ({ r, id: num(r[col]) })).filter((x) => x.id >= req).sort((a, b) => a.id - b.id);
      if (rows.length) out.push({ p, row: rows[0].r, idmm: rows[0].id, codes: codes(rows[0].r), code: code(rows[0].r) });
    });
    $("#conduitSummary").innerHTML = `Need ≥ ${req.toFixed(1)} mm inner diameter<small>${n} × ${d} mm cables at ${Math.round(fill * 100)}% fill. Smallest suitable size in each conduit family:</small>`;
    $("#conduitMatches").innerHTML = out.length ? out.map((o, i) => matchCard({
      p: o.p, title: o.p.name,
      sub: `ID ${o.idmm} mm · <span class="mono">${esc(o.codes)}</span>`, d: req, best: false, code: o.code,
    })).join("") : `<p class="note">Bundle exceeds the largest catalogued conduit — split the run or contact MORSA.</p>`;
    drawBundle(n, d, req);
  }
  function drawBundle(n, d, req) {
    const cv = $("#bundleCanvas"), ctx = cv.getContext("2d");
    const W = cv.width, R = W / 2 - 10, s = R / (req / 2);
    ctx.clearRect(0, 0, W, W);
    ctx.save(); ctx.translate(W / 2, W / 2);
    // conduit corrugation
    ctx.strokeStyle = "#1c1f24"; ctx.lineWidth = 8;
    ctx.beginPath(); ctx.arc(0, 0, R + 4, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = "#555"; ctx.lineWidth = 1; ctx.setLineDash([3, 4]);
    ctx.beginPath(); ctx.arc(0, 0, R, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
    // hexagonal packing: take the n lattice points closest to the centre
    const r = (d / 2) * s;
    const pts = [];
    const span = Math.ceil(Math.sqrt(n)) + 3;
    for (let row = -span; row <= span; row++) for (let col = -span; col <= span; col++) {
      const x = (col + (row & 1 ? 0.5 : 0)) * 2 * r, y = row * Math.sqrt(3) * r;
      pts.push([x, y, Math.hypot(x, y)]);
    }
    pts.sort((a, b) => a[2] - b[2]);
    const sel = pts.slice(0, n);
    const cx = sel.reduce((a, p) => a + p[0], 0) / n, cy = sel.reduce((a, p) => a + p[1], 0) / n;
    const pos = sel.map(([x, y]) => [x - cx, y - cy]);
    const colors = ["#2f5aa8", "#c0392b", "#1c1f24", "#e0a050", "#27ae60", "#7f8c8d"];
    pos.forEach(([x, y], i) => {
      ctx.fillStyle = colors[i % colors.length];
      ctx.beginPath(); ctx.arc(x, y, r * 0.96, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#d28b3c"; ctx.beginPath(); ctx.arc(x, y, r * 0.42, 0, Math.PI * 2); ctx.fill();
    });
    ctx.restore();
    ctx.fillStyle = "#5d6b7e"; ctx.font = "600 12px JetBrains Mono, monospace"; ctx.textAlign = "center";
    ctx.fillText(`ID ${req.toFixed(1)} mm`, W / 2, W - 2);
  }
  ["#nCables", "#dCable", "#fill"].forEach((s) => $(s).addEventListener("input", updateConduit));
  updateConduit();

  /* ---------------- heat shrink picker ---------------- */
  const sR = $("#shrinkRange");
  let shrinkBest = null;
  function updateShrink() {
    const d = parseFloat(sR.value);
    $("#shrinkVal").textContent = d.toFixed(1);
    const woer = byId["woer-shrink"], poly = byId["polycab-shrink"];
    const opts = [];
    if (woer) woer.tables[0].rows.forEach((r) => { const sup = num(r[3]), rec = num(r[1]); if (sup > d && rec <= d) opts.push({ p: woer, title: `WOER Ø${r[0]} mm`, sup, rec, code: r[0], sub: `Supplied ${r[3]} → recovers to ${r[1]} mm · wall ${r[2]} mm · ${r[4]} m spool` }); });
    if (poly) poly.tables[0].rows.forEach((r) => { const sup = num(r[1]), rec = num(r[2]); if (sup > d && rec <= d) opts.push({ p: poly, title: `Polycab size ${r[0]}`, sup, rec, code: r[0], sub: `Supplied ${r[1]} → recovers to ${r[2]} mm · wall ${r[3]} mm · ${r[5]} m spool` }); });
    opts.sort((a, b) => a.sup - b.sup);
    const bestW = opts.find((o) => o.p === woer), bestP = opts.find((o) => o.p === poly);
    shrinkBest = opts[0] || null;
    $("#shrinkSummary").innerHTML = opts.length
      ? `${opts.length} sleeve sizes will shrink tight onto ${d} mm<small>Rule: supplied ID must be larger than your diameter and fully recovered ID must be smaller. Tightest options first.</small>`
      : `No catalogued sleeve fits ${d} mm<small>Contact MORSA for larger sizes or dual-wall tubing.</small>`;
    $("#shrinkMatches").innerHTML = opts.slice(0, 12).map((o) => matchCard({ p: o.p, title: o.title, sub: o.sub, min: o.rec, max: o.sup, d, best: o === bestW || o === bestP, code: o.code })).join("");
    // viz
    const ref = shrinkBest ? shrinkBest.sup : d * 1.2;
    const k = 110 / ref;
    $("#shrinkWire").style.height = Math.max(3, d * k) + "px";
    const tube = $("#shrinkTube");
    tube.classList.remove("hot");
    tube.style.transition = "none";
    tube.style.height = Math.max(6, ref * k) + "px";
  }
  sR.addEventListener("input", updateShrink);
  $("#shrinkAnimate").addEventListener("click", () => {
    if (!shrinkBest) return toast("No sleeve fits this diameter");
    const d = parseFloat(sR.value), k = 110 / shrinkBest.sup;
    const tube = $("#shrinkTube");
    tube.style.transition = "";
    void tube.offsetWidth;
    tube.classList.add("hot");
    tube.style.height = Math.max(4, d * k + 6) + "px";
    setTimeout(() => tube.classList.remove("hot"), 1300);
  });
  updateShrink();

  /* =========================================================
     IP DECODER
     ========================================================= */
  const SOLID = [
    "No protection against contact or ingress of objects.",
    "Protected against solid objects > 50 mm (e.g. the back of a hand).",
    "Protected against solid objects > 12.5 mm (e.g. fingers).",
    "Protected against solid objects > 2.5 mm (tools, thick wires).",
    "Protected against solid objects > 1 mm (most wires, screws).",
    "Dust protected — ingress not entirely prevented, but no harmful deposits.",
    "Dust-tight — zero ingress of dust over the full service life.",
  ];
  const LIQUID = [
    "No protection against water.",
    "Protected against vertically dripping water.",
    "Protected against dripping water when tilted up to 15°.",
    "Protected against spraying water up to 60° from vertical.",
    "Protected against splashing water from any direction.",
    "Protected against water jets (6.3 mm nozzle) from any direction.",
    "Protected against powerful water jets (12.5 mm nozzle).",
    "Protected against temporary immersion up to 1 m for 30 minutes.",
    "Protected against continuous immersion beyond 1 m — conditions specified by manufacturer (MORSA: up to 5 bar).",
  ];
  let ipS = 6, ipL = 8;
  function renderIP() {
    $("#solidRow").innerHTML = SOLID.map((_, i) => `<button class="${i === ipS ? "is-active" : ""}" data-v="${i}">${i}</button>`).join("");
    $("#liquidRow").innerHTML = LIQUID.map((_, i) => `<button class="${i === ipL ? "is-active" : ""}" data-v="${i}">${i}</button>`).join("");
    $("#solidDesc").textContent = SOLID[ipS];
    $("#liquidDesc").textContent = LIQUID[ipL];
    const sd = $("#ipSolid"), ld = $("#ipLiquid");
    if (sd.textContent != ipS) { sd.classList.remove("flip"); void sd.offsetWidth; sd.classList.add("flip"); }
    if (ld.textContent != ipL) { ld.classList.remove("flip"); void ld.offsetWidth; ld.classList.add("flip"); }
    sd.textContent = ipS; ld.textContent = ipL;
    const rated = PRODUCTS.filter((p) => p.ip).filter((p) => { const [a, b] = p.ip.slice(2).split("").map(Number); return a >= ipS && b >= ipL; });
    $("#ipProducts").innerHTML = `<p>MORSA products rated IP${ipS}${ipL} or higher (${rated.length}):</p>` +
      (rated.length ? rated.map((p) => `<a data-id="${p.id}">${esc(p.name)} · ${p.ip}</a>`).join("") : `<p>None at this level — but every core gland is IP68.</p>`);
  }
  $("#solidRow").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) { ipS = +b.dataset.v; renderIP(); } });
  $("#liquidRow").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) { ipL = +b.dataset.v; renderIP(); } });
  $("#ipSolid").addEventListener("click", () => { ipS = (ipS + 1) % SOLID.length; renderIP(); });
  $("#ipLiquid").addEventListener("click", () => { ipL = (ipL + 1) % LIQUID.length; renderIP(); });
  $("#ipProducts").addEventListener("click", (e) => { const a = e.target.closest("a[data-id]"); if (a) openModal(a.dataset.id); });
  renderIP();

  /* =========================================================
     TEMPERATURE CHART
     ========================================================= */
  const TMIN = -100, TMAX = 300;
  const tPct = (v) => ((Math.min(v, TMAX) - TMIN) / (TMAX - TMIN)) * 100;
  function tColor(v) {
    const stops = [[-100, [38, 120, 200]], [0, [94, 194, 242]], [80, [247, 185, 85]], [150, [239, 107, 58]], [500, [190, 40, 40]]];
    for (let i = 1; i < stops.length; i++) if (v <= stops[i][0]) {
      const [a, ca] = stops[i - 1], [b, cb] = stops[i], k = (v - a) / (b - a);
      return `rgb(${ca.map((c, j) => Math.round(c + (cb[j] - c) * k)).join(",")})`;
    }
    return "rgb(190,40,40)";
  }
  (function renderTemp() {
    const el = $("#tempChart");
    const items = PRODUCTS.filter((p) => p.temp).sort((a, b) => (b.temp[1] - b.temp[0]) - (a.temp[1] - a.temp[0]));
    el.innerHTML = items.map((p, i) => `<div class="trow" data-id="${p.id}" data-min="${p.temp[0]}" data-max="${p.temp[1]}">
      <span class="trow__name" title="${esc(p.name)}">${esc(p.name)}</span>
      <div class="trow__track"><div class="trow__bar ${p.temp[1] > TMAX ? "is-clipped" : ""}" style="left:${tPct(p.temp[0])}%;width:${tPct(p.temp[1]) - tPct(p.temp[0])}%;background:linear-gradient(90deg,${tColor(p.temp[0])},${tColor(p.temp[1])});animation-delay:${i * 40}ms"></div>
      <span class="trow__lbl" style="${p.temp[1] > TMAX ? "right:0;top:-14px" : `left:calc(${tPct(p.temp[1])}% + 6px)`}">${p.temp[0]}°C → ${p.temp[1]}°C</span></div></div>`).join("") +
      `<div class="temp__axis">${[-100, -50, 0, 50, 100, 150, 200, 250, 300].map((v) => `<span style="left:${tPct(v)}%">${v}°</span>`).join("")}</div>
      <div class="temp__zero" id="tZero"></div><div class="temp__line" id="tLine"></div>`;
    el.addEventListener("click", (e) => { const r = e.target.closest(".trow"); if (r) openModal(r.dataset.id); });
    const probe = $("#probe");
    probe.min = TMIN; probe.max = TMAX; paintRange(probe);
    function place() {
      const track = $(".trow__track", el);
      if (!track) return;
      const er = el.getBoundingClientRect(), tr = track.getBoundingClientRect();
      const x = (v) => tr.left - er.left + (tPct(v) / 100) * tr.width;
      const v = +probe.value;
      $("#probeVal").textContent = v + "°C";
      const line = $("#tLine");
      line.style.left = x(v) + "px"; line.dataset.v = v + "°C";
      $("#tZero").style.left = x(0) + "px";
      let ok = 0;
      $$(".trow", el).forEach((r) => { const inR = v >= +r.dataset.min && v <= +r.dataset.max; r.classList.toggle("is-out", !inR); ok += inR; });
      line.dataset.v = `${v}°C · ${ok} suitable`;
    }
    probe.addEventListener("input", place);
    addEventListener("resize", place);
    setTimeout(place, 50);
  })();

  /* =========================================================
     CONTACT FORM → mailto / WhatsApp
     ========================================================= */
  let via = "email";
  $$("#contactForm [data-via]").forEach((b) => b.addEventListener("click", () => (via = b.dataset.via)));
  $("#contactForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const lines = [
      `Name: ${f.get("name")}`,
      f.get("company") && `Company: ${f.get("company")}`,
      f.get("phone") && `Phone: ${f.get("phone")}`,
      f.get("email") && `Email: ${f.get("email")}`,
      "",
      f.get("message") || "",
    ].filter((l) => l !== false && l !== null && l !== undefined);
    if (f.get("includeCart") && cart.length) lines.push("", "Enquiry list:", cartText());
    const body = lines.join("\n");
    if (via === "whatsapp") window.open(`https://wa.me/${COMPANY.phoneRaw}?text=${encodeURIComponent("Hello MORSA,\n\n" + body)}`, "_blank", "noopener");
    else location.href = `mailto:${COMPANY.email}?subject=${encodeURIComponent("Quote request — " + (f.get("company") || f.get("name")))}&body=${encodeURIComponent(body)}`;
    toast("Opening your " + (via === "whatsapp" ? "WhatsApp" : "email app") + "…");
  });
  $("#cartCheckout").addEventListener("click", () => setTimeout(() => $("#contactForm [name=name]").focus({ preventScroll: true }), 600));

  /* ---------------- init ---------------- */
  renderGrid();
  renderCart();
  fromHash();
  addEventListener("hashchange", fromHash);
})();
