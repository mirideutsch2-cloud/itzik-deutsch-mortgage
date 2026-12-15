import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform } from "motion/react";
import {
  Ch, Cta, LeadForm, HeroBg, Trust, Steps, Footer, Header,
  Reveal, SplitLines, Stagger, lift, EXPO, BACK, POWER3, motion, useReducedMotion, useInView, animate,
} from "./Shared.jsx";

const HEADLINES = {
  A: <>מצאתם דירה<br />ולא בטוחים<br />שתעמדו <em>בהחזר?</em></>,
  B: <>מצאתם דירה<br />וכל בנק מציע לכם<br /><em>החזר אחר?</em></>,
};

const ME = <>אני איציק דייטש, יועץ משכנתאות. את הבדיקה הזאת אני עושה איתכם, ולאחר מכן משווה עבורכם בין הצעות כל הבנקים עד שנגיע למסלול המתאים לכם ביותר. <b>ואם זה לא העיתוי הנכון, אמליץ לכם לחכות.</b></>;

function Hero({ variant }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);
  return (
    <section className="hero" ref={ref}>
      <HeroBg scrollY={y} />
      <div className="hero__in">
        <div className="hero__copy">
          <SplitLines as="h1" className="display">{HEADLINES[variant]}</SplitLines>
          <Reveal as="p" className="lede">לפני שחותמים על החוזה, כדאי לדעת בוודאות איזה החזר חודשי תוכלו לעמוד בו לאורך זמן.</Reveal>
          <LeadForm id="lead-hero" variant={variant} />
          <Reveal as="p" className="hero__p">{ME}</Reveal>
        </div>
      </div>
    </section>
  );
}

/* the three trust chips on the seam: pop up one by one */
function Bridge() {
  const reduce = useReducedMotion();
  const items = ["מול כל הבנקים", "גב של 25 שנות ניסיון", "השיחה הראשונה עליי"];
  return (
    <div className="bridge">
      <ul className="chips-u">
        {items.map((t, i) => reduce ? <li key={t}>{t}</li> : (
          <motion.li key={t} initial={{ y: 26, scale: 0.9, opacity: 0 }} animate={{ y: 0, scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: BACK, delay: 0.9 + i * 0.12 }}>{t}</motion.li>
        ))}
      </ul>
    </div>
  );
}

function Problem() {
  const reduce = useReducedMotion();
  const strike = s => reduce ? <s>{s}</s> : (
    <motion.s initial={{ "--strike": "0%" }} whileInView={{ "--strike": "100%" }} viewport={{ once: true, margin: "0px 0px -15% 0px" }}
      transition={{ duration: 0.9, ease: POWER3, delay: 0.4 }}>{s}</motion.s>
  );
  return (
    <section className="sec sec--pearl problem">
      <div className="wrap">
        <Ch>הבעיה</Ch>
        <SplitLines className="h2">החתימה מתקרבת, <em>והשאלה החשובה עדיין פתוחה</em></SplitLines>
        <Reveal as="p" className="problem__me">{ME}</Reveal>
        <div className="problem__grid">
          <Reveal className="problem__copy">
            <p>מצאתם דירה, והמוכר מחכה לתשובה. רגע לפני שחותמים, חשוב לוודא שההחזר החודשי ישאיר לכם מספיק כדי לחיות בנוחות, לאורך כל שנות המשכנתא.</p>
            <p>הבנק יבדוק כמה הוא מוכן להלוות לכם, ומה הוא ירוויח מזה. הוא לא יבדוק מה היכולות שלכם, וכמה אתם יכולים לחסוך.</p>
          </Reveal>
          <Reveal className="ledger">
            <motion.div className="ledger__col" {...lift}><h3>הבנק בודק</h3><p><i className="ok" />כמה הוא מוכן להלוות לכם</p><p><i className="ok" />מה הוא ירוויח מזה</p></motion.div>
            <motion.div className="ledger__col ledger__col--no" {...lift}><h3>הבנק לא בודק</h3><p><i className="no" />{strike("מה היכולות שלכם")}</p><p><i className="no" />{strike("כמה אתם יכולים לחסוך")}</p></motion.div>
          </Reveal>
        </div>
        <SplitLines as="blockquote" className="pull">הדירה החדשה אמורה להביא לכם שקט, <em>גם בתחילת כל חודש.</em></SplitLines>
        <Cta />
      </div>
    </section>
  );
}

