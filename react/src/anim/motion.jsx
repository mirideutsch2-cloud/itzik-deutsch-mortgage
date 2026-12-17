/* Animation layer — replaces gsap-boot.js + GSAP/Lenis with motion/react (the engine ReactBits is built on).
   Same moves, same timings as the HTML version. Every component renders the final state when the
   visitor asks for reduced motion. */
import { Children, cloneElement, isValidElement, useLayoutEffect, useRef, useState } from "react";
import { motion, useInView, useMotionValue, useReducedMotion, useSpring } from "motion/react";

export const EXPO = [0.16, 1, 0.3, 1];        // expo.out
export const POWER3 = [0.215, 0.61, 0.355, 1]; // power3.out
export const BACK = [0.34, 1.7, 0.64, 1];      // back.out(1.7)
const VIEW = { once: true, margin: "0px 0px -10% 0px" };

/* data-reveal: blur-to-sharp + rise (gsap-boot batch: y36, blur 10px, 1s power3.out) */
export function Reveal({ as = "div", children, delay = 0, ...rest }) {
  const reduce = useReducedMotion();
  const M = motion[as];
  if (reduce) return <M {...rest}>{children}</M>;
  return (
    <M {...rest}
      initial={{ opacity: 0, y: 36, filter: "blur(10px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={VIEW}
      transition={{ duration: 1, ease: POWER3, delay }}>
      {children}
    </M>
  );
}

/* data-split: headline rises line by line from a mask (yPercent 110 → 0, 1.1s expo.out, stagger .09).
   Hebrew-safe: split by words only, then words that share a line rise together. */
function words(node, out) {
  if (typeof node === "string") { node.split(/(\s+)/).forEach(t => t && out.push(t)); return; }
  if (Array.isArray(node)) { node.forEach(n => words(n, out)); return; }
  if (isValidElement(node)) out.push(node); /* <br> stays a break; <em> stays whole (one highlight box) */
}

export function SplitLines({ as = "h2", className, children }) {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });
  const [lines, setLines] = useState(null);
  const tokens = [];
  words(children, tokens);

  useLayoutEffect(() => {
    if (reduce || !ref.current) return;
    const measure = () => {
      const spans = ref.current.querySelectorAll("[data-w]");
      const tops = [...new Set([...spans].map(s => Math.round(s.offsetTop)))].sort((a, b) => a - b);
      setLines([...spans].map(s => tops.indexOf(Math.round(s.offsetTop))));
    };
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(measure);
    addEventListener("resize", measure);
    return () => removeEventListener("resize", measure);
  }, [reduce]);

  const Tag = as;
  if (reduce) return <Tag className={className}>{children}</Tag>;
  let w = -1;
  return (
    <Tag ref={ref} className={className}>
      {tokens.map((t, i) => {
        if (isValidElement(t) && t.type === "br") return <br key={i} />;
        if (typeof t === "string" && /^\s+$/.test(t)) return t;
        w++;
        const line = lines ? lines[w] : 0;
        return (
          <span key={i} data-w style={{ display: "inline-block", overflow: "hidden", verticalAlign: "top", paddingBottom: ".06em", marginBottom: "-.06em" }}>
            <motion.span style={{ display: "inline-block" }}
              initial={{ y: "110%" }}
              animate={inView && lines ? { y: "0%" } : { y: "110%" }}
              transition={{ duration: 1.1, ease: EXPO, delay: line * 0.09 }}>
              {t}
            </motion.span>
          </span>
        );
      })}
    </Tag>
  );
}

/* data-magnet: the element follows the pointer a little (desktop pointer only) */
export function Magnet({ as = "a", children, ...rest }) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0), y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 20 }), sy = useSpring(y, { stiffness: 220, damping: 20 });
  const fine = typeof window !== "undefined" && matchMedia("(hover:hover) and (pointer:fine)").matches;
  const M = motion[as];
  if (reduce || !fine) return <M {...rest}>{children}</M>;
  return (
    <M {...rest} style={{ x: sx, y: sy }}
      onPointerMove={e => { const r = e.currentTarget.getBoundingClientRect(); x.set((e.clientX - r.left - r.width / 2) * 0.3); y.set((e.clientY - r.top - r.height / 2) * 0.3); }}
      onPointerLeave={() => { x.set(0); y.set(0); }}>
      {children}
    </M>
  );
}

/* cards lift 6px under the pointer (desktop) */
export const lift = { whileHover: { y: -6, transition: { duration: 0.35, ease: POWER3 } } };

/* stagger children in when the parent arrives */
export function Stagger({ as = "div", children, stagger = 0.12, delay = 0, from = { y: 30, opacity: 0 }, ease = POWER3, duration = 0.8, itemProps = {}, ...rest }) {
  const reduce = useReducedMotion();
  const M = motion[as];
  if (reduce) return <M {...rest}>{children}</M>;
  return (
    <M {...rest} initial="hide" whileInView="show" viewport={VIEW}
      variants={{ show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}>
      {Children.map(children, c => isValidElement(c)
        ? cloneElement(c, { variants: { hide: from, show: { y: 0, x: 0, scale: 1, opacity: 1, transition: { duration, ease } } }, ...itemProps })
        : c)}
    </M>
  );
}
