import Image from "next/image";
import { FlowContactSection } from "@/components/flow/contact-section";
import { FlowVolumeSection } from "@/components/flow/volume-section";
import { FlowCareSection } from "@/components/flow/care-section";
import { FlowEquipmentSection } from "@/components/flow/equipment-section";
import { FlowExperienceSection } from "@/components/flow/experience-section";
import { FlowFooter } from "@/components/flow/footer";
import { flowDisplay, flowText } from "@/components/flow/fonts";
import { FlowHeroSection } from "@/components/flow/hero-section";
import { FlowLifeSection } from "@/components/flow/life-section";
import { FlowMethodSection } from "@/components/flow/method-section";
import { FlowReefSection } from "@/components/flow/reef-section";
import "@/components/flow/flow.css";

export default function FlowLanding() {
  return (
    <main className={`fl-page ${flowDisplay.variable} ${flowText.variable}`}>
      <FlowHeroSection />
      <FlowReefSection />
      <div className="fl-ocean">
        <FlowLifeSection />
        <FlowEquipmentSection />
        <FlowVolumeSection />
      </div>
      <FlowExperienceSection />
      <FlowMethodSection />
      <FlowCareSection />
      <div className="fl-closing">
        <Image src="/images/flow/anemone.webp" alt="" fill sizes="100vw" />
        <FlowContactSection />
        <FlowFooter />
      </div>
    </main>
  );
}
