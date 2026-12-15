# -*- coding: utf-8 -*-
"""Itzik Deutsch · paid landing · v16 — a new design with the web-design skill (Schooliner 1.2), level 2.
   World: "the site is an architect's drawing of your apartment, and you check it with Itzik before you sign".
   Blueprint blue = the logo's blue, the reviewer's red pen = the logo's red, paper white between.
   Content, A/B headlines, logo and palette come from v14/v15 unchanged.
   index.html = A, b.html = B (headline only), thanks.html.   Run: python3 build.py"""
import pathlib

HERE = pathlib.Path(__file__).parent
LEAD_ENDPOINT = ""  # Google Apps Script web-app URL (see ../v14/integrations/README.md)
WA_URL = "https://wa.me/972536380004?text=" + "היי איציק, אשמח לבדוק איתך את נושא המשכנתא".replace(" ", "%20")
WA_ICON = '<svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3Zm0 23.6a10.6 10.6 0 0 1-5.4-1.5l-.4-.2-3.9 1 1-3.8-.2-.4A10.6 10.6 0 1 1 16 26.6Zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7 0a8.7 8.7 0 0 1-4.3-3.8c-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.7 3.7 0 0 0-1.1 2.7 6.4 6.4 0 0 0 1.3 3.4 14.7 14.7 0 0 0 5.7 5c2.1.9 2.9 1 4 .8a3.4 3.4 0 0 0 2.2-1.6 2.8 2.8 0 0 0 .2-1.6c0-.2-.3-.3-.6-.4Z"/></svg>'

HEADLINES = {
    "A": 'מצאתם דירה<br>ולא בטוחים<br>שתעמדו <em>בהחזר?</em>',
    "B": 'מצאתם דירה<br>וכל בנק מציע לכם<br><em>החזר אחר?</em>',
}
ME = 'אני איציק דייטש, יועץ משכנתאות. את הבדיקה הזאת אני עושה איתכם, ולאחר מכן משווה עבורכם בין הצעות כל הבנקים עד שנגיע למסלול המתאים לכם ביותר. <b>ואם זה לא העיתוי הנכון, אמליץ לכם לחכות.</b>'

P = 'pathLength="1"'   # every ink stroke is normalised, so it can draw itself (dasharray 1)


# ---------------- ink drawings (generated, one line language) ----------------
def building():
    """Hero: an apartment-building elevation in white ink; the reviewer circles one flat in red."""
    s = []
    x0, x1, top, base = 120, 480, 150, 640
    s.append(f'<path class="ink ink--thin" {P} d="M40 {base}H560"/>')                                   # ground
    s.append(f'<path class="ink" {P} d="M{x0} {base}V{top}H{x1}V{base}"/>')                             # body
    s.append(f'<path class="ink" {P} d="M{x0-14} {top}H{x1+14}M{x0} {top-26}H{x1}V{top}M{x0} {top-26}V{top}"/>')  # roof slab
    fl = (base - top) / 5
    for f in range(1, 5):
        y = top + f * fl
        s.append(f'<path class="ink ink--thin" {P} d="M{x0} {y:.0f}H{x1}"/>')
    for f in range(5):
        yt = top + f * fl + 20
        for c in range(3):
            wx = x0 + 34 + c * 112
            if f == 4 and c == 1:  # entrance
                s.append(f'<path class="ink" {P} d="M{wx+10} {base}V{yt+6}H{wx+66}V{base}M{wx+38} {yt+6}V{base}"/>')
                continue
            s.append(f'<path class="ink" {P} d="M{wx} {yt:.0f}h76v{fl-48:.0f}h-76Z M{wx+38} {yt:.0f}v{fl-48:.0f}"/>')
            if f in (1, 2, 3) and c != 1:
                by = yt + fl - 28
                s.append(f'<path class="ink ink--thin" {P} d="M{wx-10} {by:.0f}h96 M{wx-10} {by:.0f}v-18 M{wx+86} {by:.0f}v-18 M{wx-10} {by-18:.0f}h96"/>')
    # dimension lines (the world's closing marks)
    s.append(f'<path class="ink ink--dim" {P} d="M80 {top}V{base}M72 {top}h16M72 {base}h16"/>')
    s.append(f'<path class="ink ink--dim" {P} d="M{x0} {base+34}H{x1}M{x0} {base+26}v16M{x1} {base+26}v16"/>')
    # red pen: the flat you found
    wx, yt = x0 + 34 + 2 * 112, top + 2 * fl + 20
    s.append(f'<path class="pen" {P} d="M{wx-26} {yt+40:.0f}c4-38 60-52 104-36s48 70 6 86-112 8-116-30c-2-16 6-28 18-34"/>')
    s.append(f'<path class="pen" {P} d="M{wx+70} {yt-6:.0f}l52-70h44"/>')
    return f'''<svg class="draw draw--building" viewBox="0 0 600 700" aria-hidden="true">{"".join(s)}
<text class="draw__note" x="568" y="{yt-80:.0f}" text-anchor="end">הדירה שמצאתם</text>
<text class="draw__dimtxt" x="300" y="{base+58}" text-anchor="middle">כמה תוכלו להחזיר בחודש?</text></svg>'''


