import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PartnershipModelsSection } from "@/components/sections/PartnershipModelsSection";
import { PartnershipRecommenderSection } from "@/components/sections/PartnershipRecommenderSection";

export const metadata = {
  title: "School Partnership Tracks | Spark, Ascend & Pinnacle | SHORAI",
  description: "Explore SHORAI's three partnership tracks: Spark, Ascend (Recommended), and Pinnacle. Find the right future-skills roadmap for your school.",
};

export default function PartnershipsPage() {
  return (
    <main id="main-content" className="min-h-screen bg-slate-50 text-slate-900 pt-20">
      <Navbar />
      <div className="py-12 bg-gradient-to-b from-indigo-50 to-slate-50 text-center px-4 border-b border-slate-200">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
          Partnership <span className="text-blue-600">Tracks</span>
        </h1>
        <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto font-medium">
          Flexible implementation models matched to your school&apos;s infrastructure and vision.
        </p>
      </div>
      <PartnershipModelsSection />
      <PartnershipRecommenderSection />
      <Footer />
    </main>
  );
}
