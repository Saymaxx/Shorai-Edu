"use client";

import React, { useState } from "react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { User, GraduationCap, Building2, Globe2, CheckCircle2, ArrowRight } from "lucide-react";
import Link from "next/link";

export const MeetShoraiSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"student" | "teacher" | "school" | "ecosystem">("student");

  const tabData = {
    student: {
      title: "Student Empowerment",
      subtitle: "From curious learners to capable problem solvers",
      icon: User,
      badge: "STUDENT LEVEL",
      color: "from-shorai-cyan to-shorai-blue",
      textColor: "text-shorai-cyan",
      borderColor: "border-shorai-cyan/40",
      points: [
        "Hands-on building with physical robotics kits, microcontrollers, and IoT sensors.",
        "Visual block coding expanding smoothly into real-world Python programming.",
        "AI literacy, computer vision, prompt logic, and ethical AI understanding.",
        "Team hackathons, project showcases, and competition opportunities."
      ]
    },
    teacher: {
      title: "Teacher Enablement",
      subtitle: "Empowering educators with confidence and AI tools",
      icon: GraduationCap,
      badge: "TEACHER LEVEL",
      color: "from-shorai-purple to-shorai-magenta",
      textColor: "text-shorai-purple",
      borderColor: "border-shorai-purple/40",
      points: [
        "Dedicated on-campus expert trainers supporting weekly classroom delivery.",
        "Termly professional development workshops & AI teaching tool orientation.",
        "Structured lesson plans, ready-to-use slide decks, and project workbooks.",
        "Teacher certification pathways and continuous academic support."
      ]
    },
    school: {
      title: "School Transformation",
      subtitle: "Institutional infrastructure and differentiated identity",
      icon: Building2,
      badge: "SCHOOL LEVEL",
      color: "from-shorai-blue to-shorai-purple",
      textColor: "text-shorai-blue",
      borderColor: "border-shorai-blue/40",
      points: [
        "Turnkey Robotics & AI Innovation Lab infrastructure deployment.",
        "Coordinated multi-grade future-skills roadmap mapped to academic timetables.",
        "AI-powered LMS dashboard tracking real-time student and class analytics.",
        "Enhanced school branding, parent trust, and regional innovation leadership."
      ]
    },
    ecosystem: {
      title: "Long-Term Ecosystem",
      subtitle: "One partner, end-to-end future readiness capabilities",
      icon: Globe2,
      badge: "ECOSYSTEM LEVEL",
      color: "from-shorai-cyan via-shorai-purple to-shorai-magenta",
      textColor: "text-shorai-cyan",
      borderColor: "border-shorai-cyan/40",
      points: [
        "12 interconnected future-skill domains in one seamless initiative.",
        "Annual School Innovation Fest and parent-engagement showcases.",
        "Career guidance, industry exposure, and capstone project mentorship.",
        "Continuous curriculum updates keeping pace with global technological shifts."
      ]
    }
  };

  const current = tabData[activeTab];

  return (
    <section className="py-24 relative overflow-hidden bg-shorai-navy border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badge="Brand Positioning"
          title="A Future-School Ecosystem,"
          highlightText="Not a Robotics Class."
          subtitle="SHORAI is not merely a robotics class, kit provider, or one-time workshop. It is a complete school innovation and future-skills partner connecting students, teachers, leadership, and community."
        />

        {/* Layered Ecosystem Selector Tabs */}
        <div role="tablist" aria-label="Ecosystem level selection" className="flex flex-wrap items-center justify-center gap-3 max-w-3xl mx-auto mb-12">
          {(["student", "teacher", "school", "ecosystem"] as const).map((key) => {
            const tab = tabData[key];
            const Icon = tab.icon;
            const isActive = activeTab === key;

            return (
              <button
                key={key}
                role="tab"
                aria-selected={isActive}
                aria-label={`Show ${tab.title}`}
                onClick={() => setActiveTab(key)}
                className={`flex items-center gap-2.5 px-5 py-3 rounded-2xl text-xs font-bold uppercase tracking-wider transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-shorai-cyan ${
                  isActive
                    ? `bg-gradient-to-r ${tab.color} text-white shadow-lg shadow-shorai-cyan/20 scale-105 border border-white/20`
                    : "glass-panel text-slate-300 hover:text-white hover:bg-white/10 border-white/10"
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? "text-white" : tab.textColor}`} />
                <span>{tab.badge}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Layer Visualization Box */}
        <div className="glass-panel rounded-3xl p-8 sm:p-12 border-white/10 hover:border-shorai-cyan/30 transition-all max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">

            {/* Visual Icon Badge */}
            <div className="md:col-span-4 flex flex-col items-center text-center p-6 rounded-2xl bg-white/5 border border-white/10">
              <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${current.color} p-0.5 shadow-xl shadow-shorai-cyan/10 mb-4`}>
                <div className="w-full h-full bg-shorai-dark rounded-[14px] flex items-center justify-center">
                  <current.icon className={`w-10 h-10 ${current.textColor}`} />
                </div>
              </div>
              <span className={`text-xs font-mono font-bold uppercase tracking-widest ${current.textColor}`}>
                {current.badge}
              </span>
              <h4 className="text-lg font-bold text-white mt-1">{current.title}</h4>
            </div>

            {/* Layer Detail Points */}
            <div className="md:col-span-8 space-y-4">
              <div className="border-b border-white/10 pb-4">
                <h3 className="text-2xl font-extrabold text-white">{current.title}</h3>
                <p className="text-sm text-slate-300 mt-1">{current.subtitle}</p>
              </div>

              <div className="space-y-3 pt-2">
                {current.points.map((point, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle2 className={`w-5 h-5 ${current.textColor} shrink-0 mt-0.5`} />
                    <span className="text-slate-200 text-sm leading-relaxed">{point}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4 flex items-center justify-between border-t border-white/10 text-xs">
                <span className="text-slate-400">Integrated into SHORAI 360° Architecture</span>
                <Link href="/ecosystem" className="text-shorai-cyan font-bold hover:underline flex items-center gap-1">
                  <span>Explore full model</span>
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
