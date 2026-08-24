import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { GradeCurriculumSection } from "@/components/sections/GradeCurriculumSection";

export const metadata = {
  title: "Grade-Wise Curriculum Journey | Pre-Primary to Grade 12 | SHORAI",
  description: "Explore SHORAI's progressive curriculum mapped from Nursery to Grade 12: Curious → Explore → Build → Apply → Innovate & Lead.",
};

export default function LearningJourneyPage() {
  return (
    <main id="main-content" className="min-h-screen bg-slate-50 text-slate-900 pt-20">
      <Navbar />
      <div className="py-12 bg-gradient-to-b from-indigo-50 to-slate-50 text-center px-4 border-b border-slate-200">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
          Grade-Wise <span className="text-blue-600">Learning Journey</span>
        </h1>
        <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto font-medium">
          From curious young builders to capable tech leaders and innovators.
        </p>
      </div>
      <GradeCurriculumSection />
      <Footer />
    </main>
  );
}
