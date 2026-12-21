import { StepFooter } from "@/components/step/footer";
import { StepAssessmentSection } from "@/components/step/assessment-section";
import { StepMaterialsSection } from "@/components/step/materials-section";
import { stepDisplay, stepText } from "@/components/step/fonts";
import { StepHeroSection } from "@/components/step/hero-section";
import { StepMarqueeSection } from "@/components/step/marquee-section";
import { StepPositioningSection } from "@/components/step/positioning-section";
import { StepStudioSection } from "@/components/step/studio-section";
import { StepTransformationSection } from "@/components/step/transformation-section";
import "@/components/step/step.css";

export default function StepLanding() {
  return (
    <main className={`st-page ${stepDisplay.variable} ${stepText.variable}`}>
      <StepHeroSection />
      <StepMarqueeSection />
      <StepPositioningSection />
      <StepMaterialsSection />
      <StepTransformationSection />
      <StepStudioSection />
      <StepAssessmentSection />
      <StepFooter />
    </main>
  );
}
