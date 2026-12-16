import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="wrap grid min-h-svh content-center gap-6 py-20">
      <p className="shout text-[clamp(8rem,20vw,16rem)] leading-[0.8] text-tag">404</p>
      <h1 className="shout text-[length:var(--t-title)]">הדף הזה לא נמצא</h1>
      <p>אולי הקישור השתנה. הבדיקה עצמה מחכה בדף הראשי.</p>
      <Link href="/" className="btn solo w-fit">לבדיקת ההחזר</Link>
    </main>
  );
}
