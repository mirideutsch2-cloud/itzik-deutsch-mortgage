import { useEffect } from "react";
import { HeroBg, Trust, Steps, Footer, Header, Reveal, SplitLines } from "./Shared.jsx";
import { reportThankYou } from "../lib/lead.js";

export default function ThanksPage() {
  useEffect(() => { reportThankYou(); }, []);
  return (
    <>
      <a className="skip" href="#main">דילוג לתוכן</a>
      <Header cta={false} />
      <main id="main">
        <section className="hero hero--thanks">
          <HeroBg />
          <div className="hero__in">
            <div className="hero__copy">
              <SplitLines as="h1" className="display">תודה,<br /><em>הפרטים אצלי</em></SplitLines>
              <Reveal as="p" className="lede">אחזור אליכם תוך 24 שעות (לא כולל שבתות וחגים).</Reveal>
              <Reveal className="card prep">
                <p className="card__title">כדי שנוכל להתחיל לבדוק כבר בשיחה, כדאי שיהיו לידכם:</p>
                <ul><li><b>1.</b> מחיר הדירה</li><li><b>2.</b> גובה ההון העצמי</li></ul>
              </Reveal>
            </div>
          </div>
        </section>
        <Trust />
        {/* המלצות: יוצגו כאן כשיגיעו 2-3 המלצות אמיתיות (לפני · מה עשינו · מה יצא) */}
        <Steps cta={false} />
      </main>
      <Footer />
    </>
  );
}
