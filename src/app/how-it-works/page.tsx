import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ImplementationRoadmapSection } from "@/components/sections/ImplementationRoadmapSection";

export const metadata = {
  title: "How It Works | 10-Step School Implementation Roadmap | SHORAI",
  description: "Learn how SHORAI collaborates with schools through a structured 10-step roadmap from Discovery Meeting to Lab Setup, Teacher Training, and Innovation Fests.",
};

export default function HowItWorksPage() {
  return (
    <main id="main-content" className="min-h-screen bg-shorai-dark text-white pt-20">
      <Navbar />
      <div className="py-12 bg-hero-pattern text-center px-4">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
          How It <span className="gradient-text-accent">Works</span>
        </h1>
        <p className="mt-4 text-lg text-slate-300 max-w-2xl mx-auto">
          Our 10-step structured implementation roadmap designed for frictionless school integration.
        </p>
      </div>
      <ImplementationRoadmapSection />
      <Footer />
    </main>
  );
}
