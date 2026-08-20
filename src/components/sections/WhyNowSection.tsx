"use client";

import React from "react";
import Image from "next/image";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { REALISTIC_INDIAN_IMAGES } from "@/data/shoraiImages";
import { AlertCircle, TrendingUp, Cpu, Award } from "lucide-react";

export const WhyNowSection: React.FC = () => {
  return (
    <section className="py-24 relative overflow-hidden bg-slate-50 border-t border-slate-200/80">
      {/* Background glow */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-purple-100/50 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badge="Urgency for Future Readiness"
          title="The World Is Changing"
          highlightText="Faster Than the Curriculum."
          subtitle="AI, robotics, and digital automation are reshaping global industries at unprecedented speed. Traditional rote instruction leaves students unprepared for an AI-driven workforce."
        />

        {/* Visual Showcase Card with Realistic Indian Image */}
        <div className="mt-8 mb-12 rounded-3xl overflow-hidden border border-slate-200/80 shadow-md bg-white grid grid-cols-1 lg:grid-cols-12 items-center">
          <div className="lg:col-span-5 relative h-64 lg:h-full min-h-[280px]">
            <Image
              src={REALISTIC_INDIAN_IMAGES.heroLab.url}
              alt={REALISTIC_INDIAN_IMAGES.heroLab.alt}
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent lg:hidden"></div>
            <div className="absolute bottom-3 left-4 right-4 text-xs font-semibold text-white bg-slate-900/70 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10 lg:hidden">
              {REALISTIC_INDIAN_IMAGES.heroLab.caption}
            </div>
          </div>

          <div className="lg:col-span-7 p-8 sm:p-10 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-bold uppercase bg-blue-100 text-blue-800 border border-blue-200">
              <span>National Context</span>
            </div>
            <h3 className="text-2xl font-extrabold text-slate-900 leading-snug">
              Indian Schools Need Integrated Practical Skills, Not Disconnected Vendor Workshops.
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              SHORAI bridges the gap between traditional board curricula and future industry demands by delivering a continuous, multi-grade learning roadmap with turnkey lab equipment, on-campus trainers, and AI progress tracking.
            </p>
          </div>
        </div>

        {/* Narrative & Animated Stats Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">

          {/* Main Storytelling Box */}
          <div className="lg:col-span-7 p-8 sm:p-10 rounded-3xl bg-white border border-slate-200/80 shadow-md flex flex-col justify-between hover:border-blue-300 transition-all">
            <div className="space-y-6">
              <div className="flex items-center gap-3 text-blue-600">
                <AlertCircle className="w-6 h-6 shrink-0" />
                <span className="font-mono text-xs font-bold uppercase tracking-wider">
                  The Institutional Challenge
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 leading-snug">
                Students need more than passive textbook lectures. They need structured innovation practice.
              </h3>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                As emerging technologies redefine every career path, schools face an urgent question: How do we equip students with practical problem-solving capabilities, technological confidence, and creative resilience before they step into higher education and industry?
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-200 text-xs font-medium text-slate-700">
                <div className="flex items-start gap-2.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0"></div>
                  <span>Practical application over memorization</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-purple-600 mt-1.5 shrink-0"></div>
                  <span>Real-world hardware & coding integration</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-indigo-600 mt-1.5 shrink-0"></div>
                  <span>Continuous teacher enablement & support</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-pink-600 mt-1.5 shrink-0"></div>
                  <span>Measurable student project portfolios</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
              <span>Solution: End-to-End Future Skills Partner</span>
              <span className="text-blue-600 font-bold font-mono">SHORAI Ecosystem</span>
            </div>
          </div>

          {/* Source-Supported Stats Grid */}
          <div className="lg:col-span-5 grid grid-cols-1 gap-6">

            <div className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:border-purple-300 transition-all flex items-start gap-5">
              <div className="p-3.5 rounded-2xl bg-purple-50 text-purple-700 border border-purple-200 shrink-0">
                <TrendingUp className="w-6 h-6" />
              </div>
              <div>
                <div className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-mono flex items-center gap-1">
                  <AnimatedCounter value={15} suffix="+" />
                  <span className="text-xs font-sans text-purple-600 font-semibold">Years</span>
                </div>
                <h4 className="text-sm font-bold text-slate-900 mt-1">Educational Excellence</h4>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  Backed by SEG Academy&apos;s deep institutional domain expertise in career development and academic skill alignment.
                </p>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:border-blue-300 transition-all flex items-start gap-5">
              <div className="p-3.5 rounded-2xl bg-blue-50 text-blue-700 border border-blue-200 shrink-0">
                <Cpu className="w-6 h-6" />
              </div>
              <div>
                <div className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-mono flex items-center gap-1">
                  <AnimatedCounter value={1000} suffix="+" />
                  <span className="text-xs font-sans text-blue-600 font-semibold">Learners</span>
                </div>
                <h4 className="text-sm font-bold text-slate-900 mt-1">Learners Impacted</h4>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  Empowered across group initiatives through practical, project-driven technological learning modules.
                </p>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:border-indigo-300 transition-all flex items-start gap-5">
              <div className="p-3.5 rounded-2xl bg-indigo-50 text-indigo-700 border border-indigo-200 shrink-0">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <div className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-mono flex items-center gap-1">
                  <AnimatedCounter value={50} suffix="+" />
                  <span className="text-xs font-sans text-indigo-600 font-semibold">Programmes</span>
                </div>
                <h4 className="text-sm font-bold text-slate-900 mt-1">Industry-Aligned Pathways</h4>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  Structured future-skill modules bridging classroom learning with real industry expectations.
                </p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