function Guide() {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const drift = useTransform(scrollYProgress, [0, 1], ["0%", "-6%"]);
  return (
    <section className="sec sec--grad guide" id="guide" ref={ref}>
      <div className="wrap guide__grid">
        <div className="guide__copy">
          <Ch>איציק</Ch>
          <SplitLines className="h2">לפעמים התשובה הנכונה היא <em className="red">״עוד לא״</em></SplitLines>
          <Reveal as="p">כואב לי לראות זוגות שחותמים על דירה, ורק אחרי החתימה מגלים שההחזר החודשי לא משאיר להם מרווח לנשום. לכן, כבר ארבע שנים, אני מתחיל כל ליווי עוד לפני הבנק. אני בודק איתכם את ההכנסות, ההוצאות והתוכניות שלכם, ורק אחר כך מחפש את המסלול.</Reveal>
          <Reveal className="cases">
            <motion.article className="case" {...lift}><span className="case__tag">ירושלים · מחיר למשתכן</span><p>לקוח אחד שלי חשש לקחת משכנתא על דירה במחיר למשתכן בירושלים. ישבנו יחד על המספרים, עד שהיה לו ברור איך ההחזר מסתדר.</p></motion.article>
            <motion.article className="case" {...lift}><span className="case__tag">חיכה שנה-שנתיים</span><p>לקוח אחר הגיע אליי בטוח שהוא מוכן לקנות, והמלצתי לו לחכות שנה-שנתיים. לאחרונה הוא חזר, ועכשיו אנחנו עושים יחד את המשכנתא שלו.</p></motion.article>
          </Reveal>
          <Cta />
        </div>
        <Reveal as="figure" className="guide__photo">
          {reduce ? <span className="guide__dia" aria-hidden="true" /> : (
            <motion.span className="guide__dia" aria-hidden="true" initial={{ rotate: 0, scale: 0.6, opacity: 0 }} whileInView={{ rotate: 45, scale: 0.8, opacity: 1 }}
              viewport={{ once: true, margin: "0px 0px -15% 0px" }} transition={{ duration: 1.4, ease: EXPO }} />
          )}
          {reduce ? <img src="img/itzik-cut.webp" alt="איציק דייטש, יועץ משכנתאות" width="520" height="640" loading="lazy" /> : (
            <motion.img src="img/itzik-cut.webp" alt="איציק דייטש, יועץ משכנתאות" width="520" height="640" loading="lazy"
              style={{ y: drift }} initial={{ clipPath: "inset(100% 0 0 0)" }} whileInView={{ clipPath: "inset(0% 0 0 0)" }}
              viewport={{ once: true, margin: "0px 0px -15% 0px" }} transition={{ duration: 1.4, ease: EXPO }} />
          )}
          <figcaption className="tag"><i className="tag__dia" /><b>איציק דייטש</b><span>יועץ משכנתאות · 4 שנים בתחום</span></figcaption>
        </Reveal>
      </div>
    </section>
  );
}

const nf = new Intl.NumberFormat("he-IL");
const RANGES = [
  { id: "c-amount", label: "סכום המשכנתא", min: 200000, max: 4000000, step: 50000, dir: "ltr", fmt: v => "₪" + nf.format(v) },
  { id: "c-years", label: "מספר שנים", min: 5, max: 30, step: 1, fmt: v => v + " שנים" },
  { id: "c-rate", label: "ריבית משוערת", min: 1, max: 8, step: 0.1, dir: "ltr", fmt: v => (+v).toFixed(1) + "%" },
];

