"use client";

import React, { useState } from "react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { XCircle, CheckCircle2, ArrowRight, ShieldCheck, Zap } from "lucide-react";
import Link from "next/link";

export const TransformationSliderSection: React.FC = () => {
  const [sliderValue, setSliderValue] = useState<number>(50);

  const traditionalPoints = [
    "Isolated, one-off workshops without long-term continuity",
    "Generic textbook content unaligned with school timetables",
    "Occasional visiting trainers with variable availability",
    "Limited tracking of student progress or hands-on mastery",
    "Disconnected classroom activities with no parent visibility",
    "Hardware vendor approach selling static kits and moving on"
  ];

  const shoraiPoints = [
    "End-to-end multi-year school innovation & future-skills partner",
    "Structured, grade-wise progressive curriculum (Pre-Primary to 12)",
    "Dedicated on-campus expert trainers and faculty empowerment",
    "AI-powered LMS tracking real-time student skill analytics & reports",
    "Active parent engagement, live project demos, and exhibitions",
    "Turnkey Robotics & AI Innovation Lab infrastructure & hackathons"
  ];

  return (
    <section className="py-24 relative overflow-hidden bg-shorai-navy border-t border-white/5">
      {/* Background glow */}
      <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-shorai-magenta/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badge="Problem → Solution Matrix"
          title="Not a Vendor."
          highlightText="A Transformation Partner."
          subtitle="Compare traditional isolated robotics classes with SHORAI's integrated future-skills ecosystem. Use the transformation slider below to visualize the institutional upgrade."
        />

        {/* Transformation Control Slider */}
        <div className="glass-panel p-6 rounded-3xl max-w-2xl mx-auto mb-12 border-white/10 text-center">
          <div className="flex items-center justify-between text-xs font-mono font-bold uppercase tracking-wider mb-3">
            <span className="text-slate-400">Traditional Vendor</span>
            <span className="text-shorai-cyan flex items-center gap-1">
              <Zap className="w-3.5 h-3.5" />
              SHORAI Ecosystem
            </span>
          </div>

          <label htmlFor="transformation-slider" className="sr-only">
            Transformation comparison focus percentage
          </label>
          <input
            id="transformation-slider"
            type="range"
            min="0"
            max="100"
            value={sliderValue}
            onChange={(e) => setSliderValue(Number(e.target.value))}
            aria-label="Transformation comparison focus percentage"
            aria-valuenow={sliderValue}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuetext={`${sliderValue}% Transformation Focus`}
            className="w-full h-3 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-shorai-cyan focus-visible:ring-2 focus-visible:ring-shorai-cyan focus-visible:outline-none"
          />

          <div className="mt-3 flex items-center justify-between text-[11px] font-mono text-slate-400">
            <span>Drag slider or select view:</span>
            <span className="text-white font-bold">{sliderValue}% Transformation Focus</span>
          </div>

          <div className="mt-3 flex items-center justify-center gap-2">
            {[
              { label: "Traditional", value: 0 },
              { label: "50 / 50 Compare", value: 50 },
              { label: "SHORAI 360°", value: 100 },
            ].map((preset) => (
              <button
                key={preset.value}
                type="button"
                onClick={() => setSliderValue(preset.value)}
                className={`px-3 py-1 text-[10px] font-mono font-bold rounded-full border transition-all focus-visible:ring-2 focus-visible:ring-shorai-cyan focus-visible:outline-none ${
                  sliderValue === preset.value
                    ? "bg-shorai-cyan/20 text-shorai-cyan border-shorai-cyan/50"
                    : "bg-white/5 text-slate-400 border-white/10 hover:text-white hover:bg-white/10"
                }`}
                aria-pressed={sliderValue === preset.value}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        {/* Comparison Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">

          {/* Left Traditional Approach */}
          <div
            style={{ opacity: 0.4 + (100 - sliderValue) * 0.006 }}
            className="glass-panel p-8 sm:p-10 rounded-3xl border-red-500/20 transition-all duration-300 flex flex-col justify-between"
          >
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-red-500/15 text-red-400 border border-red-500/30">
                  <XCircle className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-red-400">
                    Traditional Vendor Approach
                  </span>
                  <h3 className="text-2xl font-bold text-white mt-0.5">Isolated Robotics & Kits</h3>
                </div>
              </div>

              <div className="space-y-3">
                {traditionalPoints.map((pt, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-3 rounded-xl bg-white/5 border border-white/5">
                    <XCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                    <span className="text-slate-300 text-xs sm:text-sm">{pt}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-white/10 text-xs text-slate-400 font-mono text-center">
              Result: High friction, low long-term institutional impact
            </div>
          </div>

          {/* Right SHORAI Ecosystem */}
          <div
            style={{ opacity: 0.4 + sliderValue * 0.006 }}
            className="glass-panel p-8 sm:p-10 rounded-3xl border-shorai-cyan/40 bg-gradient-to-b from-shorai-slate/90 to-shorai-dark/95 transition-all duration-300 shadow-2xl shadow-shorai-cyan/10 flex flex-col justify-between"
          >
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-shorai-cyan/20 text-shorai-cyan border border-shorai-cyan/40">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-shorai-cyan">
                    SHORAI Ecosystem Partner
                  </span>
                  <h3 className="text-2xl font-bold text-white mt-0.5">360° School Transformation</h3>
                </div>
              </div>

              <div className="space-y-3">
                {shoraiPoints.map((pt, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-3 rounded-xl bg-shorai-cyan/10 border border-shorai-cyan/20">
                    <CheckCircle2 className="w-4 h-4 text-shorai-cyan shrink-0 mt-0.5" />
                    <span className="text-white text-xs sm:text-sm font-medium">{pt}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between">
              <span className="text-xs text-shorai-cyan font-mono font-bold">
                Result: Future-Ready School Identity
              </span>
              <Link
                href="/partnerships"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-gradient-to-r from-shorai-cyan to-shorai-blue px-4 py-2 rounded-full hover:shadow-lg hover:shadow-shorai-cyan/20 transition-all"
              >
                <span>View Partnerships</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
