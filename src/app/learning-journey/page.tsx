import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { GradeCurriculumSection } from "@/components/sections/GradeCurriculumSection";

export const metadata = {
  title: "Grade-Wise Curriculum Journey | Pre-Primary to Grade 12 | SHORAI",
  description: "Explore SHORAI's progressive curriculum mapped from Nursery to Grade 12: Curious → Explore → Build → Apply → Innovate & Lead.",
};

export default function LearningJourneyPage() {
  return (
    <main className="min-h-screen bg-shorai-dark text-white pt-20">
      <Navbar />
      <div className="py-12 bg-hero-pattern text-center px-4">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
          Grade-Wise <span className="gradient-text-accent">Learning Journey</span>
        </h1>
        <p className="mt-4 text-lg text-slate-300 max-w-2xl mx-auto">
          From curious young builders to capable tech leaders and innovators.
        </p>
      </div>
      <GradeCurriculumSection />
      <Footer />
    </main>
  );
}
