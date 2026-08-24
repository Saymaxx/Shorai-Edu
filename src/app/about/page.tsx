import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MeetShoraiSection } from "@/components/sections/MeetShoraiSection";
import { WhyNowSection } from "@/components/sections/WhyNowSection";
import { EnablersAndCredibilitySection } from "@/components/sections/EnablersAndCredibilitySection";

export const metadata = {
  title: "About SHORAI | School Innovation & Future Skills Ecosystem",
  description: "Learn about SHORAI, an education innovation initiative of SEG Academy Pvt. Ltd., transforming schools with AI, Robotics, STEM, and Teacher Enablement.",
};

export default function AboutPage() {
  return (
    <main id="main-content" className="min-h-screen bg-shorai-dark text-white pt-20">
      <Navbar />
      <div className="py-12 bg-hero-pattern text-center px-4">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
          About <span className="gradient-text-accent">SHORAI</span>
        </h1>
        <p className="mt-4 text-lg text-slate-300 max-w-2xl mx-auto">
          School Innovation & Future Skills Partner • Subsidiary of SEG Academy Pvt. Ltd.
        </p>
      </div>
      <MeetShoraiSection />
      <WhyNowSection />
      <EnablersAndCredibilitySection />
      <Footer />
    </main>
  );
}
