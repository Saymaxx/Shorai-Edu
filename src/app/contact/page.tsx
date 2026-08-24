import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { EnablersAndCredibilitySection } from "@/components/sections/EnablersAndCredibilitySection";

export const metadata = {
  title: "Book Discovery Meeting | Contact SHORAI Partner",
  description: "Connect with SHORAI / SEG Academy Pvt. Ltd. to book a no-obligation Discovery Meeting and build your school's future-ready ecosystem.",
};

export default function ContactPage() {
  return (
    <main id="main-content" className="min-h-screen bg-shorai-dark text-white pt-20">
      <Navbar />
      <div className="py-12 bg-hero-pattern text-center px-4">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
          Contact <span className="gradient-text-accent">SHORAI</span>
        </h1>
        <p className="mt-4 text-lg text-slate-300 max-w-2xl mx-auto">
          Start the conversation and schedule your school&apos;s free Discovery Meeting.
        </p>
      </div>
      <EnablersAndCredibilitySection />
      <Footer />
    </main>
  );
}
