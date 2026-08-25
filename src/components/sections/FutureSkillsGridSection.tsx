"use client";

import React, { useState, useEffect } from "react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FUTURE_SKILL_DOMAINS, FutureSkillDomain } from "@/data/shoraiData";
import {
  Bot,
  BrainCircuit,
  Code2,
  Cpu,
  ShieldCheck,
  Plane,
  Wifi,
  Box,
  Glasses,
  Zap,
  Lightbulb,
  Rocket,
  X,
  CheckCircle2,
  ArrowRight,
  Sparkles
} from "lucide-react";
import Link from "next/link";

const iconMap: Record<string, React.ElementType> = {
  Bot,
  BrainCircuit,
  Code2,
  Cpu,
  ShieldCheck,
  Plane,
  Wifi,
  Box,
  Glasses,
  Zap,
  Lightbulb,
  Rocket,
};

export const FutureSkillsGridSection: React.FC = () => {
  const [selectedDomain, setSelectedDomain] = useState<FutureSkillDomain | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedDomain(null);
      }
    };
    if (selectedDomain) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedDomain]);

  return (
    <section className="py-24 relative overflow-hidden bg-shorai-navy border-t border-white/5">
      {/* Background glow */}
      <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-shorai-blue/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badge="12 Connected Skill Domains"
          title="12 Domains."
          highlightText="One Connected Ecosystem."
          subtitle="Explore the 12 core future-skill domains taught through SHORAI's hands-on, project-based curriculum. Click any domain card to view purpose, topics, and readiness contribution."
        />

        {/* 12 Domains Interactive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-12">
          {FUTURE_SKILL_DOMAINS.map((domain) => {
            const Icon = iconMap[domain.iconName] || Bot;
            const isSelected = selectedDomain?.id === domain.id;

            return (
              <div
                key={domain.id}
                onClick={() => setSelectedDomain(domain)}
                className={`glass-panel rounded-2xl p-6 cursor-pointer transition-all duration-300 relative group overflow-hidden border-white/10 ${
                  isSelected
                    ? "border-shorai-cyan bg-shorai-slate/90 ring-2 ring-shorai-cyan/50 -translate-y-1"
                    : "hover:border-shorai-cyan/50 hover:bg-shorai-slate/70 hover:-translate-y-1"
                }`}
              >
                {/* Subtle card top glow on hover */}
                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-shorai-cyan via-shorai-blue to-shorai-purple opacity-0 group-hover:opacity-100 transition-opacity"></div>

                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-xs font-extrabold text-shorai-cyan tracking-widest bg-shorai-cyan/10 px-2.5 py-1 rounded-md border border-shorai-cyan/20">
                    {domain.number}
                  </span>
                  <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                    {domain.tag}
                  </span>
                </div>

                <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 w-fit mb-4 group-hover:bg-shorai-cyan/15 group-hover:text-shorai-cyan transition-colors">
                  <Icon className="w-6 h-6 text-shorai-cyan" />
                </div>

                <h3 className="text-lg font-bold text-white group-hover:text-shorai-cyan transition-colors mb-2">
                  {domain.title}
                </h3>

                <p className="text-slate-300 text-xs leading-relaxed line-clamp-2">
                  {domain.shortDesc}
                </p>

                <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] font-semibold text-shorai-cyan group-hover:underline">
                  <span>Explore Details</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Domain Detail Modal */}
        {selectedDomain && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-shorai-dark/80 backdrop-blur-md animate-fadeIn"
            role="dialog"
            aria-modal="true"
            aria-labelledby={`domain-modal-title-${selectedDomain.id}`}
          >
            <div className="glass-panel max-w-2xl w-full rounded-3xl p-6 sm:p-8 border-white/20 relative shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto">

              <button
                onClick={() => setSelectedDomain(null)}
                className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-shorai-cyan"
                aria-label="Close details modal"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3 mb-4">
                <span className="font-mono text-sm font-extrabold text-shorai-cyan bg-shorai-cyan/10 px-3 py-1 rounded-lg border border-shorai-cyan/30">
                  {selectedDomain.number}
                </span>
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  {selectedDomain.tag}
                </span>
              </div>

              <div className="flex items-center gap-4 mb-6">
                <div className="p-4 rounded-2xl bg-gradient-to-br from-shorai-cyan/20 to-shorai-purple/20 border border-shorai-cyan/30 text-shorai-cyan">
                  {React.createElement(iconMap[selectedDomain.iconName] || Bot, { className: "w-8 h-8" })}
                </div>
                <div>
                  <h3 id={`domain-modal-title-${selectedDomain.id}`} className="text-2xl font-extrabold text-white">
                    {selectedDomain.title}
                  </h3>
                  <p className="text-xs text-slate-300 mt-1">{selectedDomain.shortDesc}</p>
                </div>
              </div>

              <div className="space-y-6 text-sm">

                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1">
                  <div className="text-xs font-bold uppercase text-shorai-cyan tracking-wider flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Educational Purpose</span>
                  </div>
                  <p className="text-slate-200 leading-relaxed">{selectedDomain.purpose}</p>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider mb-3">
                    What Students Explore & Build:
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {selectedDomain.whatStudentsExplore.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2 p-2.5 rounded-xl bg-white/5 border border-white/5">
                        <CheckCircle2 className="w-4 h-4 text-shorai-cyan shrink-0 mt-0.5" />
                        <span className="text-slate-200 text-xs">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-shorai-purple/10 border border-shorai-purple/20 space-y-1">
                  <div className="text-xs font-bold uppercase text-shorai-purple tracking-wider">
                    Future Readiness Contribution:
                  </div>
                  <p className="text-slate-200 text-xs leading-relaxed">
                    {selectedDomain.futureReadinessContribution}
                  </p>
                </div>

              </div>

              <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between">
                <button
                  onClick={() => setSelectedDomain(null)}
                  className="px-5 py-2.5 rounded-full text-xs font-semibold text-slate-300 bg-white/5 hover:bg-white/10 transition-colors"
                >
                  Close Domain
                </button>
                <Link
                  href="/contact"
                  className="px-6 py-2.5 rounded-full text-xs font-bold text-white bg-gradient-to-r from-shorai-cyan to-shorai-blue hover:shadow-lg hover:shadow-shorai-cyan/20 transition-all"
                >
                  Request Curriculum Details
                </Link>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
};
