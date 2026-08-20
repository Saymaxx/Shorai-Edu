"use client";

import React, { useState } from "react";
import Image from "next/image";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SEG_ACADEMY_CREDIBILITY, FOUNDING_TEAM } from "@/data/shoraiData";
import { REALISTIC_INDIAN_IMAGES, GALLERY_IMAGES } from "@/data/shoraiImages";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { GraduationCap, Users, HeartHandshake, CheckCircle2, Sparkles, Send, Camera } from "lucide-react";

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
    <div className="space-y-20">

      {/* Teacher Enablement & Parent Engagement Grid */}
      <section className="py-20 relative bg-slate-50 border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <SectionHeader
            badge="Whole-Community Ecosystem"
            title="Teachers Empowered."
            highlightText="Parents Engaged."
            subtitle="SHORAI creates an ecosystem where educators receive continuous support and parents witness tangible proof of their child's practical growth."
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-12">

            {/* Teacher Enablement Box with Image */}
            <div className="p-8 rounded-3xl bg-white border border-slate-200/80 shadow-md hover:border-purple-300 transition-all space-y-6">
              <div className="relative h-48 sm:h-56 w-full rounded-2xl overflow-hidden border border-slate-100 shadow-sm">
                <Image
                  src={REALISTIC_INDIAN_IMAGES.teacherMentorship.url}
                  alt={REALISTIC_INDIAN_IMAGES.teacherMentorship.alt}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent"></div>
                <div className="absolute bottom-3 left-4 right-4 text-xs font-semibold text-white bg-slate-900/60 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10">
                  {REALISTIC_INDIAN_IMAGES.teacherMentorship.caption}
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-3.5 rounded-2xl bg-purple-50 text-purple-700 border border-purple-200">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-purple-600">
                    Faculty Development
                  </span>
                  <h3 className="text-2xl font-bold text-slate-900">Teacher Enablement</h3>
                </div>
              </div>

              <blockquote className="text-sm italic text-blue-700 bg-blue-50/80 p-3 rounded-xl border-l-4 border-blue-600">
                &ldquo;Future-ready classrooms need future-ready educators.&rdquo;
              </blockquote>

              <div className="space-y-3">
                {[
                  "On-campus expert trainers supporting weekly classroom delivery",
                  "Termly professional development workshops and AI tool orientation",
                  "Structured lesson plans, project workbooks, and digital slide decks",
                  "Continuous academic support and teacher certification pathways"
                ].map((pt, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Parent Engagement Box with Image */}
            <div className="p-8 rounded-3xl bg-white border border-slate-200/80 shadow-md hover:border-blue-300 transition-all space-y-6">
              <div className="relative h-48 sm:h-56 w-full rounded-2xl overflow-hidden border border-slate-100 shadow-sm">
                <Image
                  src={REALISTIC_INDIAN_IMAGES.exhibitionShowcase.url}
                  alt={REALISTIC_INDIAN_IMAGES.exhibitionShowcase.alt}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent"></div>
                <div className="absolute bottom-3 left-4 right-4 text-xs font-semibold text-white bg-slate-900/60 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10">
                  {REALISTIC_INDIAN_IMAGES.exhibitionShowcase.caption}
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-3.5 rounded-2xl bg-blue-50 text-blue-700 border border-blue-200">
                  <HeartHandshake className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-blue-600">
                    Community Involvement
                  </span>
                  <h3 className="text-2xl font-bold text-slate-900">Parent Engagement</h3>
                </div>
              </div>

              <blockquote className="text-sm italic text-purple-700 bg-purple-50/80 p-3 rounded-xl border-l-4 border-purple-600">
                &ldquo;Parents shouldn&apos;t just hear that their child is learning technology. They should see what their child is building.&rdquo;
              </blockquote>

              <div className="space-y-3">
                {[
                  "Awareness sessions demystifying future technologies for families",
                  "Live student project exhibitions and annual School Innovation Fests",
                  "Termly parent updates and live working demonstration showcases",
                  "Visible evidence of practical problem solving, robotics, and coding skills"
                ].map((pt, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Cinematic School & Student Image Gallery */}
      <section className="py-16 bg-white border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-bold uppercase bg-blue-100 text-blue-800 border border-blue-200">
                <Camera className="w-3.5 h-3.5 text-blue-600" />
                <span>On-The-Ground Experience</span>
              </div>
              <h3 className="text-2xl font-extrabold text-slate-900 mt-2">
                Real Classrooms. Real Innovations.
              </h3>
            </div>
            <span className="text-xs text-slate-500 font-mono hidden sm:inline">
              Indian School Partner Classrooms
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {GALLERY_IMAGES.map((img, idx) => (
              <div
                key={idx}
                className="group relative h-64 rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-lg transition-all"
              >
                <Image
                  src={img.url}
                  alt={img.alt}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent opacity-90 group-hover:opacity-100 transition-opacity"></div>
                <div className="absolute bottom-4 left-4 right-4 text-white space-y-1">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-300 bg-blue-900/60 px-2 py-0.5 rounded border border-blue-400/30">
                    {img.category}
                  </span>
                  <p className="text-xs font-bold leading-snug text-white">{img.caption}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SEG Academy Credibility & Founding Team */}
      <section className="py-20 relative bg-slate-50 border-t border-slate-200/80">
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
              <div key={idx} className="p-8 rounded-3xl bg-white border border-slate-200/80 text-center space-y-2 shadow-sm hover:border-blue-300 transition-all">
                <div className="text-4xl sm:text-5xl font-extrabold text-blue-600 font-mono">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <h4 className="text-base font-bold text-slate-900 mt-2">{stat.label}</h4>
                <p className="text-xs text-slate-600 leading-relaxed">{stat.description}</p>
              </div>
            ))}
          </div>

          {/* Leadership Team Context */}
          <div className="mt-12 p-8 rounded-3xl bg-white border border-slate-200/80 max-w-3xl mx-auto text-center space-y-4 shadow-sm">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-bold uppercase bg-purple-100 text-purple-800 border border-purple-200">
              <Users className="w-4 h-4" />
              <span>People Behind SHORAI</span>
            </div>
            <h3 className="text-2xl font-bold text-slate-900">{FOUNDING_TEAM[0].name}</h3>
            <p className="text-xs font-semibold text-blue-600">{FOUNDING_TEAM[0].role}</p>
            <p className="text-xs text-slate-600 leading-relaxed max-w-2xl mx-auto">
              {FOUNDING_TEAM[0].bio}
            </p>
          </div>
        </div>
      </section>

      {/* Lead Generation Contact Interface */}
      <section id="contact" className="py-20 relative bg-white border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <SectionHeader
            badge="Start the Conversation"
            title="Build the Future."
            highlightText="Starting Today."
            subtitle="Book a free, no-obligation Discovery Meeting with SHORAI. The first step towards designing your school's future-ready learning roadmap."
          />

          <div className="max-w-3xl mx-auto p-8 sm:p-12 rounded-3xl bg-slate-50 border border-slate-200/80 shadow-xl relative">

            {formSubmitted ? (
              <div className="text-center py-12 space-y-6 animate-fadeIn">
                <div className="w-20 h-20 rounded-full bg-blue-100 border border-blue-300 text-blue-600 flex items-center justify-center mx-auto shadow-sm">
                  <Sparkles className="w-10 h-10 animate-pulse" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-3xl font-extrabold text-slate-900">Discovery Request Received!</h3>
                  <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                    Thank you, <span className="text-blue-600 font-bold">{formData.contactPerson}</span>. Our SHORAI Academic Partnerships Lead will review your school profile and connect within 24 hours.
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-white border border-slate-200 text-xs text-slate-600 max-w-md mx-auto font-mono">
                  Official Confirmation Sent to: {formData.email || "your email"}
                </div>
                <button
                  onClick={() => setFormSubmitted(false)}
                  className="px-6 py-2.5 rounded-full text-xs font-bold text-slate-700 bg-white hover:bg-slate-100 border border-slate-200 transition-all"
                >
                  Submit Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono font-bold uppercase text-slate-700">
                      School Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. St. Xavier International School"
                      value={formData.schoolName}
                      onChange={(e) => setFormData({ ...formData, schoolName: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-slate-900 placeholder-slate-400 text-xs focus:outline-none focus:border-blue-600 transition-colors shadow-sm"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono font-bold uppercase text-slate-700">
                      Contact Person Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Dr. Ramesh Sharma"
                      value={formData.contactPerson}
                      onChange={(e) => setFormData({ ...formData, contactPerson: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-slate-900 placeholder-slate-400 text-xs focus:outline-none focus:border-blue-600 transition-colors shadow-sm"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono font-bold uppercase text-slate-700">
                      Designation *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Principal / Director / Academic Coordinator"
                      value={formData.designation}
                      onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-slate-900 placeholder-slate-400 text-xs focus:outline-none focus:border-blue-600 transition-colors shadow-sm"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono font-bold uppercase text-slate-700">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-slate-900 placeholder-slate-400 text-xs focus:outline-none focus:border-blue-600 transition-colors shadow-sm"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono font-bold uppercase text-slate-700">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="principal@school.edu.in"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-slate-900 placeholder-slate-400 text-xs focus:outline-none focus:border-blue-600 transition-colors shadow-sm"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono font-bold uppercase text-slate-700">
                      City / Location *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. New Delhi / Bengaluru"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-slate-900 placeholder-slate-400 text-xs focus:outline-none focus:border-blue-600 transition-colors shadow-sm"
                    />
                  </div>

                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono font-bold uppercase text-slate-700">
                      Total Student Strength
                    </label>
                    <select
                      value={formData.numberOfStudents}
                      onChange={(e) => setFormData({ ...formData, numberOfStudents: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-blue-600 transition-colors shadow-sm"
                    >
                      <option value="">Select Range</option>
                      <option value="under-500">Under 500 Students</option>
                      <option value="500-1500">500 – 1,500 Students</option>
                      <option value="1500-3000">1,500 – 3,000 Students</option>
                      <option value="3000+">3,000+ Students</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono font-bold uppercase text-slate-700">
                      Grades Offered
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Nursery to Grade 12"
                      value={formData.gradesOffered}
                      onChange={(e) => setFormData({ ...formData, gradesOffered: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-slate-900 placeholder-slate-400 text-xs focus:outline-none focus:border-blue-600 transition-colors shadow-sm"
                    />
                  </div>

                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-mono font-bold uppercase text-slate-700">
                    Additional Context / Specific Requirements
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Tell us about your current lab setup, timetable expectations, or target start date..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-slate-900 placeholder-slate-400 text-xs focus:outline-none focus:border-blue-600 transition-colors shadow-sm"
                  ></textarea>
                </div>

                <div className="flex items-start gap-3 pt-2">
                  <input
                    type="checkbox"
                    id="consent"
                    required
                    checked={formData.consent}
                    onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
                    className="mt-0.5 rounded border-slate-300 bg-white text-blue-600 focus:ring-blue-500"
                  />
                  <label htmlFor="consent" className="text-xs text-slate-600 leading-relaxed">
                    I agree to be contacted by SHORAI / SEG Academy Pvt. Ltd. regarding school partnership discovery meetings. Official domain: <span className="text-blue-600 font-mono">www.shorai.in</span>
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 py-4 px-8 rounded-full font-bold text-sm text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 shadow-lg shadow-blue-500/25 hover:scale-[1.02] active:scale-[0.98] transition-all"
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
