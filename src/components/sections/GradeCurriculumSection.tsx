"use client";

import React, { useState } from "react";
import Image from "next/image";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { GRADE_STAGES } from "@/data/shoraiData";
import { REALISTIC_INDIAN_IMAGES, ShoraiImage } from "@/data/shoraiImages";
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

const stageImageMap: Record<string, ShoraiImage> = {
  "pre-primary": REALISTIC_INDIAN_IMAGES.prePrimaryPlay,
  "primary": REALISTIC_INDIAN_IMAGES.primaryCoding,
  "middle-school": REALISTIC_INDIAN_IMAGES.middleSchoolRobotics,
  "secondary": REALISTIC_INDIAN_IMAGES.secondaryAI,
  "senior-secondary": REALISTIC_INDIAN_IMAGES.seniorCapstone,
};

export const GradeCurriculumSection: React.FC = () => {
  const [selectedStageId, setSelectedStageId] = useState<string>(GRADE_STAGES[0].id);

  const selectedStage =
    GRADE_STAGES.find((s) => s.id === selectedStageId) || GRADE_STAGES[0];

  const currentStageImage = stageImageMap[selectedStage.id] || REALISTIC_INDIAN_IMAGES.heroLab;

  const progressionFlow = [
    { label: "CURIOUS", desc: "Pre-Primary" },
    { label: "EXPLORE", desc: "Primary" },
    { label: "BUILD", desc: "Middle School" },
    { label: "APPLY", desc: "Secondary" },
    { label: "INNOVATE & LEAD", desc: "Senior Secondary" },
  ];

  return (
    <section className="py-24 relative overflow-hidden bg-white border-t border-slate-200/80">
      {/* Background glow */}
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-blue-100/50 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badge="Grade-Wise Learning Journey"
          title="From Curious to Capable."
          highlightText="A Progressive Roadmap."
          subtitle="SHORAI's curriculum is mapped age-appropriately across all grade levels so students continuously build confidence, hardware fluency, and computational capability year after year."
        />

        {/* Capability Flow Diagram */}
        <div className="p-6 rounded-2xl mb-12 bg-slate-50 border border-slate-200/80 max-w-4xl mx-auto shadow-sm">
          <div className="text-center text-xs font-mono font-bold uppercase text-blue-600 tracking-wider mb-4">
            Student Transformation Pathway
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-4">
            {progressionFlow.map((step, index) => (
              <React.Fragment key={step.label}>
                <div className="flex flex-col items-center text-center p-2.5 rounded-xl bg-white border border-slate-200 flex-1 min-w-[100px] shadow-sm">
                  <span className="font-mono text-xs font-extrabold text-slate-900">{step.label}</span>
                  <span className="text-[10px] text-slate-500 mt-0.5">{step.desc}</span>
                </div>
                {index < progressionFlow.length - 1 && (
                  <ChevronRight className="w-4 h-4 text-blue-600 shrink-0 hidden sm:block" />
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
                    ? "bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white shadow-md shadow-blue-500/20 scale-105 border border-transparent"
                    : "bg-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-200 border border-slate-200/80"
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? "text-white" : "text-blue-600"}`} />
                <span>{stage.gradeRange}</span>
              </button>
            );
          })}
        </div>

        {/* Active Grade Stage Detailed View */}
        <div className="rounded-3xl p-8 sm:p-12 bg-slate-50 border border-slate-200/80 shadow-lg hover:border-blue-300 transition-all max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">

            {/* Left Stage Summary Card & Realistic Indian Image */}
            <div className="md:col-span-5 space-y-4 text-center md:text-left">
              <div className="relative h-48 sm:h-52 w-full rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
                <Image
                  src={currentStageImage.url}
                  alt={currentStageImage.alt}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent"></div>
                <div className="absolute bottom-2.5 left-3 right-3 text-[11px] font-semibold text-white bg-slate-900/70 backdrop-blur-md px-2.5 py-1 rounded border border-white/10">
                  {currentStageImage.caption}
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-slate-200 space-y-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-bold uppercase bg-blue-100 text-blue-800 border border-blue-200">
                  <span>{selectedStage.stageName}</span>
                </div>

                <div className="space-y-0.5">
                  <h3 className="text-xl font-extrabold text-slate-900">{selectedStage.gradeRange}</h3>
                  <p className="text-xs font-semibold text-purple-600">{selectedStage.ageRange}</p>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-500 block mb-1">
                    Primary Target Outcome
                  </span>
                  <span className="text-xs font-bold text-blue-600 flex items-center justify-center md:justify-start gap-1.5">
                    <Trophy className="w-4 h-4 text-blue-600" />
                    {selectedStage.outcome}
                  </span>
                </div>
              </div>
            </div>

            {/* Right Focus Points */}
            <div className="md:col-span-7 space-y-5">
              <div>
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-blue-600">
                  Curriculum & Hands-on Focus
                </span>
                <h4 className="text-xl font-bold text-slate-900 mt-1">{selectedStage.focusTitle}</h4>
              </div>

              <div className="space-y-3">
                {selectedStage.focusPoints.map((point, i) => (
                  <div key={i} className="flex items-start gap-3 p-3.5 rounded-xl bg-white border border-slate-200 shadow-sm">
                    <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                    <span className="text-slate-700 text-xs sm:text-sm leading-relaxed">{point}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
                <span className="text-xs text-slate-500 font-mono">
                  Stage Milestone: <span className="font-bold text-blue-600">{selectedStage.outcomeBadge}</span>
                </span>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:underline"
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
