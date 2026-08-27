import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { WhyNowSection } from "@/components/sections/WhyNowSection";
import { MeetShoraiSection } from "@/components/sections/MeetShoraiSection";
import { Ecosystem360Section } from "@/components/sections/Ecosystem360Section";
import { FutureSkillsGridSection } from "@/components/sections/FutureSkillsGridSection";
import { GradeCurriculumSection } from "@/components/sections/GradeCurriculumSection";
import { TransformationSliderSection } from "@/components/sections/TransformationSliderSection";
import { SchoolBenefitsSection } from "@/components/sections/SchoolBenefitsSection";
import { ImplementationRoadmapSection } from "@/components/sections/ImplementationRoadmapSection";
import { PartnershipModelsSection } from "@/components/sections/PartnershipModelsSection";
import { PartnershipRecommenderSection } from "@/components/sections/PartnershipRecommenderSection";
import { LmsPreviewSection } from "@/components/sections/LmsPreviewSection";
import { EnablersAndCredibilitySection } from "@/components/sections/EnablersAndCredibilitySection";

export default function Home() {
  return (
    <main id="main-content" tabIndex={-1} className="min-h-screen bg-shorai-dark text-white selection:bg-shorai-cyan selection:text-shorai-dark outline-none">
      <Navbar />
      <HeroSection />
      <WhyNowSection />
      <MeetShoraiSection />
      <Ecosystem360Section />
      <FutureSkillsGridSection />
      <GradeCurriculumSection />
      <TransformationSliderSection />
      <SchoolBenefitsSection />
      <ImplementationRoadmapSection />
      <PartnershipModelsSection />
      <PartnershipRecommenderSection />
      <LmsPreviewSection />
      <EnablersAndCredibilitySection />
      <Footer />
    </main>
  );
}
