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
    <main id="main-content" className="min-h-screen bg-slate-50 text-slate-900 pt-20">
      <Navbar />
      <div className="py-12 bg-gradient-to-b from-indigo-50 to-slate-50 text-center px-4 border-b border-slate-200">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
          School <span className="text-blue-600">Benefits</span>
        </h1>
        <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto font-medium">
          Tangible outcomes, stronger parent trust, and a differentiated school identity.
        </p>
      </div>
      <SchoolBenefitsSection />
      <TransformationSliderSection />
      <Footer />
    </main>
  );
}
