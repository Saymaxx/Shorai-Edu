"use client";

import React, { useState } from "react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { PARTNERSHIP_MODELS } from "@/data/shoraiData";
import { CheckCircle2, Building2, Calendar, HelpCircle, ArrowRight } from "lucide-react";
import Link from "next/link";

export const PartnershipModelsSection: React.FC = () => {
  const [selectedTrack, setSelectedTrack] = useState<string>("ascend");

  return (
    <section className="py-24 relative overflow-hidden bg-shorai-navy border-t border-white/5">
      {/* Background glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-shorai-purple/10 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badge="Tailored Partnership Tracks"
          title="Flexible Implementation Tracks."
          highlightText="One Transformation Vision."
          subtitle="Select from three structured partnership tracks designed to match your school's current infrastructure, trainer requirements, and strategic goals."
        />

        {/* Partnership Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch mt-12">
          {PARTNERSHIP_MODELS.map((model) => {
            const isRecommended = model.isRecommended;
            const isSelected = selectedTrack === model.id;

            return (
              <div
                key={model.id}
                onClick={() => setSelectedTrack(model.id)}
                className={`glass-panel rounded-3xl p-8 cursor-pointer transition-all duration-300 relative flex flex-col justify-between ${
                  isRecommended
                    ? "border-shorai-cyan bg-gradient-to-b from-shorai-slate/95 to-shorai-dark/95 shadow-2xl shadow-shorai-cyan/20 ring-2 ring-shorai-cyan/40 scale-102 lg:-translate-y-2"
                    : isSelected
                    ? "border-shorai-purple bg-shorai-slate/80 shadow-xl"
                    : "border-white/10 hover:border-shorai-cyan/40 hover:bg-shorai-slate/60"
                }`}
              >
                {/* Recommended Badge */}
                {model.badge && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-[10px] font-mono font-extrabold tracking-widest uppercase bg-gradient-to-r from-shorai-cyan via-shorai-blue to-shorai-purple text-white shadow-lg border border-white/20">
                    {model.badge}
                  </div>
                )}

                <div className="space-y-6">
                  <div className="border-b border-white/10 pb-4 pt-2">
                    <span className="text-xs font-mono font-bold uppercase tracking-wider text-shorai-cyan">
                      Partnership Track
                    </span>
                    <h3 className="text-3xl font-extrabold text-white mt-1">{model.name}</h3>
                    <p className="text-xs text-slate-300 mt-2 leading-relaxed">{model.tagline}</p>
                  </div>

                  {/* Presence & Coverage Details */}
                  <div className="space-y-2.5 text-xs font-semibold">
                    <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white/5 border border-white/5 text-slate-200">
                      <Calendar className="w-4 h-4 text-shorai-cyan shrink-0" />
                      <span>{model.trainerPresence}</span>
                    </div>

                    <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white/5 border border-white/5 text-slate-200">
                      <Building2 className="w-4 h-4 text-shorai-purple shrink-0" />
                      <span>{model.gradeCoverage}</span>
                    </div>
                  </div>

                  {/* Included Features List */}
                  <div className="space-y-2.5">
                    <span className="text-[11px] font-mono font-bold uppercase text-slate-400 tracking-wider">
                      Included Capabilities:
                    </span>
                    {model.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-200">
                        <CheckCircle2 className="w-4 h-4 text-shorai-cyan shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-white/10 space-y-3">
                  <Link
                    href="/contact"
                    className={`w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-full font-bold text-xs transition-all ${
                      isRecommended
                        ? "text-white bg-gradient-to-r from-shorai-cyan via-shorai-blue to-shorai-purple shadow-lg shadow-shorai-cyan/25 hover:shadow-shorai-cyan/40"
                        : "text-slate-200 bg-white/10 hover:bg-white/20 hover:text-white"
                    }`}
                  >
                    <span>{model.ctaText}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>

                  <p className="text-[11px] text-slate-400 text-center font-mono">
                    Pricing & kit inventory finalized after Discovery Assessment
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Customized Rollout Note */}
        <div className="mt-12 glass-panel p-6 rounded-2xl max-w-3xl mx-auto border-white/10 text-center space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-shorai-cyan">
            <HelpCircle className="w-4 h-4" />
            <span>Need a Customized Rollout Plan?</span>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            Every school possesses unique starting points, timetable constraints, and existing facilities.
            During our initial Discovery Meeting, we design a customized roadmap suited specifically to your institution.
          </p>
        </div>

      </div>
    </section>
  );
};
