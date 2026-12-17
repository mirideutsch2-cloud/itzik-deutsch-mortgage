"use client";
// שכבות עומק לכל הסצנות בדף, בלי לגעת במבנה שלהן.
// - [data-scene]: הסצנה נפתחת מחלון קטן לרוחב מלא כשהיא נכנסת למסך.
// - [data-plate]: צילום הרקע זז לאט יותר מהגלילה (הכי רחוק מהעין).
// - [data-depth="n"]: כל שכבה קדמית זזה לפי העומק שלה, בגלילה ובתזוזת העכבר. n גדול = קרוב יותר.
// - ההירו: כניסה מדורגת של הכותרת, הצילום, הדמויות והטופס, והמספרים סופרים עד הערך שלהם.
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { DESKTOP, MOTION_OK } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function DepthFX() {
  const ref = useRef<HTMLSpanElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const q = <T extends Element>(s: string, r: ParentNode = document) => Array.from(r.querySelectorAll<T>(s));

      // 1. ההירו: כניסה
      const hero = document.querySelector(".hero");
      if (hero) {
        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
        tl.from(q(".hero h1 > span, .hero [data-sub]", hero), { yPercent: 60, opacity: 0, clipPath: "inset(0 0 100% 0)", duration: 1.1, stagger: 0.12 })
          .from(q("[data-band]", hero), { clipPath: "inset(18% 10% 0% 10% round 28px)", duration: 1.4, ease: "power4.out" }, 0.15)
          .from(q("[data-band] [data-plate]", hero), { scale: 1.25, duration: 1.8, ease: "power3.out" }, 0.15)
          .from(q("[data-pop]", hero), { y: 120, scale: 0.7, opacity: 0, duration: 1, stagger: 0.12, ease: "back.out(1.6)" }, 0.55)
          .from(q("[data-card]", hero), { x: -60, opacity: 0, duration: 1 }, 0.7)
          .from(q("[data-count]", hero), { textContent: 0, duration: 1.6, ease: "power2.out", snap: { textContent: 1 }, stagger: 0.15 }, 0.5);

        // יציאה בגלילה: הרקע נשאר מאחור, הדמויות עוזבות מהר יותר
        const plate = hero.querySelector("[data-band] [data-plate]");
        if (plate) gsap.to(plate, { yPercent: 12, scale: 1.08, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true } });
        q<HTMLElement>("[data-depth]", hero).forEach((el) => {
          const d = Number(el.dataset.depth) || 1;
          gsap.to(el, { y: -90 * d, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true } });
        });
      }

      // 2. כל שאר הסצנות
      q<HTMLElement>("[data-scene]").forEach((scene) => {
        gsap.fromTo(
          scene,
          { clipPath: "inset(8% 6% 8% 6% round 40px)" },
          { clipPath: "inset(0% 0% 0% 0% round 28px)", ease: "none", scrollTrigger: { trigger: scene, start: "top 95%", end: "top 35%", scrub: true } }
        );
        const plate = scene.querySelector("[data-plate]");
        if (plate) gsap.fromTo(plate, { yPercent: -7, scale: 1.16 }, { yPercent: 7, scale: 1.06, ease: "none", scrollTrigger: { trigger: scene, start: "top bottom", end: "bottom top", scrub: true } });
        q<HTMLElement>("[data-depth]", scene).forEach((el) => {
          const d = Number(el.dataset.depth) || 1;
          gsap.fromTo(el, { y: 70 * d }, { y: -50 * d, ease: "none", scrollTrigger: { trigger: scene, start: "top bottom", end: "bottom top", scrub: true } });
        });
      });

      // 3. שורות הצהרה: כל שורה נכנסת מהצד שלה ומתבהרת עם הגלילה.
      //    מסתיימת כשהשורה ברבע התחתון של המסך (78%), כדי שלא קוראים טקסט מטושטש (כלל הסקיל)
      q<HTMLElement>("[data-line]").forEach((el, i) => {
        gsap.fromTo(
          el,
          { xPercent: i % 2 ? -10 : 10, opacity: 0.08, filter: "blur(6px)" },
          { xPercent: 0, opacity: 1, filter: "blur(0px)", ease: "none", scrollTrigger: { trigger: el, start: "top 98%", end: "top 78%", scrub: true } }
        );
      });
    });

    // 5. כל שאר הדף: כותרות עולות מתוך מסכה, תוויות נכנסות מהצד, בלוקים מסומנים עולים מדורגים,
    //    ו-[data-para] זז בגלילה לפי העומק שלו
    mm.add(MOTION_OK, () => {
      const q = <T extends Element>(s: string) => Array.from(document.querySelectorAll<T>(s));
      q<HTMLElement>("main section:not(.hero) h2:not([data-lines])").forEach((h) =>
        gsap.from(h, { yPercent: 35, opacity: 0, clipPath: "inset(0 0 100% 0)", duration: 1.1, ease: "expo.out", clearProps: "clipPath", scrollTrigger: { trigger: h, start: "top 88%" } })
      );
      q<HTMLElement>("main section:not(.hero) .kick").forEach((k) =>
        gsap.from(k, { x: 40, opacity: 0, duration: 0.8, ease: "expo.out", scrollTrigger: { trigger: k, start: "top 92%" } })
      );
      gsap.set("[data-rise]", { y: 50, opacity: 0 });
      ScrollTrigger.batch("[data-rise]", { start: "top 90%", once: true, onEnter: (b) => gsap.to(b, { y: 0, opacity: 1, stagger: 0.12, duration: 0.9, ease: "expo.out" }) });
      q<HTMLElement>("[data-para]").forEach((el) => {
        const d = Number(el.dataset.para) || 1;
        gsap.fromTo(el, { y: 60 * d }, { y: -60 * d, ease: "none", scrollTrigger: { trigger: el.closest("section") ?? el, start: "top bottom", end: "bottom top", scrub: true } });
      });
    });

    // 4. העכבר: כל שכבה זזה לפי העומק שלה, כמו מבט דרך חלון
    mm.add(`${MOTION_OK} and ${DESKTOP} and (pointer: fine)`, () => {
      const scenes = Array.from(document.querySelectorAll<HTMLElement>(".hero [data-band-wrap], [data-scene]"));
      const off = scenes.map((scene) => {
        const layers = Array.from(scene.querySelectorAll<HTMLElement>("[data-depth], [data-plate]")).map((el) => ({
          d: el.hasAttribute("data-plate") ? -0.35 : Number(el.dataset.depth) || 1,
          x: gsap.quickTo(el, "x", { duration: 0.9, ease: "power3.out" }),
          r: gsap.quickTo(el, "rotationY", { duration: 0.9, ease: "power3.out" }),
        }));
        const move = (e: PointerEvent) => {
          const b = scene.getBoundingClientRect();
          const nx = (e.clientX - b.left) / b.width - 0.5;
          layers.forEach((l) => {
            l.x(nx * 26 * l.d);
            l.r(nx * 4 * Math.sign(l.d));
          });
        };
        const leave = () => layers.forEach((l) => (l.x(0), l.r(0)));
        scene.addEventListener("pointermove", move);
        scene.addEventListener("pointerleave", leave);
        return () => {
          scene.removeEventListener("pointermove", move);
          scene.removeEventListener("pointerleave", leave);
        };
      });
      return () => off.forEach((f) => f());
    });
  });
  return <span ref={ref} hidden />;
}