function Calc({ variant }) {
  const reduce = useReducedMotion();
  const [vals, setVals] = useState({ "c-amount": 1200000, "c-years": 25, "c-rate": 4.6 });
  const outRef = useRef(null);
  const seen = useInView(outRef, { once: true, margin: "0px 0px -15% 0px" });
  const [shown, setShown] = useState(0);
  const P = vals["c-amount"], n = vals["c-years"] * 12, r = vals["c-rate"] / 100 / 12;
  const pay = Math.round(r ? P * r / (1 - Math.pow(1 + r, -n)) : P / n);
  const cur = useRef(0);
  useEffect(() => {
    if (!seen) return;
    if (reduce) { setShown(pay); cur.current = pay; return; }
    const c = animate(cur.current, pay, { duration: 0.7, ease: POWER3, onUpdate: v => { cur.current = v; setShown(Math.round(v)); } });
    return () => c.stop();
  }, [pay, seen, reduce]);
  const set = (id, v, rg) => setVals(s => ({ ...s, [id]: Math.min(rg.max, Math.max(rg.min, rg.step < 1 ? +(+v).toFixed(1) : +v)) }));
  return (
    <section className="sec sec--white calc" id="calc">
      <div className="wrap">
        <Ch>מחשבון</Ch>
        <div className="calc__grid">
          <Reveal className="calc__card">
            <h2 className="h3">כמה יוצא ההחזר החודשי?</h2>
            {RANGES.map((rg, i) => {
              const v = vals[rg.id], p = (v - rg.min) / (rg.max - rg.min) * 100;
              return (
                <div className="rng" key={rg.id}>
                  <p className="rng__label"><b>{i + 1}.</b> {rg.label}</p>
                  <div className="rng__ctl">
                    <button type="button" className="pm" aria-label="הוספה" onClick={() => set(rg.id, v + rg.step, rg)}>+</button>
                    <div className="rng__track" style={{ "--p": `calc(${p}% + ${(0.5 - p / 100) * 24}px)` }}>
                      <output className="bubble" dir={rg.dir}>{rg.fmt(v)}</output>
                      <input id={rg.id} type="range" min={rg.min} max={rg.max} step={rg.step} value={v} aria-label={rg.label}
                        style={{ "--p": p + "%" }} onChange={e => set(rg.id, e.target.value, rg)} />
                    </div>
                    <button type="button" className="pm" aria-label="הפחתה" onClick={() => set(rg.id, v - rg.step, rg)}>−</button>
                  </div>
                </div>
              );
            })}
          </Reveal>
          <div className="calc__out" aria-live="polite">
            <p className="calc__label">ההחזר החודשי המשוער שלכם</p>
            <p className="calc__num" ref={outRef}><output>{nf.format(shown)}</output><span>₪</span></p>
            <p className="calc__fine">הערכה בלבד. ההחזר בפועל תלוי בתמהיל, בבנק ובנתונים האישיים שלכם.</p>
          </div>
        </div>
        <div className="calc__cta">
          <Reveal as="h3" className="h3">מעוניינים לדעת מהו ההחזר המדויק? <em>אבחן אותו יחד איתכם.</em></Reveal>
          <LeadForm id="lead-calc" variant={variant} title="ההחזר המדויק, יחד איתי" />
        </div>
      </div>
    </section>
  );
}

/* the two paths: steps arrive one by one, the mark draws, the bad path shakes */
function Path({ bad, tag, items, end, delay }) {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -20% 0px" });
  const on = reduce || inView;
  const item = (i) => reduce ? {} : { initial: { y: 14, opacity: 0 }, animate: on ? { y: 0, opacity: 1 } : {}, transition: { duration: 0.45, ease: POWER3, delay: delay + i * 0.28 } };
  const markAt = delay + 2 * 0.28 + 0.35;
  return (
    <motion.article ref={ref} className={"path " + (bad ? "path--bad" : "path--good")} {...lift}>
      <p className="path__tag">{tag}</p>
      <ol className="path__list">
        {items.map((t, i) => <motion.li key={t} {...item(i)}><span className="path__n">{i + 1}</span>{t}</motion.li>)}
        <motion.li className="path__end" {...item(2)}
          {...(!reduce && bad && on ? { animate: { y: 0, opacity: 1, x: [0, 6, -6, 6, -6, 6, 0] }, transition: { duration: 0.45, ease: POWER3, delay: delay + 0.56, x: { duration: 0.45, delay: markAt + 0.4, ease: "linear" } } } : {})}>
          <span className="path__n">
            <svg className="mark" viewBox="0 0 40 40" aria-hidden="true">
              <motion.path d={bad ? "M12 12l16 16M28 12L12 28" : "M11 21l6 6 12-14"}
                initial={reduce ? false : { pathLength: 0 }} animate={on ? { pathLength: 1 } : {}} transition={{ duration: 0.5, ease: "easeOut", delay: markAt }} />
            </svg>
          </span>{end}
        </motion.li>
      </ol>
    </motion.article>
  );
}

