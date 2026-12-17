// מילה אחת באדום בתוך כותרת (כלל הסקיל: מילת הדגשה אחת, בצבע בלבד).
// המילה נקבעת ב-content.ts ליד הכותרת עצמה. אם היא לא נמצאת בטקסט, הטקסט מוצג בלי הדגשה, ובמצב פיתוח מודפסת אזהרה.
export function Mark({ text, word }: { text: string; word: string }) {
  const i = text.indexOf(word);
  if (i < 0) {
    if (process.env.NODE_ENV !== "production") console.warn(`Mark: "${word}" not found in "${text}"`);
    return <>{text}</>;
  }
  return (
    <>
      {text.slice(0, i)}
      <span className="text-tag">{word}</span>
      {text.slice(i + word.length)}
    </>
  );
}

// מילה עם מקף ("יום-יומיים") לא נשברת באמצע בין שתי שורות
export function NoBreak({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\S+-\S+)/).map((part, i) => (i % 2 ? <span key={i} className="whitespace-nowrap">{part}</span> : part))}
    </>
  );
}

/** ביטוי מפתח אחד מודגש בתוך פסקה, לסורקים. הטקסט עצמו לא משתנה. */
export function Strong({ text, phrase, className = "text-ink" }: { text: string; phrase: string; className?: string }) {
  const i = text.indexOf(phrase);
  if (i < 0) { if (process.env.NODE_ENV !== "production") console.warn(`Strong: "${phrase}" not found in "${text}"`); return <>{text}</>; }
  return (<>{text.slice(0, i)}<strong className={`font-bold ${className}`}>{phrase}</strong>{text.slice(i + phrase.length)}</>);
}
