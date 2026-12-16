import localFont from "next/font/local";

// פונטים זמניים (OFL) עד שיגיעו הקבצים מפונטשוק. מחליפים רק כאן.
// כל קובץ מכיל רק עברית או רק לטינית, ולכן כל אחד הוא משפחה משלו, ו-globals.css מחבר אותן ל---f-shout ול---f-talk.
export const shoutHe = localFont({ src: "../fonts/karantina-hebrew-700-normal.woff2", weight: "700", variable: "--f-shout-he", display: "swap" });
export const shoutLa = localFont({ src: "../fonts/karantina-latin-700-normal.woff2", weight: "700", variable: "--f-shout-la", display: "swap" });
export const talkHe = localFont({
  src: [
    { path: "../fonts/ibm-plex-sans-hebrew-hebrew-400-normal.woff2", weight: "400" },
    { path: "../fonts/ibm-plex-sans-hebrew-hebrew-700-normal.woff2", weight: "700" },
  ],
  variable: "--f-talk-he",
  display: "swap",
});
export const talkLa = localFont({
  src: [
    { path: "../fonts/ibm-plex-sans-hebrew-latin-400-normal.woff2", weight: "400" },
    { path: "../fonts/ibm-plex-sans-hebrew-latin-700-normal.woff2", weight: "700" },
  ],
  variable: "--f-talk-la",
  display: "swap",
});

export const fontVars = [shoutHe, shoutLa, talkHe, talkLa].map((f) => f.variable).join(" ");
