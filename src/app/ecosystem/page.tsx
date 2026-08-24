import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Ecosystem360Section } from "@/components/sections/Ecosystem360Section";
import { LmsPreviewSection } from "@/components/sections/LmsPreviewSection";

export const metadata = {
  title: "SHORAI 360° Ecosystem | Complete School Transformation",
  description: "Explore SHORAI's 360° Education Ecosystem: Curriculum, Innovation Labs, AI LMS, Teacher Empowerment, Project Learning, Competitions, Career Guidance, and Parent Engagement.",
};

export default function EcosystemPage() {
  return (
    <main id="main-content" className="min-h-screen bg-shorai-dark text-white pt-20">
      <Navbar />
      <div className="py-12 bg-hero-pattern text-center px-4">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
          SHORAI <span className="gradient-text-accent">360° Ecosystem</span>
        </h1>
        <p className="mt-4 text-lg text-slate-300 max-w-2xl mx-auto">
          One coordinated partner delivering end-to-end institutional capabilities.
        </p>
      </div>
      <Ecosystem360Section />
      <LmsPreviewSection />
      <Footer />
    </main>
  );
}