def house_layers():
    """How it works: the house is drawn one layer per step."""
    L = {
        1: f'<path class="ink" {P} d="M30 400H490"/><path class="ink" {P} d="M90 400v-26h340v26"/><path class="ink ink--thin" {P} d="M90 387h340"/>',
        2: f'<path class="ink" {P} d="M110 374V210h300v164"/><path class="ink ink--thin" {P} d="M110 292h300"/>',
        3: f'<path class="ink" {P} d="M232 374v-96h56v96"/><path class="ink" {P} d="M140 238h62v40h-62Z M318 238h62v40h-62Z M171 238v40 M349 238v40"/><path class="ink" {P} d="M140 314h62v36h-62Z M318 314h62v36h-62Z"/>',
        4: f'<path class="ink" {P} d="M86 214L260 92l174 122"/><path class="ink" {P} d="M346 152V108h30v66"/><path class="ink ink--thin" {P} d="M200 172h120"/>',
        5: f'<path class="ink ink--dim" {P} d="M110 432H410M110 424v16M410 424v16"/><g class="seal"><circle cx="420" cy="110" r="48" class="pen" {P}/><circle cx="420" cy="110" r="38" class="pen pen--thin" {P}/><text x="420" y="118" text-anchor="middle" class="seal__txt">אושר</text></g>',
    }
    return '<svg class="draw draw--house" viewBox="0 0 520 470" aria-hidden="true">' + "".join(
        f'<g class="layer" data-layer="{k}">{v}</g>' for k, v in L.items()) + '</svg>'


KEY = f'''<svg class="draw draw--key" viewBox="0 0 420 220" aria-hidden="true">
<path class="ink" {P} d="M150 110a62 62 0 1 1-124 0a62 62 0 1 1 124 0Z"/><path class="ink ink--thin" {P} d="M118 110a30 30 0 1 1-60 0a30 30 0 1 1 60 0Z"/>
<path class="ink" {P} d="M150 98H392v24h-30v26h-26v-26h-22v34h-28v-34H150"/>
<path class="pen" {P} d="M20 190c60 16 170 18 260 4"/></svg>'''


def title_block(sheet, name):
    """The architect's title block: the corner closing element, from the world."""
    return f'''<dl class="tblock" aria-hidden="true"><div><dt>גיליון</dt><dd>{sheet}</dd></div><div><dt>שם</dt><dd>{name}</dd></div><div><dt>בודק</dt><dd>איציק דייטש</dd></div></dl>'''


def ch(n, name):
    return f'<p class="ch"><span class="ch__n">{n}</span>{name}</p>'


def form(fid, v, title="בדיקת החזר לפני החתימה"):
    # forms never animate in (lead-site rule)
    return f'''<form class="lead" id="{fid}" novalidate data-variant="{v}">
  <p class="lead__title">{title}</p>
  <fieldset class="lead__q">
    <legend><b>1</b> יש לכם הכנסה קבועה?</legend>
    <div class="chips"><label><input type="radio" name="income" value="yes" required><span>כן</span></label><label><input type="radio" name="income" value="no"><span>לא</span></label></div>
  </fieldset>
  <div class="lead__q lead__fields">
    <p class="lead__label"><b>2</b> איך חוזרים אליכם?</p>
    <label class="field"><span class="sr">שם</span><input name="name" autocomplete="name" required placeholder="שם"></label>
    <label class="field"><span class="sr">טלפון</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel" required dir="ltr" placeholder="טלפון"></label>
  </div>
  <button class="btn btn--main" type="submit"><span>איציק, אשמח שתחזור אליי</span><i aria-hidden="true">←</i></button>
  <p class="lead__note">אחזור אליכם תוך 24 שעות (לא כולל שבתות וחגים). השיחה הראשונה עליי.</p>
  <p class="lead__err" role="alert" hidden></p>
</form>'''


