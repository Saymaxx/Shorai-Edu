"use client";

import React, { useState } from "react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Sparkles, ArrowRight, CheckCircle2, RotateCcw, HelpCircle } from "lucide-react";
import Link from "next/link";

interface RecommenderAnswers {
  grades?: string;
  hasLab?: string;
  daysNeeded?: string;
  objective?: string;
}

export const PartnershipRecommenderSection: React.FC = () => {
  const [step, setStep] = useState<number>(1);
  const [answers, setAnswers] = useState<RecommenderAnswers>({});

  const handleSelect = (key: keyof RecommenderAnswers, value: string) => {
    setAnswers((prev) => ({ ...prev, [key]: value }));
    setStep((prev) => prev + 1);
  };

  const resetWizard = () => {
    setAnswers({});
    setStep(1);
  };

  const getRecommendation = () => {
    if (
      answers.daysNeeded === "daily" ||
      answers.objective === "full-signature" ||
      answers.hasLab === "advanced"
    ) {
      return {
        track: "PINNACLE Track",
        badge: "RECOMMENDED SIGNATURE PATH",
        tagline: "Daily On-Campus Mentorship & Full SHORAI 360° Ecosystem",
        description:
          "Your school aims for premier institutional distinction with daily expert presence, drone tech, cybersecurity, AR/VR, and national competition mentoring.",
        recommendedModelId: "pinnacle",
      };
    } else if (
      answers.daysNeeded === "2days" ||
      answers.grades === "k12" ||
      answers.objective === "dedicated-lab"
    ) {
      return {
        track: "ASCEND Track",
        badge: "RECOMMENDED GROWTH PATH",
        tagline: "2 Days/Week On-Campus Trainers & Dedicated Robotics & AI Lab",
        description:
          "Our primary recommended starting option. Ideal for schools seeking comprehensive K-12 coverage, dedicated lab setup, teacher certification, and parent workshops.",
        recommendedModelId: "ascend",
      };
    } else {
      return {
        track: "SPARK Track",
        badge: "RECOMMENDED FOUNDATION PATH",
        tagline: "1 Day/Week On-Campus Trainer & Shared Robotics & Coding Lab",
        description:
          "Perfect foundation track for primary to middle school grades to introduce structured future skills, AI LMS tracking, and termly teacher workshops.",
        recommendedModelId: "spark",
      };
    }
  };

  const recommendation = getRecommendation();

  return (
    <section className="py-24 relative overflow-hidden bg-shorai-dark border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badge="Interactive Guidance Tool"
          title="Find Your SHORAI Path"
          highlightText="In 30 Seconds."
          subtitle="Answer 4 quick questions about your school's vision and infrastructure to receive an instant recommended partnership roadmap."
        />

        <div className="glass-panel rounded-3xl p-8 sm:p-12 border-white/10 max-w-3xl mx-auto relative overflow-hidden" aria-live="polite">

          {step <= 4 ? (
            <div className="space-y-8">

              {/* Step Progress Bar */}
              <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden" aria-hidden="true">
                <div
                  className="bg-gradient-to-r from-shorai-cyan via-shorai-blue to-shorai-purple h-full transition-all duration-300 ease-out"
                  style={{ width: `${(step / 4) * 100}%` }}
                />
              </div>

              {/* Progress Indicator */}
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2 font-mono text-xs font-bold text-shorai-cyan">
                  <Sparkles className="w-4 h-4" />
                  <span>Question {step} of 4</span>
                </div>
                <span className="text-xs text-slate-400 font-mono">
                  {step === 1 && "Grade Scope"}
                  {step === 2 && "Infrastructure"}
                  {step === 3 && "Trainer Support"}
                  {step === 4 && "Primary Objective"}
                </span>
              </div>

              {/* Question 1 */}
              {step === 1 && (
                <div className="space-y-6">
                  <h3 className="text-xl sm:text-2xl font-bold text-white">
                    1. What grade spectrum does your school serve?
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {[
                      { id: "primary-middle", label: "Grades 1 to 8", desc: "Primary & Middle" },
                      { id: "secondary", label: "Grades 6 to 10", desc: "Middle & Secondary" },
                      { id: "k12", label: "Complete K-12", desc: "Pre-Primary to Grade 12" },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        onClick={() => handleSelect("grades", opt.id)}
                        aria-label={`Select ${opt.label}: ${opt.desc}`}
                        className="p-5 rounded-2xl glass-panel border-white/10 hover:border-shorai-cyan/50 hover:bg-shorai-slate/80 text-left transition-all group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-shorai-cyan focus-visible:border-shorai-cyan"
                      >
                        <span className="text-sm font-bold text-white group-hover:text-shorai-cyan block">
                          {opt.label}
                        </span>
                        <span className="text-xs text-slate-400 mt-1 block">{opt.desc}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Question 2 */}
              {step === 2 && (
                <div className="space-y-6">
                  <h3 className="text-xl sm:text-2xl font-bold text-white">
                    2. Do you currently have a robotics or STEM lab space?
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {[
                      { id: "none", label: "Starting Fresh", desc: "No existing STEM lab setup" },
                      { id: "basic", label: "Basic Computer/STEM Room", desc: "Shared classroom space" },
                      { id: "advanced", label: "Dedicated Lab Space", desc: "Ready room allocated for lab" },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        onClick={() => handleSelect("hasLab", opt.id)}
                        aria-label={`Select ${opt.label}: ${opt.desc}`}
                        className="p-5 rounded-2xl glass-panel border-white/10 hover:border-shorai-cyan/50 hover:bg-shorai-slate/80 text-left transition-all group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-shorai-cyan focus-visible:border-shorai-cyan"
                      >
                        <span className="text-sm font-bold text-white group-hover:text-shorai-cyan block">
                          {opt.label}
                        </span>
                        <span className="text-xs text-slate-400 mt-1 block">{opt.desc}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Question 3 */}
              {step === 3 && (
                <div className="space-y-6">
                  <h3 className="text-xl sm:text-2xl font-bold text-white">
                    3. How many days of on-campus trainer support do you envision?
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {[
                      { id: "1day", label: "1 Day / Week", desc: "Weekly orientation focus" },
                      { id: "2days", label: "2 Days / Week", desc: "Deep co-teaching & labs" },
                      { id: "daily", label: "Daily Presence", desc: "Full-time resident mentor" },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        onClick={() => handleSelect("daysNeeded", opt.id)}
                        aria-label={`Select ${opt.label}: ${opt.desc}`}
                        className="p-5 rounded-2xl glass-panel border-white/10 hover:border-shorai-cyan/50 hover:bg-shorai-slate/80 text-left transition-all group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-shorai-cyan focus-visible:border-shorai-cyan"
                      >
                        <span className="text-sm font-bold text-white group-hover:text-shorai-cyan block">
                          {opt.label}
                        </span>
                        <span className="text-xs text-slate-400 mt-1 block">{opt.desc}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Question 4 */}
              {step === 4 && (
                <div className="space-y-6">
                  <h3 className="text-xl sm:text-2xl font-bold text-white">
                    4. What is your primary institutional objective?
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {[
                      { id: "foundation", label: "Introduce Future Skills", desc: "Gradual curriculum enhancement" },
                      { id: "dedicated-lab", label: "Build Innovation Culture", desc: "Dedicated Robotics & AI lab" },
                      { id: "full-signature", label: "Premier Regional Leadership", desc: "Full signature competition hub" },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        onClick={() => handleSelect("objective", opt.id)}
                        aria-label={`Select ${opt.label}: ${opt.desc}`}
                        className="p-5 rounded-2xl glass-panel border-white/10 hover:border-shorai-cyan/50 hover:bg-shorai-slate/80 text-left transition-all group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-shorai-cyan focus-visible:border-shorai-cyan"
                      >
                        <span className="text-sm font-bold text-white group-hover:text-shorai-cyan block">
                          {opt.label}
                        </span>
                        <span className="text-xs text-slate-400 mt-1 block">{opt.desc}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

            </div>
          ) : (
            /* Recommendation Outcome Display */
            <div className="space-y-6 animate-fadeIn">

              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-bold uppercase bg-shorai-cyan/15 text-shorai-cyan border border-shorai-cyan/30">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{recommendation.badge}</span>
                </div>

                <button
                  onClick={resetWizard}
                  aria-label="Retake questionnaire and restart wizard"
                  className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-shorai-cyan rounded-md px-2 py-1"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Retake Questionnaire</span>
                </button>
              </div>

              <div className="space-y-2">
                <h3 className="text-3xl font-extrabold text-white">{recommendation.track}</h3>
                <p className="text-sm font-semibold text-shorai-cyan">{recommendation.tagline}</p>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed pt-2">
                  {recommendation.description}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2 text-xs text-slate-300">
                <div className="flex items-center gap-2 font-bold text-white">
                  <HelpCircle className="w-4 h-4 text-shorai-purple" />
                  <span>Next Step for Your School:</span>
                </div>
                <p className="leading-relaxed">
                  Your school may have specific custom needs. In our no-obligation Discovery Meeting, we refine kit inventories, timetable allocation, and rollout schedules together.
                </p>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row items-center gap-4">
                <Link
                  href="/contact"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full font-bold text-xs text-white bg-gradient-to-r from-shorai-cyan via-shorai-blue to-shorai-purple shadow-lg shadow-shorai-cyan/20 hover:scale-105 transition-all"
                >
                  <span>Book Discovery Meeting for {recommendation.track}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  href="/partnerships"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full font-semibold text-xs text-slate-300 bg-white/5 hover:bg-white/10 border border-white/10"
                >
                  <span>Compare All 3 Tracks</span>
                </Link>
              </div>

            </div>
          )}

        </div>
      </div>
    </section>
  );
};
