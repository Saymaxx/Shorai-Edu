"use client";

import React, { useState } from "react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { IMPLEMENTATION_ROADMAP } from "@/data/shoraiData";
import { CheckCircle2, ChevronRight, UserCheck, ArrowRight } from "lucide-react";
import Link from "next/link";

export const ImplementationRoadmapSection: React.FC = () => {
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);

  const currentStep = IMPLEMENTATION_ROADMAP[activeStepIndex];

  return (
    <section className="py-24 relative overflow-hidden bg-shorai-dark border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badge="10-Step Implementation Roadmap"
          title="From Initial Discovery"
          highlightText="To Annual Innovation Fest."
          subtitle="A clear, structured 10-step implementation process designed to integrate seamlessly into your school's calendar without burdening faculty or administration."
        />

        {/* Horizontal Step Navigation Bar */}
        <div className="glass-panel p-4 rounded-2xl mb-10 border-white/10 overflow-x-auto no-scrollbar">
          <div role="tablist" aria-label="Implementation roadmap steps" className="flex items-center min-w-[700px] justify-between gap-2">
            {IMPLEMENTATION_ROADMAP.map((step, index) => {
              const isActive = index === activeStepIndex;
              const isPast = index < activeStepIndex;

              return (
                <button
                  key={step.stepNumber}
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Step ${step.stepNumber}: ${step.title}`}
                  onClick={() => setActiveStepIndex(index)}
                  className={`flex flex-col items-center p-2.5 rounded-xl transition-all duration-200 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-shorai-cyan ${
                    isActive
                      ? "bg-shorai-cyan/20 border border-shorai-cyan/50 text-white shadow-lg shadow-shorai-cyan/10"
                      : isPast
                      ? "bg-white/5 text-shorai-cyan hover:bg-white/10"
                      : "text-slate-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  <span className="font-mono text-xs font-extrabold">{step.stepNumber}</span>
                  <span className="text-[10px] font-medium mt-1 truncate max-w-[80px]">
                    {step.title.split(" ")[0]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Step Detail Panel */}
        <div className="glass-panel rounded-3xl p-8 sm:p-12 border-white/10 hover:border-shorai-cyan/30 transition-all max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">

            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-3">
                <span className="font-mono text-2xl font-extrabold text-shorai-cyan bg-shorai-cyan/15 px-4 py-2 rounded-2xl border border-shorai-cyan/30">
                  {currentStep.stepNumber}
                </span>
                <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest">
                  Implementation Step
                </span>
              </div>

              <h3 className="text-2xl font-extrabold text-white">{currentStep.title}</h3>
              <p className="text-slate-300 text-sm leading-relaxed">{currentStep.description}</p>

              <div className="pt-2 flex items-center gap-2 text-xs text-shorai-cyan font-mono">
                <UserCheck className="w-4 h-4" />
                <span>SHORAI Managed Step</span>
              </div>
            </div>

            <div className="md:col-span-7 space-y-4">
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1.5">
                <span className="text-[11px] font-mono font-bold uppercase text-shorai-purple tracking-wider flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>School Involvement Required:</span>
                </span>
                <p className="text-slate-200 text-xs sm:text-sm leading-relaxed">
                  {currentStep.schoolInvolvement}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-shorai-cyan/10 border border-shorai-cyan/20 space-y-1.5">
                <span className="text-[11px] font-mono font-bold uppercase text-shorai-cyan tracking-wider flex items-center gap-1.5">
                  <ChevronRight className="w-4 h-4" />
                  <span>Transition to Next Milestone:</span>
                </span>
                <p className="text-slate-200 text-xs sm:text-sm leading-relaxed">
                  {currentStep.transitionNext}
                </p>
              </div>

              <div className="pt-4 flex items-center justify-between border-t border-white/10">
                <button
                  disabled={activeStepIndex === 0}
                  aria-label="Go to previous step"
                  onClick={() => setActiveStepIndex((prev) => Math.max(0, prev - 1))}
                  className="px-4 py-2 rounded-full text-xs font-semibold text-slate-300 bg-white/5 hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-shorai-cyan"
                >
                  ← Previous Step
                </button>

                <span className="text-xs text-slate-400 font-mono">
                  Step {activeStepIndex + 1} of 10
                </span>

                <button
                  disabled={activeStepIndex === IMPLEMENTATION_ROADMAP.length - 1}
                  aria-label="Go to next step"
                  onClick={() => setActiveStepIndex((prev) => Math.min(IMPLEMENTATION_ROADMAP.length - 1, prev + 1))}
                  className="px-4 py-2 rounded-full text-xs font-bold text-white bg-shorai-cyan/20 hover:bg-shorai-cyan/30 disabled:opacity-30 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-shorai-cyan"
                >
                  Next Step →
                </button>
              </div>
            </div>

          </div>
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-bold text-sm text-white bg-gradient-to-r from-shorai-cyan via-shorai-blue to-shorai-purple shadow-xl hover:scale-105 transition-all"
          >
            <span>Start Step 01: Book Discovery Meeting</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </section>
  );
};
