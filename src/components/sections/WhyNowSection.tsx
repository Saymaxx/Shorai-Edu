"use client";

import React from "react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { AlertCircle, TrendingUp, Cpu, Award } from "lucide-react";

export const WhyNowSection: React.FC = () => {
  return (
    <section className="py-24 relative overflow-hidden bg-shorai-dark border-t border-white/5">
      {/* Background glow */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-shorai-purple/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badge="Urgency for Future Readiness"
          title="The World Is Changing"
          highlightText="Faster Than the Curriculum."
          subtitle="AI, robotics, and digital automation are reshaping global industries at unprecedented speed. Traditional rote instruction leaves students unprepared for an AI-driven workforce."
        />

        {/* Narrative & Animated Stats Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mt-12">

          {/* Main Storytelling Box */}
          <div className="lg:col-span-7 glass-panel p-8 sm:p-10 rounded-3xl flex flex-col justify-between border-white/10 hover:border-shorai-cyan/30 transition-all">
            <div className="space-y-6">
              <div className="flex items-center gap-3 text-shorai-cyan">
                <AlertCircle className="w-6 h-6 shrink-0" />
                <span className="font-mono text-xs font-bold uppercase tracking-wider">
                  The Institutional Challenge
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-white leading-snug">
                Students need more than passive textbook lectures. They need structured innovation practice.
              </h3>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                As emerging technologies redefine every career path, schools face an urgent question: How do we equip students with practical problem-solving capabilities, technological confidence, and creative resilience before they step into higher education and industry?
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-white/10 text-xs font-medium text-slate-200">
                <div className="flex items-start gap-2.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-shorai-cyan mt-1.5 shrink-0"></div>
                  <span>Practical application over memorization</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-shorai-purple mt-1.5 shrink-0"></div>
                  <span>Real-world hardware & coding integration</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-shorai-blue mt-1.5 shrink-0"></div>
                  <span>Continuous teacher enablement & support</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-shorai-magenta mt-1.5 shrink-0"></div>
                  <span>Measurable student project portfolios</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
              <span>Solution: End-to-End Future Skills Partner</span>
              <span className="text-shorai-cyan font-bold font-mono">SHORAI Ecosystem</span>
            </div>
          </div>

          {/* Source-Supported Stats Grid */}
          <div className="lg:col-span-5 grid grid-cols-1 gap-6">

            <div className="glass-panel p-6 rounded-2xl border-white/10 hover:border-shorai-purple/40 transition-all flex items-start gap-5">
              <div className="p-3.5 rounded-2xl bg-shorai-purple/15 text-shorai-purple border border-shorai-purple/30 shrink-0">
                <TrendingUp className="w-6 h-6" />
              </div>
              <div>
                <div className="text-3xl sm:text-4xl font-extrabold text-white font-mono flex items-center gap-1">
                  <AnimatedCounter value={15} suffix="+" />
                  <span className="text-xs font-sans text-shorai-purple font-semibold">Years</span>
                </div>
                <h4 className="text-sm font-bold text-slate-200 mt-1">Educational Excellence</h4>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                  Backed by SEG Academy&apos;s deep institutional domain expertise in career development and academic skill alignment.
                </p>
              </div>
            </div>

            <div className="glass-panel p-6 rounded-2xl border-white/10 hover:border-shorai-cyan/40 transition-all flex items-start gap-5">
              <div className="p-3.5 rounded-2xl bg-shorai-cyan/15 text-shorai-cyan border border-shorai-cyan/30 shrink-0">
                <Cpu className="w-6 h-6" />
              </div>
              <div>
                <div className="text-3xl sm:text-4xl font-extrabold text-white font-mono flex items-center gap-1">
                  <AnimatedCounter value={1000} suffix="+" />
                  <span className="text-xs font-sans text-shorai-cyan font-semibold">Learners</span>
                </div>
                <h4 className="text-sm font-bold text-slate-200 mt-1">Learners Impacted</h4>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                  Empowered across group initiatives through practical, project-driven technological learning modules.
                </p>
              </div>
            </div>

            <div className="glass-panel p-6 rounded-2xl border-white/10 hover:border-shorai-blue/40 transition-all flex items-start gap-5">
              <div className="p-3.5 rounded-2xl bg-shorai-blue/15 text-shorai-blue border border-shorai-blue/30 shrink-0">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <div className="text-3xl sm:text-4xl font-extrabold text-white font-mono flex items-center gap-1">
                  <AnimatedCounter value={50} suffix="+" />
                  <span className="text-xs font-sans text-shorai-blue font-semibold">Programmes</span>
                </div>
                <h4 className="text-sm font-bold text-slate-200 mt-1">Industry-Aligned Pathways</h4>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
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
