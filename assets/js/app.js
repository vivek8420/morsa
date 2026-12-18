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
