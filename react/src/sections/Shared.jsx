import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion, animate } from "motion/react";
import { Reveal, SplitLines, Stagger, lift, Magnet, EXPO, BACK, POWER3 } from "../anim/motion.jsx";
import { validate, submitLead } from "../lib/lead.js";

export const WA_URL = "https://wa.me/972536380004?text=" + encodeURIComponent("היי איציק, אשמח לבדוק איתך את נושא המשכנתא");

/* in-page links: smooth scroll with the header offset (Lenis did this before) */
export function goTo(e, hash) {
  const t = document.querySelector(hash);
  if (!t) return;
  e.preventDefault();
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  scrollTo({ top: t.getBoundingClientRect().top + scrollY - 80, behavior: reduce ? "auto" : "smooth" });
}

/* section label: the small logo diamond turns in */
export function Ch({ children }) {
  const reduce = useReducedMotion();
  return (
    <Reveal as="p" className="ch">
      {reduce ? <i className="dia" /> : (
        <motion.i className="dia" initial={{ rotate: -135, scale: 0 }} whileInView={{ rotate: 45, scale: 1 }}
          viewport={{ once: true, margin: "0px 0px -10% 0px" }} transition={{ duration: 0.9, ease: BACK }} />
      )}
      {children}
    </Reveal>
  );
}

export function Header({ cta = true }) {
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    let last = scrollY;
    const on = () => {
      const y = scrollY;
      if (y > 300 && y > last + 2) setHidden(true);
      else if (y < last - 2 || y < 300) setHidden(false);
      last = y;
    };
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  return (
    <header className={"hd" + (hidden ? " is-hidden" : "")}><div className="hd__bar">
      <a className="hd__brand" href="#top" aria-label="איציק דייטש, לראש הדף" onClick={e => { e.preventDefault(); scrollTo({ top: 0, behavior: "smooth" }); }}>
        <img src="img/logo-dark.svg" alt="" width="50" height="30" /><span>איציק דייטש<small>יועץ משכנתאות</small></span>
      </a>
      {cta && <Magnet className="btn btn--sm" href="#final" onClick={e => goTo(e, "#final")}>בדיקת החזר</Magnet>}
    </div></header>
  );
}

export function Cta({ children = "איציק, אשמח שתחזור אליי", className = "btn sec__cta" }) {
  return <Magnet className={className} href="#final" onClick={e => goTo(e, "#final")}>{children}</Magnet>;
}

export function LeadForm({ id, variant, title = "בדיקת החזר לפני החתימה" }) {
  const [income, setIncome] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [err, setErr] = useState("");
  const [badFields, setBadFields] = useState([]);
  const [sending, setSending] = useState(false);
  const onSubmit = async e => {
    e.preventDefault();
    const v = validate({ name, phone, income });
    setBadFields(v.badFields);
    if (v.bad.length) { setErr("חסר: " + v.bad.join(", ")); return; }
    setErr("");
    if (sending) return;
    setSending(true);
    await submitLead({ variant, form: id, name, phone: v.phone, income });
  };
  return (
    <Reveal as="form" className="card lead" id={id} noValidate data-variant={variant} onSubmit={onSubmit}>
      <p className="card__title">{title}</p>
      <fieldset className="card__step yn">
        <legend><b>1.</b> יש לכם הכנסה קבועה?</legend>
        <div className="chips">
          <label><input type="radio" name="income" value="yes" required checked={income === "yes"} onChange={() => setIncome("yes")} /><span>כן</span></label>
          <label><input type="radio" name="income" value="no" checked={income === "no"} onChange={() => setIncome("no")} /><span>לא</span></label>
        </div>
      </fieldset>
      <div className="card__step">
        <p className="card__label"><b>2.</b> איך חוזרים אליכם?</p>
        <div className="card__fields">
          <label className={"field" + (badFields.includes("name") ? " is-bad" : "")}><span className="sr">שם</span><input name="name" autoComplete="name" required placeholder="שם" value={name} onChange={e => setName(e.target.value)} /></label>
          <label className={"field" + (badFields.includes("phone") ? " is-bad" : "")}><span className="sr">טלפון</span><input name="phone" type="tel" inputMode="tel" autoComplete="tel" required dir="ltr" placeholder="טלפון" value={phone} onChange={e => setPhone(e.target.value)} /></label>
        </div>
      </div>
      <button className="btn btn--block" type="submit" disabled={sending}>{sending ? "שולח..." : "איציק, אשמח שתחזור אליי"}</button>
      <p className="lead__note">אחזור אליכם תוך 24 שעות (לא כולל שבתות וחגים). השיחה הראשונה עליי.</p>
      <p className="lead__err" role="alert" hidden={!err}>{err}</p>
    </Reveal>
  );
}

/* hero background: zooms in gently on load, drifts with the scroll */
export function HeroBg({ scrollY: y }) {
  const reduce = useReducedMotion();
  if (reduce) return <div className="hero__bg" aria-hidden="true"><img src="img/hero-scene.webp" alt="" width="1920" height="1074" fetchPriority="high" /></div>;
  return (
    <motion.div className="hero__bg" aria-hidden="true" initial={{ scale: 1.12, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 2.2, ease: EXPO }}>
      <motion.img src="img/hero-scene.webp" alt="" width="1920" height="1074" fetchPriority="high" style={{ y }} />
    </motion.div>
  );
}

