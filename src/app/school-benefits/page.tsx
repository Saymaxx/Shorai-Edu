import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SchoolBenefitsSection } from "@/components/sections/SchoolBenefitsSection";
import { TransformationSliderSection } from "@/components/sections/TransformationSliderSection";

export const metadata = {
  title: "School Benefits & Institutional Value | SHORAI Partner",
  description: "Measurable benefits for Students, Teachers, School Leadership, Parents, and Whole School Community with SHORAI's future-skills ecosystem.",
};

export default function SchoolBenefitsPage() {
  return (
    <main className="min-h-screen bg-shorai-dark text-white pt-20">
      <Navbar />
      <div className="py-12 bg-hero-pattern text-center px-4">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
          School <span className="gradient-text-accent">Benefits</span>
        </h1>
        <p className="mt-4 text-lg text-slate-300 max-w-2xl mx-auto">
          Tangible outcomes, stronger parent trust, and a differentiated school identity.
        </p>
      </div>
      <SchoolBenefitsSection />
      <TransformationSliderSection />
      <Footer />
    </main>
  );
}
