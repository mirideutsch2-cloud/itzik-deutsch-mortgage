import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { MotionConfig } from "motion/react";
import "./site.css";
import LandingPage from "./sections/Landing.jsx";
import ThanksPage from "./sections/Thanks.jsx";
import { rememberSource } from "./lib/lead.js";

rememberSource();
const root = document.getElementById("root");
const page = root.dataset.page; // "A" · "B" · "thanks" (set in each HTML entry)

createRoot(root).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      {page === "thanks" ? <ThanksPage /> : <LandingPage variant={page === "B" ? "B" : "A"} />}
    </MotionConfig>
  </StrictMode>
);
