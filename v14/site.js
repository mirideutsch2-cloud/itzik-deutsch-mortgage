/* Itzik v14 — page script. Runs after gsap-boot.js (skill kit); reads window.__lenis. */
document.addEventListener("DOMContentLoaded", () => {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasGsap = typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined";

  /* header: hides on scroll down, returns on scroll up */
  const hd = document.querySelector(".hd");
  let lastY = scrollY;
  addEventListener("scroll", () => {
    const y = scrollY;
    if (y > 300 && y > lastY + 2) hd.classList.add("is-hidden");
    else if (y < lastY - 2 || y < 300) hd.classList.remove("is-hidden");
    lastY = y;
  }, { passive: true });

  /* in-page links go through Lenis */
  document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener("click", e => {
    const t = document.querySelector(a.getAttribute("href"));
    if (t && window.__lenis) { e.preventDefault(); window.__lenis.scrollTo(t, { offset: -80 }); }
  }));

  if (hasGsap && !reduced) {
    /* hero: slow camera drift on the scene */
    gsap.to(".hero__bg img", { yPercent: -10, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
    /* the bank's blind spots get struck through */
    document.querySelectorAll(".ledger s").forEach(s => gsap.fromTo(s, { "--strike": "0%" }, { "--strike": "100%", duration: .9, ease: "power3.out", delay: .4, scrollTrigger: { trigger: s, start: "top 85%", once: true } }));
    /* logo diamonds turn into place */
    gsap.utils.toArray(".big-dia__shape, .guide__dia").forEach(d => gsap.from(d, { rotate: 0, scale: .6, opacity: 0, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: d, start: "top 85%", once: true } }));
    /* steps: one after the other */
    gsap.from(".road__step", { y: 30, opacity: 0, duration: .8, ease: "power3.out", stagger: .12, scrollTrigger: { trigger: ".road", start: "top 82%", once: true } });
    /* two paths: each animates when it arrives — the bad one lands with a shake, the good one draws its check */
    document.querySelectorAll(".path").forEach((path, i) => {
      const items = path.querySelectorAll("li"), mark = path.querySelector(".mark path");
      const len = mark.getTotalLength();
      gsap.set(mark, { strokeDasharray: len, strokeDashoffset: len });
      const tl = gsap.timeline({ scrollTrigger: { trigger: path, start: "top 80%", once: true }, delay: i && innerWidth > 860 ? .9 : 0 });
      tl.from(items, { y: 14, opacity: 0, duration: .45, stagger: .28, ease: "power3.out" })
        .to(mark, { strokeDashoffset: 0, duration: .5, ease: "power2.out" }, ">-.1");
      if (path.classList.contains("path--bad")) tl.to(path.querySelector(".path__end"), { x: 6, duration: .07, repeat: 5, yoyo: true, ease: "none" }, ">-.1");
    });
    /* the key settles */
    gsap.from(".final__key img", { y: 40, rotate: -6, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: ".final__key", start: "top 85%", once: true } });
  }

  /* calculator (Spitzer) */
  const $ = id => document.getElementById(id);
  const amount = $("c-amount"), years = $("c-years"), rate = $("c-rate");
  if (amount) {
    const nf = new Intl.NumberFormat("he-IL");
    const out = $("o-pay");
    const state = { v: 0 };
    const fill = r => {
      const p = (r.value - r.min) / (r.max - r.min) * 100;
      r.style.setProperty("--p", p + "%");
      r.parentElement.style.setProperty("--p", `calc(${p}% + ${(.5 - p / 100) * 24}px)`);
    };
    const labels = () => {
      $("o-amount").textContent = "₪" + nf.format(+amount.value);
      $("o-years").textContent = years.value + " שנים";
      $("o-rate").textContent = (+rate.value).toFixed(1) + "%";
      [amount, years, rate].forEach(fill);
    };
    const pay = () => {
      const P = +amount.value, n = +years.value * 12, r = +rate.value / 100 / 12;
      return Math.round(r ? P * r / (1 - Math.pow(1 + r, -n)) : P / n);
    };
    const show = () => {
      const to = pay();
      if (!hasGsap || reduced) { out.textContent = nf.format(to); return; }
      gsap.to(state, { v: to, duration: .7, ease: "power3.out", overwrite: true, onUpdate: () => (out.textContent = nf.format(Math.round(state.v))) });
    };
    const calc = () => { labels(); show(); };
    labels();
    [amount, years, rate].forEach(r => r.addEventListener("input", calc));
    document.querySelectorAll(".pm").forEach(b => b.addEventListener("click", () => {
      const r = $(b.dataset.for), step = +b.dataset.step;
      const v = Math.min(+r.max, Math.max(+r.min, +r.value + step));
      r.value = Math.abs(step) < 1 ? v.toFixed(1) : v;
      calc();
    }));
    if (hasGsap) ScrollTrigger.create({ trigger: out, start: "top 85%", once: true, onEnter: show });
    else show();
  }

  /* thank-you page: report the lead (variant + steady income) to the pixel / GTM */
  if (/thanks\.html/.test(location.pathname)) {
    const q = new URLSearchParams(location.search), data = { variant: q.get("v") || "", income: q.get("income") || "" };
    (window.dataLayer = window.dataLayer || []).push({ event: "lead_thankyou", ...data });
    if (typeof fbq === "function") fbq("track", "Lead", data);
  }

  /* lead forms */
  document.querySelectorAll("form.lead").forEach(f => {
    const err = f.querySelector(".lead__err");
    f.addEventListener("submit", ev => {
      ev.preventDefault();
      const name = f.elements.name.value.trim();
      const phone = f.elements.phone.value.replace(/[^\d+]/g, "");
      const income = (f.querySelector("input[name=income]:checked") || {}).value;
      f.querySelectorAll(".field").forEach(x => x.classList.remove("is-bad"));
      const bad = [];
      if (!income) bad.push("האם יש הכנסה קבועה");
      if (name.length < 2) { bad.push("שם"); f.elements.name.closest(".field").classList.add("is-bad"); }
      if (!/^(\+?972|0)5\d{8}$/.test(phone) && !/^0\d{8,9}$/.test(phone)) { bad.push("טלפון תקין"); f.elements.phone.closest(".field").classList.add("is-bad"); }
      if (bad.length) { err.textContent = "חסר: " + bad.join(", "); err.hidden = false; return; }
      err.hidden = true;
      const lead = { variant: f.dataset.variant, form: f.id, name, phone, income };
      (window.dataLayer = window.dataLayer || []).push({ event: "lead", ...lead });
      /* TODO: send `lead` to the CRM / Make / Sheets webhook here before redirecting */
      location.href = "thanks.html?v=" + lead.variant + "&income=" + income;
    });
  });
});
