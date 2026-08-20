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
    <main className="min-h-screen bg-shorai-dark text-white pt-20">
      <Navbar />
      <div className="py-12 bg-hero-pattern text-center px-4">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
          Partnership <span className="gradient-text-accent">Tracks</span>
        </h1>
        <p className="mt-4 text-lg text-slate-300 max-w-2xl mx-auto">
          Flexible implementation models matched to your school&apos;s infrastructure and vision.
        </p>
      </div>
      <PartnershipModelsSection />
      <PartnershipRecommenderSection />
      <Footer />
    </main>
  );
}
