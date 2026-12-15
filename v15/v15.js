/* v15 · level 2 "alive": the moments that are new to this version. Runs after gsap-boot.js and site.js.
   Every moment has a static final state for prefers-reduced-motion and for when GSAP cannot load. */
document.addEventListener("DOMContentLoaded", () => {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasGsap = typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined";
  const fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
  const desk = () => innerWidth > 860;
  const $$ = s => [...document.querySelectorAll(s)];

  /* buttons: the fill grows from where the pointer entered */
  if (fine) $$(".btn.fill").forEach(b => b.addEventListener("pointerenter", e => {
    const r = b.getBoundingClientRect();
    b.style.setProperty("--fx", e.clientX - r.left + "px");
    b.style.setProperty("--fy", e.clientY - r.top + "px");
    b.style.setProperty("--fs", Math.hypot(r.width, r.height) * 2.2 + "px");
  }));

  /* the quiet line after the peak: split into words (Hebrew-safe), they light up with the scroll */
  const pull = document.querySelector(".pull--scrub");
  if (pull) {
    const wrapWords = node => [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const f = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(t => { if (!t) return; if (/^\s+$/.test(t)) f.append(t); else { const s = document.createElement("span"); s.className = "w"; s.textContent = t; f.append(s); } });
        n.replaceWith(f);
      } else wrapWords(n);
    });
    wrapWords(pull);
    const words = pull.querySelectorAll(".w");
    if (reduced || !hasGsap) words.forEach(w => w.classList.add("on"));
    else ScrollTrigger.create({ trigger: pull, start: "top 85%", end: "bottom 45%", scrub: true,
      onUpdate: st => { const k = Math.round(st.progress * words.length); words.forEach((w, i) => w.classList.toggle("on", i < k)); } });
  }

  /* mobile call bar: shows after the hero, hides while a form is on screen */
  const bar = document.querySelector(".ctabar");
  if (bar) {
    let pastHero = false, formOn = 0;
    const sync = () => { const on = pastHero && !formOn; bar.classList.toggle("is-on", on); bar.setAttribute("aria-hidden", on ? "false" : "true"); bar.querySelectorAll("a").forEach(a => (a.tabIndex = on ? 0 : -1)); };
    new IntersectionObserver(([e]) => { pastHero = !e.isIntersecting; sync(); }).observe(document.querySelector(".hero"));
    const fo = new IntersectionObserver(es => { es.forEach(e => (formOn += e.isIntersecting ? 1 : -1)); formOn = Math.max(0, formOn); sync(); });
    $$("form.lead").forEach(f => fo.observe(f));
  }

  /* calculator: the payment rolls like an odometer (reads the number site.js writes into #o-pay) */
  const src = document.getElementById("o-pay"), odo = document.querySelector(".odo");
  if (src && odo) {
    const render = text => {
      const chars = [...text];
      if (odo.children.length !== chars.length) {
        odo.innerHTML = chars.map(c => /\d/.test(c)
          ? `<span class="odo__d"><span class="odo__col">${[...Array(10)].map((_, i) => `<span>${i}</span>`).join("")}</span></span>`
          : `<span class="odo__sep">${c}</span>`).join("");
      }
      [...odo.children].forEach((el, i) => {
        const col = el.querySelector(".odo__col");
        if (!col) { el.textContent = chars[i]; return; }
        const y = -(+chars[i]) + "em";
        if (reduced || !hasGsap) col.style.transform = `translateY(${y})`;
        else gsap.to(col, { y, duration: .6, ease: "power3.out", overwrite: true });
      });
    };
    render(src.textContent);
    new MutationObserver(() => render(src.textContent)).observe(src, { childList: true, characterData: true, subtree: true });
  }

  if (!hasGsap || reduced) return;

  /* hero: as you leave it, the scene darkens and the copy rises a little (no pin before the first information) */
  gsap.to(".hero__shade", { opacity: .55, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
  gsap.to(".hero__copy", { yPercent: -8, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });

  /* problem: the red pen strikes what the bank does not check, then the "not checked" stamp lands */
  const doc = document.querySelector(".pdoc");
  if (doc) {
    const tl = gsap.timeline({ scrollTrigger: { trigger: doc, start: "top 72%", once: true } });
    tl.from(doc, { y: 40, rotate: 2, opacity: 0, duration: .9, ease: "power3.out" })
      .fromTo(".pdoc__pen path", { strokeDashoffset: 320 }, { strokeDashoffset: 0, duration: .55, ease: "power2.inOut", stagger: .35 }, "+=.1")
      .from(".pdoc__stamp", { scale: 2.4, opacity: 0, duration: .35, ease: "power4.in" }, "+=.1")
      .to(doc, { x: 4, duration: .05, yoyo: true, repeat: 3, ease: "none" });
  }

  /* guide: the outline "עוד לא" drifts slower than the page (depth) */
  gsap.fromTo(".guide__ghost", { yPercent: -35 }, { yPercent: -65, ease: "none", scrollTrigger: { trigger: ".guide", start: "top bottom", end: "bottom top", scrub: true } });
  /* folders: the papers rise out of the folders as they arrive */
  gsap.from(".folder__paper", { y: 40, duration: 1, ease: "expo.out", stagger: .15, scrollTrigger: { trigger: ".cases", start: "top 85%", once: true } });

  /* trust: the bank band runs on its own and bends with scroll speed */
  const track = document.querySelector(".banks__track");
  if (track) {
    const third = () => track.scrollWidth / 3;
    let x = 0, skew = 0, vel = 0;
    ScrollTrigger.create({ trigger: ".banks", start: "top bottom", end: "bottom top", onUpdate: st => (vel = st.getVelocity()) });
    gsap.ticker.add((t, dt) => {
      x -= (0.04 + Math.min(Math.abs(vel) / 4000, 0.4)) * dt;
      if (-x >= third()) x += third();
      skew += ((gsap.utils.clamp(-12, 12, vel / 220)) - skew) * 0.12;
      vel *= 0.9;
      track.style.transform = `translate3d(${x}px,0,0) skewX(${skew}deg)`;
    });
  }

  /* how it works: THE big moment — pinned on desktop, the road travels sideways, the house drives along */
  const hs = document.querySelector(".hsteps");
  if (hs) {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 861px)", () => {
      const trackEl = hs.querySelector(".hsteps__track"), view = hs.querySelector(".hsteps__view"), count = hs.querySelector(".hsteps__count b");
      const dist = () => Math.max(0, trackEl.scrollWidth - view.clientWidth);
      const tw = gsap.to(trackEl, { x: () => dist(), ease: "none",   /* RTL: the row runs to the left, so it moves right */
        scrollTrigger: { trigger: hs, pin: hs.querySelector(".hsteps__pin"), start: "top top", end: () => "+=" + dist() * 1.1, scrub: .6, invalidateOnRefresh: true,
          onUpdate: st => { hs.style.setProperty("--prog", st.progress.toFixed(3)); if (count) count.textContent = "0" + Math.min(5, 1 + Math.floor(st.progress * 5 * .999)); } } });
      return () => tw.scrollTrigger && tw.scrollTrigger.kill();
    });
    mm.add("(max-width: 860px)", () => {
      gsap.from(".hstep", { y: 30, opacity: 0, duration: .8, ease: "power3.out", stagger: .12, scrollTrigger: { trigger: ".hsteps__track", start: "top 82%", once: true } });
    });
  }

  /* final: the stamp lands once */
  gsap.from(".final__stamp", { scale: 1.8, opacity: 0, rotate: -20, duration: .5, ease: "power4.in", scrollTrigger: { trigger: ".final", start: "top 60%", once: true } });
});
