"use client";

import React, { useState } from "react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SEG_ACADEMY_CREDIBILITY, FOUNDING_TEAM } from "@/data/shoraiData";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { GraduationCap, Users, HeartHandshake, CheckCircle2, Sparkles, Send } from "lucide-react";

export const EnablersAndCredibilitySection: React.FC = () => {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    schoolName: "",
    contactPerson: "",
    designation: "",
    phone: "",
    email: "",
    city: "",
    numberOfStudents: "",
    gradesOffered: "",
    currentLabSetup: "",
    interestedAreas: "",
    message: "",
    consent: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.consent) return;
    setFormSubmitted(true);
  };

  return (
    <div className="space-y-24">

      {/* Teacher Enablement & Parent Engagement Grid */}
      <section className="py-20 relative bg-shorai-dark border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <SectionHeader
            badge="Whole-Community Ecosystem"
            title="Teachers Empowered."
            highlightText="Parents Engaged."
            subtitle="SHORAI creates an ecosystem where educators receive continuous support and parents witness tangible proof of their child's practical growth."
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-12">

            {/* Teacher Enablement Box */}
            <div className="glass-panel p-8 rounded-3xl border-white/10 hover:border-shorai-purple/40 transition-all space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-3.5 rounded-2xl bg-shorai-purple/20 text-shorai-purple border border-shorai-purple/30">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-shorai-purple">
                    Faculty Development
                  </span>
                  <h3 className="text-2xl font-bold text-white">Teacher Enablement</h3>
                </div>
              </div>

              <blockquote className="text-sm italic text-shorai-cyan border-l-2 border-shorai-cyan pl-4">
                &ldquo;Future-ready classrooms need future-ready educators.&rdquo;
              </blockquote>

              <div className="space-y-3">
                {[
                  "On-campus expert trainers supporting weekly classroom delivery",
                  "Termly professional development workshops and AI tool orientation",
                  "Structured lesson plans, project workbooks, and digital slide decks",
                  "Continuous academic support and teacher certification pathways"
                ].map((pt, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-shorai-purple shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Parent Engagement Box */}
            <div className="glass-panel p-8 rounded-3xl border-white/10 hover:border-shorai-cyan/40 transition-all space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-3.5 rounded-2xl bg-shorai-cyan/20 text-shorai-cyan border border-shorai-cyan/30">
                  <HeartHandshake className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-shorai-cyan">
                    Community Involvement
                  </span>
                  <h3 className="text-2xl font-bold text-white">Parent Engagement</h3>
                </div>
              </div>

              <blockquote className="text-sm italic text-shorai-purple border-l-2 border-shorai-purple pl-4">
                &ldquo;Parents shouldn&apos;t just hear that their child is learning technology. They should see what their child is building.&rdquo;
              </blockquote>

              <div className="space-y-3">
                {[
                  "Awareness sessions demystifying future technologies for families",
                  "Live student project exhibitions and annual School Innovation Fests",
                  "Termly parent updates and live working demonstration showcases",
                  "Visible evidence of practical problem solving, robotics, and coding skills"
                ].map((pt, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-shorai-cyan shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SEG Academy Credibility & Founding Team */}
      <section className="py-20 relative bg-shorai-navy border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <SectionHeader
            badge="Institutional Credibility"
            title="Backed by SEG Academy."
            highlightText="15+ Years of Educational Excellence."
            subtitle="SHORAI is an education innovation subsidiary of SEG Academy Pvt. Ltd., bringing deep domain expertise, proven academic standards, and multi-year institutional stability."
          />

          {/* Source-Supported Stats Counter Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {SEG_ACADEMY_CREDIBILITY.stats.map((stat, idx) => (
              <div key={idx} className="glass-panel p-8 rounded-3xl border-white/10 text-center space-y-2 hover:border-shorai-cyan/40 transition-all">
                <div className="text-4xl sm:text-5xl font-extrabold text-white font-mono">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <h4 className="text-base font-bold text-shorai-cyan mt-2">{stat.label}</h4>
                <p className="text-xs text-slate-300 leading-relaxed">{stat.description}</p>
              </div>
            ))}
          </div>

          {/* Leadership Team Context */}
          <div className="mt-12 glass-panel p-8 rounded-3xl border-white/10 max-w-3xl mx-auto text-center space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-bold uppercase bg-shorai-purple/20 text-shorai-purple border border-shorai-purple/30">
              <Users className="w-4 h-4" />
              <span>People Behind SHORAI</span>
            </div>
            <h3 className="text-2xl font-bold text-white">{FOUNDING_TEAM[0].name}</h3>
            <p className="text-xs font-semibold text-shorai-cyan">{FOUNDING_TEAM[0].role}</p>
            <p className="text-xs text-slate-300 leading-relaxed max-w-2xl mx-auto">
              {FOUNDING_TEAM[0].bio}
            </p>
          </div>
        </div>
      </section>

      {/* Lead Generation Contact Interface */}
      <section id="contact" className="py-20 relative bg-shorai-dark border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <SectionHeader
            badge="Start the Conversation"
            title="Build the Future."
            highlightText="Starting Today."
            subtitle="Book a free, no-obligation Discovery Meeting with SHORAI. The first step towards designing your school's future-ready learning roadmap."
          />

          <div className="max-w-3xl mx-auto glass-panel p-8 sm:p-12 rounded-3xl border-white/10 shadow-2xl relative">

            {formSubmitted ? (
              <div className="text-center py-12 space-y-6 animate-fadeIn">
                <div className="w-20 h-20 rounded-full bg-shorai-cyan/20 border border-shorai-cyan/40 text-shorai-cyan flex items-center justify-center mx-auto shadow-xl">
                  <Sparkles className="w-10 h-10 animate-pulse" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-3xl font-extrabold text-white">Discovery Request Received!</h3>
                  <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                    Thank you, <span className="text-shorai-cyan font-bold">{formData.contactPerson}</span>. Our SHORAI Academic Partnerships Lead will review your school profile and connect within 24 hours.
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-xs text-slate-400 max-w-md mx-auto font-mono">
                  Official Confirmation Sent to: {formData.email || "your email"}
                </div>
                <button
                  onClick={() => setFormSubmitted(false)}
                  className="px-6 py-2.5 rounded-full text-xs font-bold text-slate-300 bg-white/10 hover:bg-white/20 transition-all"
                >
                  Submit Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

                  <div className="space-y-1.5">
                    <label htmlFor="schoolName" className="text-xs font-mono font-bold uppercase text-slate-300">
                      School Name *
                    </label>
                    <input
                      id="schoolName"
                      type="text"
                      required
                      aria-required="true"
                      placeholder="e.g. St. Xavier International School"
                      value={formData.schoolName}
                      onChange={(e) => setFormData({ ...formData, schoolName: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 text-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-shorai-cyan/50 focus:border-shorai-cyan transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contactPerson" className="text-xs font-mono font-bold uppercase text-slate-300">
                      Contact Person Name *
                    </label>
                    <input
                      id="contactPerson"
                      type="text"
                      required
                      aria-required="true"
                      placeholder="e.g. Dr. Ramesh Sharma"
                      value={formData.contactPerson}
                      onChange={(e) => setFormData({ ...formData, contactPerson: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 text-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-shorai-cyan/50 focus:border-shorai-cyan transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="designation" className="text-xs font-mono font-bold uppercase text-slate-300">
                      Designation *
                    </label>
                    <input
                      id="designation"
                      type="text"
                      required
                      aria-required="true"
                      placeholder="e.g. Principal / Director / Academic Coordinator"
                      value={formData.designation}
                      onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 text-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-shorai-cyan/50 focus:border-shorai-cyan transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="phone" className="text-xs font-mono font-bold uppercase text-slate-300">
                      Phone Number *
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      required
                      aria-required="true"
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 text-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-shorai-cyan/50 focus:border-shorai-cyan transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="email" className="text-xs font-mono font-bold uppercase text-slate-300">
                      Email Address *
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      aria-required="true"
                      placeholder="principal@school.edu.in"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 text-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-shorai-cyan/50 focus:border-shorai-cyan transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="city" className="text-xs font-mono font-bold uppercase text-slate-300">
                      City / Location *
                    </label>
                    <input
                      id="city"
                      type="text"
                      required
                      aria-required="true"
                      placeholder="e.g. New Delhi / Bengaluru"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 text-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-shorai-cyan/50 focus:border-shorai-cyan transition-colors"
                    />
                  </div>

                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

                  <div className="space-y-1.5">
                    <label htmlFor="numberOfStudents" className="text-xs font-mono font-bold uppercase text-slate-300">
                      Total Student Strength
                    </label>
                    <select
                      id="numberOfStudents"
                      value={formData.numberOfStudents}
                      onChange={(e) => setFormData({ ...formData, numberOfStudents: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-shorai-slate border border-white/10 text-white text-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-shorai-cyan/50 focus:border-shorai-cyan transition-colors"
                    >
                      <option value="">Select Range</option>
                      <option value="under-500">Under 500 Students</option>
                      <option value="500-1500">500 – 1,500 Students</option>
                      <option value="1500-3000">1,500 – 3,000 Students</option>
                      <option value="3000+">3,000+ Students</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="gradesOffered" className="text-xs font-mono font-bold uppercase text-slate-300">
                      Grades Offered
                    </label>
                    <input
                      id="gradesOffered"
                      type="text"
                      placeholder="e.g. Nursery to Grade 12"
                      value={formData.gradesOffered}
                      onChange={(e) => setFormData({ ...formData, gradesOffered: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 text-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-shorai-cyan/50 focus:border-shorai-cyan transition-colors"
                    />
                  </div>

                </div>

                <div className="space-y-1.5">
                  <label htmlFor="message" className="text-xs font-mono font-bold uppercase text-slate-300">
                    Additional Context / Specific Requirements
                  </label>
                  <textarea
                    id="message"
                    rows={3}
                    placeholder="Tell us about your current lab setup, timetable expectations, or target start date..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 text-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-shorai-cyan/50 focus:border-shorai-cyan transition-colors"
                  ></textarea>
                </div>

                <div className="flex items-start gap-3 pt-2">
                  <input
                    type="checkbox"
                    id="consent"
                    required
                    checked={formData.consent}
                    onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
                    className="mt-0.5 rounded border-white/20 bg-white/5 text-shorai-cyan focus:ring-shorai-cyan"
                  />
                  <label htmlFor="consent" className="text-xs text-slate-400 leading-relaxed">
                    I agree to be contacted by SHORAI / SEG Academy Pvt. Ltd. regarding school partnership discovery meetings. Official domain: <span className="text-shorai-cyan font-mono">www.shorai.in</span>
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 py-4 px-8 rounded-full font-bold text-sm text-white bg-gradient-to-r from-shorai-cyan via-shorai-blue to-shorai-purple shadow-xl shadow-shorai-blue/30 hover:scale-[1.02] active:scale-[0.98] transition-all"
                >
                  <Send className="w-4 h-4" />
                  <span>Start the Conversation • Book Discovery Meeting</span>
                </button>
              </form>
            )}

          </div>
        </div>
      </section>

    </div>
  );
};