def header(cta=True):
    return f'''<header class="hd">
  <a class="hd__brand" href="#top" aria-label="איציק דייטש, לראש הדף"><img src="img/logo-dark.svg" alt="" width="46" height="28"><span>איציק דייטש<small>יועץ משכנתאות</small></span></a>
  {'<a class="btn btn--sm" href="#final">בדיקת החזר</a>' if cta else ''}
</header>'''


def trust():
    return f'''<section class="sec paper trust" id="trust">
  <div class="wrap">
    {ch("04", "הגב שמאחוריי")}
    <div class="dim25" aria-label="25 שנות ניסיון"><span class="dim25__line" aria-hidden="true"></span><b class="dim25__n">25</b><span class="dim25__cap">שנות ניסיון</span></div>
    <div class="trust__grid">
      <h2 class="h2" data-split>ליווי אישי, ומאחוריו <em>25 שנות ניסיון</em></h2>
      <div class="trust__copy">
        <p>אני עובד בשיתוף פעולה עם חברה ותיקה שפועלת בתחום כבר 25 שנה. כך אתם מקבלים ליווי אישי ממני, ולצידו ניסיון של 25 שנה בהשגת ההצעות הטובות ביותר בשוק.</p>
        <ul class="notes">
          <li><b>כל הבנקים</b>אני בודק את התיק שלכם מול כל הבנקים, ולא רק מול אחד.</li>
          <li><b>שני אנשי מקצוע</b>לפי הצורך, מצטרפת לתהליך גם נציגה מהחברה.</li>
        </ul>
      </div>
    </div>
  </div>
</section>'''


STEPS_LIST = [
    ("שיחת היכרות", "שיחה קצרה בטלפון, שבה אני מבין מה אתם צריכים ובאיזה שלב אתם נמצאים."),
    ("מסמכים", "אתם שולחים לי את המסמכים, ואני עובר עליהם לפני שאנחנו נפגשים."),
    ("פגישת ייעוץ", "יושבים יחד ובודקים איזה החזר חודשי באמת מתאים לכם."),
    ("מול הבנקים", "אני מגיש את התיק לכל הבנקים, עד שמתקבל אישור עקרוני עם ההצעה הטובה ביותר."),
    ("עד הסוף", "אני מלווה אתכם עד שהמשכנתא מאושרת והכסף מועבר."),
]


def steps(cta=True):
    items = "".join(f'<li class="step" data-step="{i+1}"><span class="step__n">0{i+1}</span><h3>{t}</h3><p>{d}</p></li>'
                    for i, (t, d) in enumerate(STEPS_LIST))
    return f'''<section class="sec blue steps" id="steps">
  <div class="steps__pin">
    <div class="wrap steps__grid">
      <div class="steps__copy">
        {ch("05", "איך זה עובד")}
        <h2 class="h2" data-split>הדרך למשכנתא, <em>שלב אחרי שלב</em></h2>
        <ol class="steps__list">{items}</ol>
        {'<a class="btn btn--main steps__cta" href="#final"><span>מתחילים בשיחת היכרות</span><i aria-hidden="true">←</i></a>' if cta else ''}
      </div>
      <figure class="steps__draw">{house_layers()}<figcaption class="steps__cap" aria-hidden="true"><b>01</b> / 05</figcaption></figure>
    </div>
  </div>
</section>'''


TESTI = '<!-- המלצות: יוצגו כאן כשיגיעו 2-3 המלצות אמיתיות (לפני · מה עשינו · מה יצא) -->'

FOOTER = f'''<footer class="ft">
  <div class="wrap ft__in">
    <img src="img/logo-dark.svg" alt="איציק דייטש" width="56" height="34">
    <p>איציק דייטש · יועץ משכנתאות</p>
    <p class="ft__links"><a href="../accessibility.html">הצהרת נגישות</a><a href="../privacy.html">פרטיות</a><a href="../terms.html">תנאי שימוש</a></p>
    <p>עיצוב: מירי דייטש</p>
  </div>
</footer>
<a class="wa" href="{WA_URL}" target="_blank" rel="noopener" aria-label="שלחו לאיציק הודעה בוואטסאפ">{WA_ICON}</a>'''

