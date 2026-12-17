// מילה אחת באדום בתוך כותרת (כלל הסקיל: מילת הדגשה אחת, בצבע בלבד).
// המילה נקבעת ב-content.ts ליד הכותרת עצמה. אם היא לא נמצאת בטקסט, הטקסט מוצג בלי הדגשה, ובמצב פיתוח מודפסת אזהרה.
// מחפש את המילה כמילה שלמה (לא כחלק ממילה אחרת, למשל "לבד" בתוך "לבדוק")
function findWord(text: string, word: string) {
  const letter = /\p{L}/u;
  for (let i = text.indexOf(word); i >= 0; i = text.indexOf(word, i + 1)) {
    if (!letter.test(text[i - 1] ?? "") && !letter.test(text[i + word.length] ?? "")) return i;
  }
  return -1;
}

export function Mark({ text, word }: { text: string; word: string }) {
  const i = findWord(text, word);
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
