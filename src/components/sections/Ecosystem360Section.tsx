"use client";

import React, { useState } from "react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ECOSYSTEM_PILLARS } from "@/data/shoraiData";
import {
  BookOpen,
  Layers,
  LayoutDashboard,
  GraduationCap,
  Wrench,
  Award,
  TrendingUp,
  Users,
  Bot,
  Sparkles,
  ArrowRight
} from "lucide-react";
import Link from "next/link";

const iconMap: Record<string, React.ElementType> = {
  BookOpen,
  Layers,
  LayoutDashboard,
  GraduationCap,
  Wrench,
  Award,
  TrendingUp,
  Users,
};

export const Ecosystem360Section: React.FC = () => {
  const [activePillarId, setActivePillarId] = useState<string>(ECOSYSTEM_PILLARS[0].id);

  const activePillar =
    ECOSYSTEM_PILLARS.find((p) => p.id === activePillarId) || ECOSYSTEM_PILLARS[0];

  return (
    <section className="py-24 relative overflow-hidden bg-shorai-dark border-t border-white/5">
      {/* Glow backgrounds */}
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-shorai-cyan/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-shorai-purple/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badge="Signature 360° Architecture"
          title="SHORAI 360°"
          highlightText="Education Ecosystem"
          subtitle="One partner. End-to-end institutional capability. Click or hover any pillar around the central school transformation node to explore how every element connects."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mt-12">

          {/* Radial Hub Interaction Column */}
          <div className="lg:col-span-7 relative flex items-center justify-center min-h-[440px] sm:min-h-[500px]">

            {/* Center School Hub */}
            <div className="relative z-20 w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-gradient-to-br from-shorai-cyan via-shorai-blue to-shorai-purple p-1 shadow-2xl shadow-shorai-cyan/30 flex items-center justify-center text-center animate-pulse-slow">
              <div className="w-full h-full bg-shorai-dark rounded-full p-4 flex flex-col items-center justify-center">
                <Bot className="w-8 h-8 text-shorai-cyan mb-1" />
                <span className="text-[10px] font-mono font-bold uppercase text-shorai-cyan tracking-wider">
                  SCHOOL
                </span>
                <span className="text-xs sm:text-sm font-extrabold text-white leading-tight mt-0.5">
                  FUTURE-READY TRANSFORMATION
                </span>
              </div>
            </div>

            {/* Radial Nodes */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-[300px] h-[300px] sm:w-[380px] sm:h-[380px] rounded-full border border-dashed border-white/15 animate-spin-slow"></div>
            </div>

            {ECOSYSTEM_PILLARS.map((pillar, index) => {
              const total = ECOSYSTEM_PILLARS.length;
              const angle = (index / total) * 2 * Math.PI - Math.PI / 2;
              // Responsive radius distance
              const radiusPercent = 42; // percent from center
              const x = 50 + radiusPercent * Math.cos(angle);
              const y = 50 + radiusPercent * Math.sin(angle);

              const IconComponent = iconMap[pillar.iconName] || BookOpen;
              const isActive = pillar.id === activePillarId;

              return (
                <button
                  key={pillar.id}
                  onClick={() => setActivePillarId(pillar.id)}
                  onMouseEnter={() => setActivePillarId(pillar.id)}
                  aria-label={`Select ${pillar.title} pillar`}
                  style={{ left: `${x}%`, top: `${y}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 z-30 flex items-center gap-2 p-2 sm:p-2.5 rounded-2xl transition-all duration-300 ${
                    isActive
                      ? "bg-gradient-to-r from-shorai-cyan to-shorai-blue text-white shadow-xl shadow-shorai-cyan/40 scale-110 ring-2 ring-white/50"
                      : "glass-panel text-slate-300 hover:text-white hover:bg-white/15 border-white/15 hover:scale-105"
                  }`}
                >
                  <IconComponent className={`w-4 h-4 sm:w-5 sm:h-5 ${isActive ? "text-white" : "text-shorai-cyan"}`} />
                  <span className="hidden sm:inline text-[11px] font-bold font-mono uppercase tracking-wider whitespace-nowrap">
                    {pillar.title}
                  </span>
                </button>
              );
            })}

          </div>

          {/* Active Pillar Explanation Panel */}
          <div className="lg:col-span-5 glass-panel p-8 rounded-3xl border-white/10 hover:border-shorai-cyan/40 transition-all flex flex-col justify-between">
            <div className="space-y-6">

              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-2xl bg-shorai-cyan/15 text-shorai-cyan border border-shorai-cyan/30">
                    {React.createElement(iconMap[activePillar.iconName] || BookOpen, { className: "w-6 h-6" })}
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-shorai-cyan">
                      Pillar Insight
                    </span>
                    <h3 className="text-xl font-extrabold text-white">{activePillar.title}</h3>
                  </div>
                </div>
                <Sparkles className="w-5 h-5 text-shorai-purple" />
              </div>

              <p className="text-slate-300 text-sm leading-relaxed">
                {activePillar.fullDetail}
              </p>

              <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-xs text-slate-300 space-y-2">
                <div className="font-semibold text-white flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-shorai-cyan"></div>
                  <span>Institutional Impact:</span>
                </div>
                <p className="text-slate-400 leading-relaxed">
                  Eliminates fragmented vendor activities by bringing curriculum, lab equipment, teacher support, and progress analytics under one unified operational banner.
                </p>
              </div>

            </div>

            <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between">
              <span className="text-xs text-slate-400 font-mono">
                Pillar {ECOSYSTEM_PILLARS.findIndex(p => p.id === activePillar.id) + 1} of 8
              </span>
              <Link
                href="/ecosystem"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-shorai-cyan hover:underline"
              >
                <span>Full Ecosystem Roadmap</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