CTABAR = f'''<div class="ctabar" aria-hidden="true"><a class="btn btn--main" href="#final" tabindex="-1"><span>איציק, אשמח שתחזור אליי</span></a><a class="ctabar__wa" href="{WA_URL}" target="_blank" rel="noopener" tabindex="-1" aria-label="וואטסאפ">{WA_ICON}</a></div>'''


def head(title, desc, robots="index,follow"):
    return f'''<!doctype html>
<html lang="he" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
<meta name="robots" content="{robots}">
<meta name="lead-endpoint" content="{LEAD_ENDPOINT}">
<meta name="theme-color" content="#1E3F86">
<link rel="icon" href="../favicon.ico">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Secular+One&family=Assistant:wght@400;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/lenis@1.3.26/dist/lenis.css">
<script defer src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
<script defer src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/ScrollTrigger.min.js"></script>
<script defer src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/SplitText.min.js"></script>
<script defer src="https://cdn.jsdelivr.net/npm/lenis@1.3.26/dist/lenis.min.js"></script>
<script defer src="./gsap-boot.js"></script>
<script defer src="./app.js"></script>
<link rel="stylesheet" href="style.css">
<!-- TRACKING: paste the Meta Pixel base code + GA4/GTM here. app.js pushes event "lead" (variant, income) to dataLayer and calls fbq("track","Lead") on the thank-you page. -->
</head>
<body id="top">
<a class="skip" href="#main">דילוג לתוכן</a>
'''


