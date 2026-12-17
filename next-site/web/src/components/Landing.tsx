import Hero from "./Hero";
import Statement from "./Statement";
import Problem, { ProblemMust } from "./Problem";
import Guide from "./Guide";
import Trust from "./Trust";
import Steps from "./Steps";
import Calc from "./Calc";
import Late from "./Late";
import Faq from "./Faq";
import Final from "./Final";
import Footer from "./Footer";
import MobileCtaBar from "./MobileCtaBar";
import DeskBar from "./DeskBar";
import DepthFX from "./DepthFX";
import LeadModal from "./LeadModal";
import { CTA, PHONE, WA_TEXT, WHATSAPP, type Variant } from "@/lib/content";

export default function Landing({ variant }: { variant: Variant }) {
  return (
    <>
      <a href="#main" className="skip">
        דילוג לתוכן
      </a>
      <main id="main">
        <Hero variant={variant} />
        <Statement />
        <Problem />
        <ProblemMust />
        <Guide />
        <Trust />
        <Steps />
        <Calc />
        <Late />
        <Faq />
        <Final />
      </main>
      <Footer />
      <DepthFX />
      <LeadModal />
      <DeskBar phone={PHONE} label="אשמח שתחזור אליי" />
      <MobileCtaBar phone={PHONE} whatsapp={WHATSAPP} waText={WA_TEXT} primary={{ href: "#final-form", label: CTA }} formId="final-form" />
    </>
  );
}
