"use client";

import React, { useState } from "react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { User, GraduationCap, Building, HeartHandshake, ShieldCheck, CheckCircle2, ArrowRight } from "lucide-react";
import Link from "next/link";

export const SchoolBenefitsSection: React.FC = () => {
  const [activeStakeholder, setActiveStakeholder] = useState<string>("students");

  const benefitsData = [
    {
      id: "students",
      label: "Students",
      icon: User,
      badge: "STUDENT BENEFITS",
      title: "Practical Exposure, Confidence & Future Skills",
      description: "Students move from passive content consumption to active physical creation and problem solving.",
      highlights: [
        "Hands-on project experience with real robotics hardware, coding, and microcontrollers",
        "Higher confidence in mathematical, scientific, and computational reasoning",
        "Early awareness of emerging technologies and future STEM career opportunities",
        "Teamwork, public presentation, and innovation showcase opportunities"
      ]
    },
    {
      id: "teachers",
      label: "Teachers",
      icon: GraduationCap,
      badge: "TEACHER BENEFITS",
      title: "Better Tools, Structured Support & AI Empowerment",
      description: "Educators receive on-campus mentorship and continuous professional development.",
      highlights: [
        "Structured lesson plans, ready-to-use slides, and project workbooks",
        "Continuous on-campus trainer co-facilitation during weekly timetable slots",
        "AI tool enablement to streamline classroom delivery and student evaluation",
        "Professional development certification and tech empowerment"
      ]
    },
    {
      id: "leadership",
      label: "School Leadership",
      icon: Building,
      badge: "LEADERSHIP BENEFITS",
      title: "Coordinated Future-Skills Roadmap",
      description: "Principals and management get one unified transformation partner instead of vendor fragmentation.",
      highlights: [
        "Clear multi-grade future-skills roadmap mapped directly to school schedule",
        "Turnkey lab setup without administrative overhead or hidden software costs",
        "Real-time LMS dashboard insights into overall student participation and skill mastery",
        "Stronger competitive positioning and future-ready academic reputation"
      ]
    },
    {
      id: "parents",
      label: "Parents",
      icon: HeartHandshake,
      badge: "PARENT BENEFITS",
      title: "Visible Evidence of Practical Learning",
      description: "Parents see direct proof of their child's practical skill growth through tangible projects.",
      highlights: [
        "Termly parent-engagement workshops and live student project exhibitions",
        "Visible evidence of real working robots, code, and 3D designs built by their child",
        "Assurance that school tuition equips their child for future university and career demands",
        "Regular automated progress reports accessible through the AI LMS portal"
      ]
    },
    {
      id: "school",
      label: "Whole School",
      icon: ShieldCheck,
      badge: "INSTITUTIONAL IMPACT",
      title: "Differentiated Innovation Culture",
      description: "Transforms the school into a recognized regional hub for STEM, AI, and robotics innovation.",
      highlights: [
        "Differentiated institutional branding that attracts forward-thinking families",
        "Higher student engagement and enthusiasm for STEM disciplines",
        "Mentorship for regional, national, and international competitions",
        "Sustainable multi-year innovation ecosystem growing year after year"
      ]
    }
  ];

  const current = benefitsData.find((b) => b.id === activeStakeholder) || benefitsData[0];

  return (
    <section className="py-24 relative overflow-hidden bg-shorai-dark border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badge="Measurable Value & Benefits"
          title="What Does Your School"
          highlightText="Actually Gain?"
          subtitle="Explore the tangible, multi-dimensional benefits SHORAI delivers across every stakeholder group in your school community."
        />

        {/* Stakeholder Selector Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-3 max-w-4xl mx-auto mb-12">
          {benefitsData.map((stakeholder) => {
            const Icon = stakeholder.icon;
            const isActive = activeStakeholder === stakeholder.id;

            return (
              <button
                key={stakeholder.id}
                onClick={() => setActiveStakeholder(stakeholder.id)}
                className={`flex items-center gap-2.5 px-5 py-3 rounded-2xl text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                  isActive
                    ? "bg-gradient-to-r from-shorai-cyan via-shorai-blue to-shorai-purple text-white shadow-xl shadow-shorai-cyan/20 scale-105 border border-white/20"
                    : "glass-panel text-slate-300 hover:text-white hover:bg-white/10 border-white/10"
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? "text-white" : "text-shorai-cyan"}`} />
                <span>{stakeholder.label}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Stakeholder Detail Box */}
        <div className="glass-panel rounded-3xl p-8 sm:p-12 border-white/10 hover:border-shorai-cyan/30 transition-all max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">

            <div className="md:col-span-5 p-6 rounded-2xl bg-white/5 border border-white/10 space-y-4">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-shorai-cyan bg-shorai-cyan/10 px-3 py-1 rounded-full border border-shorai-cyan/20">
                {current.badge}
              </span>

              <h3 className="text-2xl font-extrabold text-white">{current.title}</h3>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">{current.description}</p>

              <div className="pt-2 text-xs text-shorai-cyan font-mono font-semibold">
                Core Focus: Continuous Measurable Progress
              </div>
            </div>

            <div className="md:col-span-7 space-y-3">
              <h4 className="text-xs font-mono font-bold uppercase text-slate-400 tracking-wider mb-2">
                Key Deliverables & Outcomes:
              </h4>

              {current.highlights.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3.5 rounded-xl bg-white/5 border border-white/5">
                  <CheckCircle2 className="w-5 h-5 text-shorai-cyan shrink-0 mt-0.5" />
                  <span className="text-slate-200 text-xs sm:text-sm leading-relaxed">{item}</span>
                </div>
              ))}

              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <span className="text-xs text-slate-400">Tailored to your school size & vision</span>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-shorai-cyan hover:underline"
                >
                  <span>Discuss School Goals</span>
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