def landing(v):
    return head("איציק דייטש · יועץ משכנתאות", "לפני שחותמים על החוזה, כדאי לדעת בוודאות איזה החזר חודשי תוכלו לעמוד בו לאורך זמן.") + header() + f'''
<main id="main">
<!-- 01 · פתיחה: גיליון התוכנית -->
<section class="hero blue">
  <div class="hero__grid wrap">
    <div class="hero__copy">
      <p class="hero__kicker">איציק דייטש · יועץ משכנתאות</p>
      <h1 class="display" data-split>{HEADLINES[v]}</h1>
      <p class="lede">לפני שחותמים על החוזה, כדאי לדעת בוודאות איזה החזר חודשי תוכלו לעמוד בו לאורך זמן.</p>
    </div>
    <figure class="hero__draw">{building()}</figure>
    <div class="hero__form">{form("lead-hero", v)}</div>
  </div>
  {title_block("01", "בדיקת החזר")}
</section>

<!-- 02 · הבעיה: מכתב הבנק, תיקון בעט אדום -->
<section class="sec paper problem">
  <div class="wrap problem__grid">
    <div class="problem__copy">
      {ch("02", "הבעיה")}
      <h2 class="h2" data-split>החתימה מתקרבת, <em>והשאלה החשובה עדיין פתוחה</em></h2>
      <p>מצאתם דירה, והמוכר מחכה לתשובה. רגע לפני שחותמים, חשוב לוודא שההחזר החודשי ישאיר לכם מספיק כדי לחיות בנוחות, לאורך כל שנות המשכנתא.</p>
      <p>הבנק יבדוק כמה הוא מוכן להלוות לכם, ומה הוא ירוויח מזה. הוא לא יבדוק מה היכולות שלכם, וכמה אתם יכולים לחסוך.</p>
      <p class="problem__me">{ME}</p>
    </div>
    <figure class="sheet" aria-label="מה הבנק בודק ומה לא">
      <figcaption class="sheet__head"><span>מה הבנק בודק</span><span class="sheet__no">טופס 01</span></figcaption>
      <p class="sheet__row"><span class="tick" aria-hidden="true"></span>כמה הוא מוכן להלוות לכם</p>
      <p class="sheet__row"><span class="tick" aria-hidden="true"></span>מה הוא ירוויח מזה</p>
      <p class="sheet__row sheet__row--no"><span class="box" aria-hidden="true"></span><span class="sheet__miss">מה היכולות שלכם</span></p>
      <p class="sheet__row sheet__row--no"><span class="box" aria-hidden="true"></span><span class="sheet__miss">כמה אתם יכולים לחסוך</span></p>
      <svg class="sheet__mark" viewBox="0 0 120 160" preserveAspectRatio="none" aria-hidden="true"><path class="pen" {P} d="M96 8c20 30 22 110 0 146"/><path class="pen" {P} d="M96 154l-12-16M96 154l14-14"/></svg>
      <p class="sheet__note">הבנק לא בודק</p>
    </figure>
  </div>
  <div class="wrap">
    <blockquote class="quote" data-scrub>הדירה החדשה אמורה להביא לכם שקט, <em>גם בתחילת כל חודש.</em></blockquote>
    <a class="btn btn--main" href="#final"><span>איציק, אשמח שתחזור אליי</span><i aria-hidden="true">←</i></a>
  </div>
</section>

<!-- 03 · איציק: מאחורי שולחן השרטוט -->
<section class="sec indigo guide" id="guide">
  <div class="wrap guide__grid">
    <div class="guide__copy">
      {ch("03", "איציק")}
      <h2 class="h2" data-split>לפעמים התשובה הנכונה היא <span class="circled">״עוד לא״<svg viewBox="0 0 300 120" preserveAspectRatio="none" aria-hidden="true"><path class="pen" {P} d="M150 8C70 4 12 28 10 62s70 52 150 50 132-20 130-54S220 6 120 14"/></svg></span></h2>
      <p class="guide__lead">כואב לי לראות זוגות שחותמים על דירה, ורק אחרי החתימה מגלים שההחזר החודשי לא משאיר להם מרווח לנשום. לכן, כבר ארבע שנים, אני מתחיל כל ליווי עוד לפני הבנק. אני בודק איתכם את ההכנסות, ההוצאות והתוכניות שלכם, ורק אחר כך מחפש את המסלול.</p>
    </div>
    <figure class="guide__photo"><img src="img/itzik-cut.webp" alt="איציק דייטש, יועץ משכנתאות" width="520" height="640" loading="lazy"></figure>
    <div class="desk">
      <article class="case"><span class="case__tag">תיק · ירושלים, מחיר למשתכן</span><p>לקוח אחד שלי חשש לקחת משכנתא על דירה במחיר למשתכן בירושלים. ישבנו יחד על המספרים, עד שהיה לו ברור איך ההחזר מסתדר.</p></article>
      <article class="case"><span class="case__tag">תיק · חיכה שנה-שנתיים</span><p>לקוח אחר הגיע אליי בטוח שהוא מוכן לקנות, והמלצתי לו לחכות שנה-שנתיים. לאחרונה הוא חזר, ועכשיו אנחנו עושים יחד את המשכנתא שלו.</p></article>
      <p class="desk__sign"><b>איציק דייטש</b>יועץ משכנתאות · 4 שנים בתחום</p>
    </div>
  </div>
</section>

{trust()}
{steps()}

<!-- 06 · מחשבון: סרגלים -->
<section class="sec paper calc" id="calc">
  <div class="wrap">
    {ch("06", "מחשבון")}
    <div class="calc__grid">
      <div class="calc__out" aria-live="polite">
        <p class="calc__label">ההחזר החודשי המשוער שלכם</p>
        <p class="calc__num"><output id="o-pay">0</output><span>₪</span></p>
        <p class="calc__fine">הערכה בלבד. ההחזר בפועל תלוי בתמהיל, בבנק ובנתונים האישיים שלכם.</p>
      </div>
      <div class="calc__rulers">
        <h2 class="h3">כמה יוצא ההחזר החודשי?</h2>
        <div class="rng"><div class="rng__top"><label for="c-amount">סכום המשכנתא</label><output id="o-amount" dir="ltr"></output></div><div class="rng__ctl"><button type="button" class="pm" data-for="c-amount" data-step="50000" aria-label="הוספה">+</button><input id="c-amount" type="range" min="200000" max="4000000" step="50000" value="1200000"><button type="button" class="pm" data-for="c-amount" data-step="-50000" aria-label="הפחתה">−</button></div></div>
        <div class="rng"><div class="rng__top"><label for="c-years">מספר שנים</label><output id="o-years"></output></div><div class="rng__ctl"><button type="button" class="pm" data-for="c-years" data-step="1" aria-label="הוספה">+</button><input id="c-years" type="range" min="5" max="30" step="1" value="25"><button type="button" class="pm" data-for="c-years" data-step="-1" aria-label="הפחתה">−</button></div></div>
        <div class="rng"><div class="rng__top"><label for="c-rate">ריבית משוערת</label><output id="o-rate" dir="ltr"></output></div><div class="rng__ctl"><button type="button" class="pm" data-for="c-rate" data-step="0.1" aria-label="הוספה">+</button><input id="c-rate" type="range" min="1" max="8" step="0.1" value="4.6"><button type="button" class="pm" data-for="c-rate" data-step="-0.1" aria-label="הפחתה">−</button></div></div>
      </div>
    </div>
    <div class="calc__cta">
      <h3 class="h3">מעוניינים לדעת מהו ההחזר המדויק? <em>אבחן אותו יחד איתכם.</em></h3>
      {form("lead-calc", v, "ההחזר המדויק, יחד איתי")}
    </div>
  </div>
</section>

{TESTI}

<!-- 07 · מאוחר מדי: שני מסלולים על התוכנית -->
<section class="sec indigo late">
  <div class="wrap">
    {ch("07", "מה קורה כשבודקים מאוחר מדי")}
    <h2 class="h2" data-split>חותמים קודם, <em class="red">בודקים אחר כך</em></h2>
    <p class="late__lead">מי שחותם על דירה ורק אז מתחיל לבדוק משכנתא, בודק אחרי שכבר התחייב. אם הבנק מאשר פחות ממה שתכננתם, צריך למצוא את ההפרש ממקור אחר. ואם ההחזר החודשי יוצא גבוה מדי, כבר אי אפשר לוותר על העסקה בלי לשלם על כך, ואז נשארים עם החזר כבד לשנים ארוכות.</p>
    <div class="routes">
      <div class="route route--bad"><p class="route__tag">כשבודקים אחרי החתימה</p><ol><li>חותמים על החוזה</li><li>רק אז בודקים משכנתא</li><li class="route__end">מגלים שההחזר כבד מדי, וכבר אי אפשר לחזור בלי לשלם</li></ol></div>
      <div class="route route--good"><p class="route__tag">כשבודקים לפני החתימה</p><ol><li>בודקים איזה החזר מתאים לכם</li><li>בוחרים מסלול מול כל הבנקים</li><li class="route__end">חותמים בשקט, ויודעים כמה תשלמו</li></ol></div>
    </div>
    <a class="btn btn--main" href="#final"><span>איציק, אשמח שתחזור אליי</span><i aria-hidden="true">←</i></a>
  </div>
</section>

<!-- 08 · סוף טוב: המפתח -->
<section class="sec blue final" id="final">
  <div class="wrap final__grid">
    <h2 class="final__title" data-split>בואו נבדוק את זה ביחד, <em>לפני שחותמים</em></h2>
    <div class="final__copy">
      <p>תארו לעצמכם את היום שבו אתם מקבלים את המפתח, ויודעים בדיוק כמה תשלמו כל חודש וכמה יישאר לכם. בלי הפתעות, ובלי חישובים בראש בתחילת כל חודש.</p>
      <p>השאירו פרטים, ואחזור אליכם לשיחה קצרה. נבדוק יחד אם ההחזר מתאים לכם, ואם כן, נמצא את המסלול הטוב ביותר עבורכם.</p>
      <figure class="final__key">{KEY}</figure>
    </div>
    <div class="final__form">{form("lead-final", v, "בואו נבדוק ביחד")}</div>
  </div>
  {title_block("08", "לפני החתימה")}
</section>
</main>
''' + FOOTER + CTABAR + '\n</body>\n</html>\n'