function Late() {
  const desk = typeof window !== "undefined" && innerWidth > 860;
  return (
    <section className="sec sec--pearl late">
      <div className="wrap">
        <Ch>מה קורה כשבודקים מאוחר מדי</Ch>
        <SplitLines className="h2">חותמים קודם, <em className="red">בודקים אחר כך</em></SplitLines>
        <div className="late__grid">
          <Reveal as="p">מי שחותם על דירה ורק אז מתחיל לבדוק משכנתא, בודק אחרי שכבר התחייב. אם הבנק מאשר פחות ממה שתכננתם, צריך למצוא את ההפרש ממקור אחר. ואם ההחזר החודשי יוצא גבוה מדי, כבר אי אפשר לוותר על העסקה בלי לשלם על כך, ואז נשארים עם החזר כבד לשנים ארוכות.</Reveal>
          <div className="paths">
            <Path bad tag="כשבודקים אחרי החתימה" items={["חותמים על החוזה", "רק אז בודקים משכנתא"]} end="מגלים שההחזר כבד מדי, וכבר אי אפשר לחזור בלי לשלם" delay={0} />
            <Path tag="כשבודקים לפני החתימה" items={["בודקים איזה החזר מתאים לכם", "בוחרים מסלול מול כל הבנקים"]} end="חותמים בשקט, ויודעים כמה תשלמו" delay={desk ? 0.9 : 0} />
          </div>
        </div>
        <Cta />
      </div>
    </section>
  );
}

function Final({ variant }) {
  const reduce = useReducedMotion();
  return (
    <section className="sec sec--grad final" id="final">
      <div className="wrap final__grid">
        <div className="final__copy">
          <SplitLines className="h2">בואו נבדוק את זה ביחד, <em>לפני שחותמים</em></SplitLines>
          <Reveal as="p">תארו לעצמכם את היום שבו אתם מקבלים את המפתח, ויודעים בדיוק כמה תשלמו כל חודש וכמה יישאר לכם. בלי הפתעות, ובלי חישובים בראש בתחילת כל חודש.</Reveal>
          <Reveal as="p">השאירו פרטים, ואחזור אליכם לשיחה קצרה. נבדוק יחד אם ההחזר מתאים לכם, ואם כן, נמצא את המסלול הטוב ביותר עבורכם.</Reveal>
          <LeadForm id="lead-final" variant={variant} title="בואו נבדוק ביחד" />
        </div>
        <figure className="final__key" aria-hidden="true">
          {reduce ? <img src="img/key.webp" alt="" width="1168" height="880" decoding="async" /> : (
            <motion.img src="img/key.webp" alt="" width="1168" height="880" decoding="async"
              initial={{ y: 40, rotate: -6 }} whileInView={{ y: 0, rotate: 0 }} viewport={{ once: true, margin: "0px 0px -15% 0px" }} transition={{ duration: 1.4, ease: EXPO }} />
          )}
        </figure>
      </div>
    </section>
  );
}

export default function LandingPage({ variant }) {
  return (
    <>
      <a className="skip" href="#main">דילוג לתוכן</a>
      <Header />
      <main id="main">
        <Hero variant={variant} />
        <Bridge />
        <Problem />
        <Guide />
        <Trust />
        <Steps />
        <Calc variant={variant} />
        {/* המלצות: יוצגו כאן כשיגיעו 2-3 המלצות אמיתיות (לפני · מה עשינו · מה יצא) */}
        <Late />
        <Final variant={variant} />
      </main>
      <Footer />
    </>
  );
}
