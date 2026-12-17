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