def thanks():
    return head("תודה · איציק דייטש", "הפרטים התקבלו.", "noindex,nofollow") + header(False) + f'''
<main id="main">
<section class="hero blue hero--thanks">
  <div class="hero__grid wrap">
    <div class="hero__copy">
      <p class="hero__kicker">איציק דייטש · יועץ משכנתאות</p>
      <h1 class="display" data-split>תודה,<br><em>הפרטים אצלי</em></h1>
      <p class="lede">אחזור אליכם תוך 24 שעות (לא כולל שבתות וחגים).</p>
      <div class="prep"><p class="lead__title">כדי שנוכל להתחיל לבדוק כבר בשיחה, כדאי שיהיו לידכם:</p><ul><li><b>1</b> מחיר הדירה</li><li><b>2</b> גובה ההון העצמי</li></ul></div>
    </div>
    <figure class="hero__draw">{building()}</figure>
  </div>
  {title_block("01", "הפרטים התקבלו")}
</section>
{trust()}
{TESTI}
{steps(cta=False)}
</main>
''' + FOOTER + '\n</body>\n</html>\n'


(HERE / "index.html").write_text(landing("A"), encoding="utf-8")
(HERE / "b.html").write_text(landing("B"), encoding="utf-8")
(HERE / "thanks.html").write_text(thanks(), encoding="utf-8")
print("built v16: index.html (A), b.html (B), thanks.html")
