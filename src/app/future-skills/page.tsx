import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FutureSkillsGridSection } from "@/components/sections/FutureSkillsGridSection";

export const metadata = {
  title: "12 Future-Skill Domains | SHORAI Innovation",
  description: "Discover the 12 connected future-skill domains taught through SHORAI: Robotics, AI, Coding, STEM, Cyber Security, Drone Tech, IoT, 3D Printing, AR/VR, Electronics, Design Thinking, and Entrepreneurship.",
};

export default function FutureSkillsPage() {
  return (
    <main id="main-content" className="min-h-screen bg-shorai-dark text-white pt-20">
      <Navbar />
      <div className="py-12 bg-hero-pattern text-center px-4">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
          12 Future-Skill <span className="gradient-text-accent">Domains</span>
        </h1>
        <p className="mt-4 text-lg text-slate-300 max-w-2xl mx-auto">
          Interconnected technology disciplines transforming students into confident creators.
        </p>
      </div>
      <FutureSkillsGridSection />
      <Footer />
    </main>
  );
}
