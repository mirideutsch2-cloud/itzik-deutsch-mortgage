import localFont from "next/font/local";

// פונטים מפונטשוק (ברישיון): Atletico לכותרות, Discovery לטקסט. מחליפים רק כאן.
// הקבצים ב-src/fonts/fs ולא נכנסים לגיט, כי המאגר ציבורי. בלי התיקייה הזאת הבנייה תיכשל.
export const shout = localFont({ src: "../fonts/fs/Atletico_FS-Bold.woff2", weight: "700", variable: "--f-shout", display: "swap" });
export const talk = localFont({
  src: [
    { path: "../fonts/fs/Discovery_Fs-Regular.woff2", weight: "400" },
    { path: "../fonts/fs/Discovery_Fs-Bold.woff2", weight: "700" },
  ],
  variable: "--f-talk",
  display: "swap",
});

export const fontVars = [shout, talk].map((f) => f.variable).join(" ");
