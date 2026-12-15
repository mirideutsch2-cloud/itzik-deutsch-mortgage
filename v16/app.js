/* Itzik v16 · "the drawing". Runs after gsap-boot.js (skill kit: Lenis, data-split headline reveals, data-magnet).
   Everything has its final state in the markup; motion only animates FROM hidden, and nothing moves with reduced motion.
   Lead rules: no scroll-reveal on forms or proof, no pin before the first information. */
document.addEventListener("DOMContentLoaded", () => {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const G = typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined" && !reduced;
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];

  /* header: solid after the hero, hides on the way down */
  const hd = $(".hd");
  let lastY = scrollY;
  const onScroll = () => {
    const y = scrollY;
    hd.classList.toggle("is-solid", y > 40);
    if (y > 400 && y > lastY + 2) hd.classList.add("is-hidden"); else if (y < lastY - 2 || y < 400) hd.classList.remove("is-hidden");
    lastY = y;
  };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* in-page links through Lenis */
  $$('a[href^="#"]').forEach(a => a.addEventListener("click", e => {
    const t = $(a.getAttribute("href")); if (!t) return;
    e.preventDefault();
    if (window.__lenis) window.__lenis.scrollTo(t, { offset: -70 }); else t.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
  }));

  /* a stroke that draws itself (every path has pathLength=1) */
  const draw = (els, opts = {}) => G ? gsap.fromTo(els, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.1, ease: "power2.inOut", stagger: .05, ...opts }) : null;

  /* 01 · hero: the building is drawn line by line, then the red pen finds your flat */
  if (G) {
    const tl = gsap.timeline({ delay: .2 });
    tl.add(draw(".draw--building .ink", { duration: 1.2, stagger: .035 }))
      .from(".draw--building text", { opacity: 0, duration: .5 }, "-=.3")
      .add(draw(".draw--building .pen", { duration: .6, stagger: .25 }), "-=.4");
  }

  /* 02 · problem: the pen brackets what the bank does not check */
  if (G) gsap.timeline({ scrollTrigger: { trigger: ".sheet", start: "top 70%", once: true } })
    .add(draw(".sheet__mark .pen", { duration: .6, stagger: .3 }))
    .from(".sheet__note", { opacity: 0, x: 12, duration: .4 }, "-=.2")
    .from(".sheet__row--no .box", { scale: 0, duration: .3, stagger: .1, ease: "back.out(2)" }, "<");

  /* the quiet line after the peak: words light up with the scroll (Hebrew-safe word split) */
  const q = $("[data-scrub]");
  if (q) {
    const wrap = node => [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const f = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(t => { if (!t) return; if (/^\s+$/.test(t)) f.append(t); else { const s = document.createElement("span"); s.className = "w"; s.textContent = t; f.append(s); } });
        n.replaceWith(f);
      } else wrap(n);
    });
    wrap(q);
    const words = q.querySelectorAll(".w");
    if (!G) words.forEach(w => w.classList.add("on"));
    else ScrollTrigger.create({ trigger: q, start: "top 85%", end: "bottom 50%", scrub: true,
      onUpdate: st => { const k = Math.round(st.progress * words.length); words.forEach((w, i) => w.classList.toggle("on", i < k)); } });
  }

  /* 03 · guide: the red pen circles "עוד לא"; Itzik rises behind the desk */
  if (G) {
    draw(".circled .pen", { duration: .9, delay: .6, scrollTrigger: { trigger: ".circled", start: "top 80%", once: true } });
    gsap.from(".guide__photo img", { yPercent: 12, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: ".guide__photo", start: "top 85%", once: true } });
  }

  /* 04 · trust: the dimension line opens and 25 is measured out */
  const n25 = $(".dim25__n");
  if (G && n25) {
    gsap.from(".dim25__line", { scaleX: 0, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: ".dim25", start: "top 80%", once: true } });
    const c = { v: 0 };
    gsap.to(c, { v: 25, duration: 1.4, ease: "power2.out", onUpdate: () => (n25.textContent = Math.round(c.v)), scrollTrigger: { trigger: ".dim25", start: "top 80%", once: true } });
  }

  /* 05 · how it works — THE moment: one layer of the house per step.
     Desktop: pinned, scrubbed by the scroll (it comes after the first information). Phone: drawn in order on arrival. */
  const steps = $(".steps");
  if (steps) {
    const layers = $$(".draw--house .layer"), items = $$(".step"), cap = $(".steps__cap b");
    const paths = l => l.querySelectorAll(".ink,.pen");
    if (!G) { /* final state already in the markup */ }
    else {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 861px)", () => {
        steps.classList.add("js-pin");
        layers.forEach(l => gsap.set(paths(l), { strokeDashoffset: 1 }));
        gsap.set(".seal__txt", { opacity: 0 });
        const tl = gsap.timeline({ scrollTrigger: { trigger: steps, pin: ".steps__pin", start: "top top", end: "+=" + innerHeight * 2.4, scrub: .6,
          onUpdate: st => {
            const k = Math.min(4, Math.floor(st.progress * 5 * .999));
            items.forEach((it, i) => it.classList.toggle("is-on", i === k));
            if (cap) cap.textContent = "0" + (k + 1);
          } } });
        layers.forEach((l, i) => {
          tl.to(paths(l), { strokeDashoffset: 0, duration: 1, stagger: .15, ease: "none" }, i * 1.2);
          if (i === 4) tl.to(".seal__txt", { opacity: 1, duration: .3 }, ">-.3");
        });
        return () => { steps.classList.remove("js-pin"); };
      });
      mm.add("(max-width: 860px)", () => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: ".steps__draw", start: "top 75%", once: true } });
        layers.forEach(l => tl.fromTo(paths(l), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: .5, stagger: .06, ease: "power2.inOut" }));
        tl.from(".seal__txt", { opacity: 0, duration: .3 });
      });
    }
  }

  /* 07 · routes: each route is walked stop by stop */
  if (G) $$(".route").forEach((r, i) => gsap.from(r.querySelectorAll("li"), { x: 14, opacity: 0, duration: .45, stagger: .22, delay: i * .5, ease: "power3.out", scrollTrigger: { trigger: ".routes", start: "top 75%", once: true } }));

  /* 08 · the key is drawn */
  if (G) draw(".draw--key .ink, .draw--key .pen", { duration: 1, stagger: .12, scrollTrigger: { trigger: ".final__key", start: "top 85%", once: true } });

  /* calculator (Spitzer) — the number rolls to the new value */
  const amount = $("#c-amount"), years = $("#c-years"), rate = $("#c-rate"), out = $("#o-pay");
  if (amount) {
    const nf = new Intl.NumberFormat("he-IL"), st = { v: 0 };
    const fill = r => r.style.setProperty("--p", ((r.value - r.min) / (r.max - r.min) * 100) + "%");
    const labels = () => {
      $("#o-amount").textContent = "₪" + nf.format(+amount.value);
      $("#o-years").textContent = years.value + " שנים";
      $("#o-rate").textContent = (+rate.value).toFixed(1) + "%";
      [amount, years, rate].forEach(fill);
    };
    const pay = () => { const P = +amount.value, n = +years.value * 12, r = +rate.value / 1200; return Math.round(r ? P * r / (1 - Math.pow(1 + r, -n)) : P / n); };
    const show = () => { const to = pay(); if (!G) { out.textContent = nf.format(to); return; } gsap.to(st, { v: to, duration: .6, ease: "power3.out", overwrite: true, onUpdate: () => (out.textContent = nf.format(Math.round(st.v))) }); };
    const calc = () => { labels(); show(); };
    labels();
    [amount, years, rate].forEach(r => r.addEventListener("input", calc));
    $$(".pm").forEach(b => b.addEventListener("click", () => { const r = $("#" + b.dataset.for), s = +b.dataset.step, v = Math.min(+r.max, Math.max(+r.min, +r.value + s)); r.value = Math.abs(s) < 1 ? v.toFixed(1) : v; calc(); }));
    if (G) ScrollTrigger.create({ trigger: out, start: "top 85%", once: true, onEnter: show }); else show();
  }

  /* mobile call bar: after the hero, hidden while a form is on screen */
  const bar = $(".ctabar");
  if (bar) {
    let past = false, forms = 0;
    const sync = () => { const on = past && !forms; bar.classList.toggle("is-on", on); bar.setAttribute("aria-hidden", on ? "false" : "true"); bar.querySelectorAll("a").forEach(a => (a.tabIndex = on ? 0 : -1)); };
    new IntersectionObserver(([e]) => { past = !e.isIntersecting; sync(); }).observe($(".hero"));
    const fo = new IntersectionObserver(es => { es.forEach(e => (forms += e.isIntersecting ? 1 : -1)); forms = Math.max(0, forms); sync(); });
    $$("form.lead").forEach(f => fo.observe(f));
  }

  /* thank-you page: report the lead to the pixel / GTM */
  if (/thanks\.html/.test(location.pathname)) {
    const p = new URLSearchParams(location.search), data = { variant: p.get("v") || "", income: p.get("income") || "" };
    (window.dataLayer = window.dataLayer || []).push({ event: "lead_thankyou", ...data });
    if (typeof fbq === "function") fbq("track", "Lead", data);
  }

  /* where the visitor came from (UTM / fbclid), for the A/B report */
  const KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "fbclid"];
  try { const p = new URLSearchParams(location.search); if (KEYS.some(k => p.get(k))) sessionStorage.setItem("lead_src", JSON.stringify(Object.fromEntries(KEYS.map(k => [k, p.get(k) || ""])))); } catch (e) {}
  const source = () => { try { return JSON.parse(sessionStorage.getItem("lead_src") || "{}"); } catch (e) { return {}; } };
  const ENDPOINT = ($('meta[name="lead-endpoint"]') || {}).content || "";
  const send = lead => {
    if (!ENDPOINT) return Promise.resolve();
    const body = new URLSearchParams({ ...lead, ...source(), page: location.pathname, ts: new Date().toISOString() });
    return Promise.race([fetch(ENDPOINT, { method: "POST", mode: "no-cors", body, keepalive: true }).catch(() => {}), new Promise(r => setTimeout(r, 2500))]);
  };

  /* lead forms (same logic as v14/v15) */
  $$("form.lead").forEach(f => {
    const err = f.querySelector(".lead__err"), btn = f.querySelector('button[type="submit"]');
    f.addEventListener("submit", async ev => {
      ev.preventDefault();
      const name = f.elements.name.value.trim(), phone = f.elements.phone.value.replace(/[^\d+]/g, "");
      const income = (f.querySelector("input[name=income]:checked") || {}).value;
      f.querySelectorAll(".field").forEach(x => x.classList.remove("is-bad"));
      const bad = [];
      if (!income) bad.push("האם יש הכנסה קבועה");
      if (name.length < 2) { bad.push("שם"); f.elements.name.closest(".field").classList.add("is-bad"); }
      if (!/^(\+?972|0)5\d{8}$/.test(phone) && !/^0\d{8,9}$/.test(phone)) { bad.push("טלפון תקין"); f.elements.phone.closest(".field").classList.add("is-bad"); }
      if (bad.length) { err.textContent = "חסר: " + bad.join(", "); err.hidden = false; return; }
      err.hidden = true;
      if (btn.disabled) return;
      btn.disabled = true; btn.querySelector("span").textContent = "שולח...";
      const lead = { variant: f.dataset.variant, form: f.id, name, phone, income: income === "yes" ? "כן" : "לא" };
      (window.dataLayer = window.dataLayer || []).push({ event: "lead", variant: lead.variant, form: lead.form, income });
      await send(lead);
      location.href = "thanks.html?v=" + lead.variant + "&income=" + income;
    });
  });
});