export function Trust() {
  const reduce = useReducedMotion();
  const numRef = useRef(null);
  const inView = useInView(numRef, { once: true, margin: "0px 0px -15% 0px" });
  const [n, setN] = useState(reduce ? 25 : 0);
  useEffect(() => {
    if (reduce || !inView) return;
    const c = animate(0, 25, { duration: 1.6, ease: [0.25, 0.46, 0.45, 0.94], onUpdate: v => setN(Math.round(v)) });
    return () => c.stop();
  }, [inView, reduce]);
  return (
    <section className="sec sec--pearl trust" id="trust">
      <div className="wrap trust__grid">
        <Reveal className="big-dia" aria-hidden="true">
          {reduce ? <div className="big-dia__shape" /> : (
            <motion.div className="big-dia__shape" initial={{ rotate: 0, scale: 0.6, opacity: 0 }} whileInView={{ rotate: 45, scale: 1, opacity: 1 }}
              viewport={{ once: true, margin: "0px 0px -15% 0px" }} transition={{ duration: 1.4, ease: EXPO }} />
          )}
          <span className="big-dia__num" ref={numRef}>{n}</span><span className="big-dia__cap">שנות ניסיון</span>
        </Reveal>
        <div className="trust__copy">
          <Ch>הגב שמאחוריי</Ch>
          <SplitLines className="h2">ליווי אישי, ומאחוריו <em>25 שנות ניסיון</em></SplitLines>
          <Reveal as="p">אני עובד בשיתוף פעולה עם חברה ותיקה שפועלת בתחום כבר 25 שנה. כך אתם מקבלים ליווי אישי ממני, ולצידו ניסיון של 25 שנה בהשגת ההצעות הטובות ביותר בשוק.</Reveal>
          <Reveal className="facts">
            <motion.div className="fact" {...lift}><b>כל הבנקים</b><span>אני בודק את התיק שלכם מול כל הבנקים, ולא רק מול אחד.</span></motion.div>
            <motion.div className="fact" {...lift}><b>שני אנשי מקצוע</b><span>לפי הצורך, מצטרפת לתהליך גם נציגה מהחברה.</span></motion.div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

const STEPS = [
  ["שיחת היכרות", "שיחה קצרה בטלפון, שבה אני מבין מה אתם צריכים ובאיזה שלב אתם נמצאים."],
  ["מסמכים", "אתם שולחים לי את המסמכים, ואני עובר עליהם לפני שאנחנו נפגשים."],
  ["פגישת ייעוץ", "יושבים יחד ובודקים איזה החזר חודשי באמת מתאים לכם."],
  ["מול הבנקים", "אני מגיש את התיק לכל הבנקים, עד שמתקבל אישור עקרוני עם ההצעה הטובה ביותר."],
  ["עד הסוף", "אני מלווה אתכם עד שהמשכנתא מאושרת והכסף מועבר."],
];

/* "how it works": light field at every size (today's fix), cards one after the other */
export function Steps({ cta = true }) {
  return (
    <section className="sec sec--pearl steps" id="steps">
      <div className="wrap">
        <Ch>איך זה עובד</Ch>
        <SplitLines className="h2">הדרך למשכנתא, <em>שלב אחרי שלב</em></SplitLines>
        <Stagger as="ol" className="road" stagger={0.12} from={{ y: 30, opacity: 0 }} duration={0.8}>
          {STEPS.map(([t, d], i) => (
            <motion.li key={t} className="road__step" {...lift}><span className="road__dia"><b>{i + 1}</b></span><h3>{t}</h3><p>{d}</p></motion.li>
          ))}
        </Stagger>
        {cta && <Cta className="btn road__cta">מתחילים בשיחת היכרות</Cta>}
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <>
      <footer className="ft">
        <div className="wrap ft__in">
          <img src="img/logo-dark.svg" alt="איציק דייטש" width="60" height="36" />
          <p>איציק דייטש · יועץ משכנתאות</p>
          <p className="ft__links"><a href="../accessibility.html">הצהרת נגישות</a><a href="../privacy.html">פרטיות</a><a href="../terms.html">תנאי שימוש</a></p>
          <p>עיצוב: מירי דייטש</p>
        </div>
      </footer>
      <a className="wa" href={WA_URL} target="_blank" rel="noopener" aria-label="שלחו לאיציק הודעה בוואטסאפ">
        <svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3Zm0 23.6a10.6 10.6 0 0 1-5.4-1.5l-.4-.2-3.9 1 1-3.8-.2-.4A10.6 10.6 0 1 1 16 26.6Zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7 0a8.7 8.7 0 0 1-4.3-3.8c-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.7 3.7 0 0 0-1.1 2.7 6.4 6.4 0 0 0 1.3 3.4 14.7 14.7 0 0 0 5.7 5c2.1.9 2.9 1 4 .8a3.4 3.4 0 0 0 2.2-1.6 2.8 2.8 0 0 0 .2-1.6c0-.2-.3-.3-.6-.4Z" /></svg>
      </a>
    </>
  );
}

export { Reveal, SplitLines, Stagger, lift, Magnet, EXPO, BACK, POWER3, motion, useReducedMotion, useInView, animate };
