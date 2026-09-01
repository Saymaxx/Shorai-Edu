"use client";

import React, { useState } from "react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Award, TrendingUp, CheckCircle2, Bot, ArrowRight, UserCheck, Sparkles } from "lucide-react";
import Link from "next/link";

export const LmsPreviewSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"student" | "teacher" | "principal">("student");

  const skillData = [
    { name: "Robotics & Mechanics", progress: 88, color: "bg-shorai-cyan" },
    { name: "Python Programming", progress: 82, color: "bg-shorai-blue" },
    { name: "AI & Computer Vision", progress: 75, color: "bg-shorai-purple" },
    { name: "IoT & Smart Systems", progress: 90, color: "bg-shorai-magenta" },
    { name: "3D CAD Modeling", progress: 85, color: "bg-amber-400" },
  ];

  return (
    <section className="py-24 relative overflow-hidden bg-shorai-navy border-t border-white/5">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-shorai-cyan/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badge="Conceptual Product Interface"
          title="AI-Powered LMS Platform"
          highlightText="Real-Time Skill Analytics."
          subtitle="SHORAI integrates a dedicated AI-powered Learning Management System tracking student participation, project submissions, skill mastery radar, and automated performance reports."
        />

        {/* Dashboard Shell Mockup */}
        <div className="glass-panel rounded-3xl p-4 sm:p-8 border-white/10 shadow-2xl max-w-5xl mx-auto">

          {/* Top Bar Navigation Simulation */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-white/10 pb-4 mb-6">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
              <span className="font-mono text-xs font-bold text-slate-300 ml-2 flex items-center gap-1.5">
                <Bot className="w-4 h-4 text-shorai-cyan" />
                SHORAI AI LMS Portal v2026
              </span>
            </div>

            {/* Persona Switcher Tabs */}
            <div
              className="flex items-center gap-1.5 bg-white/5 p-1 rounded-full border border-white/10"
              role="tablist"
              aria-label="LMS Persona View Selection"
            >
              {(["student", "teacher", "principal"] as const).map((persona) => (
                <button
                  key={persona}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === persona}
                  onClick={() => setActiveTab(persona)}
                  className={`px-3 py-1 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-shorai-cyan ${
                    activeTab === persona
                      ? "bg-shorai-cyan text-shorai-dark font-extrabold"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {persona === "student" && "Student View"}
                  {persona === "teacher" && "Teacher Dashboard"}
                  {persona === "principal" && "Principal Analytics"}
                </button>
              ))}
            </div>
          </div>

          {/* Dashboard Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

            {/* Left Metrics & Charts Column */}
            <div className="lg:col-span-7 space-y-6">

              {/* Stat Quick Cards */}
              <div className="grid grid-cols-3 gap-3">
                <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 text-center">
                  <span className="text-[10px] font-mono text-slate-400 uppercase block">Active Projects</span>
                  <span className="text-xl font-extrabold text-white font-mono mt-1 block">12 Completed</span>
                </div>
                <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 text-center">
                  <span className="text-[10px] font-mono text-slate-400 uppercase block">Skill Mastery</span>
                  <span className="text-xl font-extrabold text-shorai-cyan font-mono mt-1 block">84% Avg</span>
                </div>
                <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 text-center">
                  <span className="text-[10px] font-mono text-slate-400 uppercase block">Certifications</span>
                  <span className="text-xl font-extrabold text-shorai-purple font-mono mt-1 block">3 Issued</span>
                </div>
              </div>

              {/* Skill Proficiency Radar Bars */}
              <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold uppercase text-slate-300 flex items-center gap-1.5">
                    <TrendingUp className="w-4 h-4 text-shorai-cyan" />
                    Future-Skill Domain Proficiency
                  </span>
                  <span className="text-[10px] font-mono text-shorai-cyan">Live Assessment Data</span>
                </div>

                <div className="space-y-3 pt-1">
                  {skillData.map((skill) => (
                    <div key={skill.name} className="space-y-1">
                      <div className="flex justify-between text-xs text-slate-300">
                        <span>{skill.name}</span>
                        <span className="font-mono font-bold text-white">{skill.progress}%</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                        <div
                          style={{ width: `${skill.progress}%` }}
                          className={`h-full rounded-full ${skill.color} transition-all duration-1000`}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Right Persona Feature Explanation */}
            <div className="lg:col-span-5 p-6 rounded-2xl bg-white/5 border border-white/10 space-y-5">

              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase text-shorai-cyan">
                  <Sparkles className="w-4 h-4" />
                  <span>
                    {activeTab === "student" && "Student Experience"}
                    {activeTab === "teacher" && "Faculty Management"}
                    {activeTab === "principal" && "School Leadership Intelligence"}
                  </span>
                </div>
                <Award className="w-4 h-4 text-shorai-purple" />
              </div>

              <div className="space-y-3">
                {activeTab === "student" && (
                  <>
                    <div className="flex items-start gap-2.5 text-xs text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-shorai-cyan shrink-0 mt-0.5" />
                      <span>Interactive step-by-step project workbooks & code sandboxes</span>
                    </div>
                    <div className="flex items-start gap-2.5 text-xs text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-shorai-cyan shrink-0 mt-0.5" />
                      <span>Gamified badge achievements and project portfolio build-up</span>
                    </div>
                    <div className="flex items-start gap-2.5 text-xs text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-shorai-cyan shrink-0 mt-0.5" />
                      <span>Automated code debugging hints & AI tutor assistance</span>
                    </div>
                  </>
                )}

                {activeTab === "teacher" && (
                  <>
                    <div className="flex items-start gap-2.5 text-xs text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-shorai-purple shrink-0 mt-0.5" />
                      <span>Classroom attendance, kit inventory checkouts & grading tools</span>
                    </div>
                    <div className="flex items-start gap-2.5 text-xs text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-shorai-purple shrink-0 mt-0.5" />
                      <span>Pre-loaded lesson slides, assessment rubrics & teacher notes</span>
                    </div>
                    <div className="flex items-start gap-2.5 text-xs text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-shorai-purple shrink-0 mt-0.5" />
                      <span>Individual student progress alerts for targeted co-mentorship</span>
                    </div>
                  </>
                )}

                {activeTab === "principal" && (
                  <>
                    <div className="flex items-start gap-2.5 text-xs text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-shorai-blue shrink-0 mt-0.5" />
                      <span>Grade-by-grade future-skill coverage & completion metrics</span>
                    </div>
                    <div className="flex items-start gap-2.5 text-xs text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-shorai-blue shrink-0 mt-0.5" />
                      <span>Automated term reports generated for parent communications</span>
                    </div>
                    <div className="flex items-start gap-2.5 text-xs text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-shorai-blue shrink-0 mt-0.5" />
                      <span>Competition readies & national hackathon entry tracking</span>
                    </div>
                  </>
                )}
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs">
                <span className="text-slate-400 flex items-center gap-1 font-mono">
                  <UserCheck className="w-3.5 h-3.5 text-shorai-cyan" />
                  Included in All Partnership Tracks
                </span>
                <Link
                  href="/contact"
                  className="text-shorai-cyan font-bold hover:underline flex items-center gap-1"
                >
                  <span>Request Live LMS Demo</span>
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
