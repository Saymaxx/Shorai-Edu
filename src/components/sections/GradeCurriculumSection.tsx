"use client";

import React, { useState } from "react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { GRADE_STAGES } from "@/data/shoraiData";
import {
  Sparkles,
  Compass,
  Hammer,
  Cpu,
  Trophy,
  CheckCircle2,
  ArrowRight,
  ChevronRight
} from "lucide-react";
import Link from "next/link";

const iconMap: Record<string, React.ElementType> = {
  Sparkles,
  Compass,
  Hammer,
  Cpu,
  Trophy,
};

export const GradeCurriculumSection: React.FC = () => {
  const [selectedStageId, setSelectedStageId] = useState<string>(GRADE_STAGES[0].id);

  const selectedStage =
    GRADE_STAGES.find((s) => s.id === selectedStageId) || GRADE_STAGES[0];

  const progressionFlow = [
    { label: "CURIOUS", desc: "Pre-Primary" },
    { label: "EXPLORE", desc: "Primary" },
    { label: "BUILD", desc: "Middle School" },
    { label: "APPLY", desc: "Secondary" },
    { label: "INNOVATE & LEAD", desc: "Senior Secondary" },
  ];

  return (
    <section className="py-24 relative overflow-hidden bg-shorai-dark border-t border-white/5">
      {/* Background glow */}
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-shorai-cyan/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badge="Grade-Wise Learning Journey"
          title="From Curious to Capable."
          highlightText="A Progressive Roadmap."
          subtitle="SHORAI's curriculum is mapped age-appropriately across all grade levels so students continuously build confidence, hardware fluency, and computational capability year after year."
        />

        {/* Capability Flow Diagram */}
        <div className="glass-panel p-6 rounded-2xl mb-12 border-white/10 max-w-4xl mx-auto">
          <div className="text-center text-xs font-mono font-bold uppercase text-shorai-cyan tracking-wider mb-4">
            Student Transformation Pathway
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-4">
            {progressionFlow.map((step, index) => (
              <React.Fragment key={step.label}>
                <div className="flex flex-col items-center text-center p-2 rounded-xl bg-white/5 border border-white/5 flex-1 min-w-[100px]">
                  <span className="font-mono text-xs font-extrabold text-white">{step.label}</span>
                  <span className="text-[10px] text-slate-400 mt-0.5">{step.desc}</span>
                </div>
                {index < progressionFlow.length - 1 && (
                  <ChevronRight className="w-4 h-4 text-shorai-cyan shrink-0 hidden sm:block" />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Grade Stage Interactive Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-3 max-w-4xl mx-auto mb-10">
          {GRADE_STAGES.map((stage) => {
            const Icon = iconMap[stage.iconName] || Sparkles;
            const isActive = stage.id === selectedStageId;

            return (
              <button
                key={stage.id}
                onClick={() => setSelectedStageId(stage.id)}
                className={`flex items-center gap-2.5 px-5 py-3 rounded-2xl text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                  isActive
                    ? "bg-gradient-to-r from-shorai-cyan via-shorai-blue to-shorai-purple text-white shadow-xl shadow-shorai-cyan/20 scale-105 border border-white/20"
                    : "glass-panel text-slate-300 hover:text-white hover:bg-white/10 border-white/10"
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? "text-white" : "text-shorai-cyan"}`} />
                <span>{stage.gradeRange}</span>
              </button>
            );
          })}
        </div>

        {/* Active Grade Stage Detailed View */}
        <div className="glass-panel rounded-3xl p-8 sm:p-12 border-white/10 hover:border-shorai-cyan/30 transition-all max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">

            {/* Left Stage Summary Card */}
            <div className="md:col-span-5 p-6 rounded-2xl bg-white/5 border border-white/10 space-y-4 text-center md:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-bold uppercase bg-shorai-cyan/15 text-shorai-cyan border border-shorai-cyan/30">
                <span>{selectedStage.stageName}</span>
              </div>

              <div className="space-y-1">
                <h3 className="text-2xl font-extrabold text-white">{selectedStage.gradeRange}</h3>
                <p className="text-xs font-semibold text-shorai-purple">{selectedStage.ageRange}</p>
              </div>

              <div className="p-4 rounded-xl bg-shorai-slate/80 border border-white/10">
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400 block mb-1">
                  Primary Outcome Target
                </span>
                <span className="text-sm font-bold text-shorai-cyan flex items-center justify-center md:justify-start gap-1.5">
                  <Trophy className="w-4 h-4 text-shorai-cyan" />
                  {selectedStage.outcome}
                </span>
              </div>

              <div className="text-[11px] text-slate-400 leading-relaxed">
                Structured to build age-appropriate cognitive skills, physical hardware safety, and collaborative teamwork.
              </div>
            </div>

            {/* Right Focus Points */}
            <div className="md:col-span-7 space-y-5">
              <div>
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-shorai-cyan">
                  Curriculum & Hands-on Focus
                </span>
                <h4 className="text-xl font-bold text-white mt-1">{selectedStage.focusTitle}</h4>
              </div>

              <div className="space-y-3">
                {selectedStage.focusPoints.map((point, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-white/5 border border-white/5">
                    <CheckCircle2 className="w-5 h-5 text-shorai-cyan shrink-0 mt-0.5" />
                    <span className="text-slate-200 text-xs sm:text-sm leading-relaxed">{point}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <span className="text-xs text-slate-400 font-mono">
                  Stage Outcome: {selectedStage.outcomeBadge}
                </span>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-shorai-cyan hover:underline"
                >
                  <span>Request Full Syllabus</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
