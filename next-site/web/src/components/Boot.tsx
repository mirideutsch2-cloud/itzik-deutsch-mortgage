"use client";
// פעם אחת בטעינה: שמירת מקור הביקור (UTM) ושליחה חוזרת של ליד שנתקע. המדידה עצמה לא נטענת בלי הסכמה.
import { useEffect } from "react";
import { initTracking } from "@/lib/track";
import { flushOutbox, sheets } from "@/lib/lead";

export default function Boot() {
  useEffect(() => {
    initTracking();
    const ep = process.env.NEXT_PUBLIC_LEAD_ENDPOINT;
    if (ep) void flushOutbox(sheets(ep));
  }, []);
  return null;
}
