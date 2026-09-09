"use client";

import React from "react";
import Link from "next/link";
import { Bot, Sparkles, Mail, Globe, MapPin, ArrowUpRight } from "lucide-react";
import { SEG_ACADEMY_CREDIBILITY } from "@/data/shoraiData";

export const Footer: React.FC = () => {
  return (
    <footer className="relative bg-shorai-dark border-t border-white/10 pt-16 pb-12 overflow-hidden text-slate-400 text-sm">
      {/* Background glow effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-shorai-purple/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-shorai-cyan/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">

          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-shorai-cyan via-shorai-blue to-shorai-purple p-0.5 shadow-lg shadow-shorai-cyan/20">
                <div className="w-full h-full bg-shorai-dark rounded-[10px] flex items-center justify-center">
                  <Bot className="w-6 h-6 text-shorai-cyan" />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-extrabold tracking-wider text-white font-mono flex items-center gap-1">
                  SHORAI
                  <span className="inline-block w-2 h-2 rounded-full bg-shorai-cyan animate-pulse"></span>
                </span>
                <span className="text-[10px] uppercase tracking-widest text-slate-400 font-medium">
                  {SEG_ACADEMY_CREDIBILITY.tagline}
                </span>
              </div>
            </Link>

            <p className="text-slate-300 text-sm max-w-md leading-relaxed">
              SHORAI is a complete school innovation and future-skills ecosystem. We empower schools with AI, Robotics, STEM, Coding, Innovation Labs, and Teacher Enablement to transform students from curious learners into capable innovators.
            </p>

            <div className="pt-2 flex items-center gap-2 text-xs font-semibold text-shorai-cyan">
              <Sparkles className="w-4 h-4" />
              <span>Subsidiary of {SEG_ACADEMY_CREDIBILITY.parentOrg}</span>
            </div>
          </div>

          {/* Ecosystem Links */}
          <div className="space-y-3">
            <h3 className="text-white font-bold text-sm uppercase tracking-wider font-mono">
              Ecosystem
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/future-skills" className="hover:text-shorai-cyan transition-colors">
                  12 Skill Domains
                </Link>
              </li>
              <li>
                <Link href="/learning-journey" className="hover:text-shorai-cyan transition-colors">
                  Grade-Wise Curriculum
                </Link>
              </li>
              <li>
                <Link href="/ecosystem" className="hover:text-shorai-cyan transition-colors">
                  360° Education Model
                </Link>
              </li>
              <li>
                <Link href="/how-it-works" className="hover:text-shorai-cyan transition-colors">
                  Implementation Roadmap
                </Link>
              </li>
              <li>
                <Link href="/school-benefits" className="hover:text-shorai-cyan transition-colors">
                  AI-Powered LMS Platform
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Navigation */}
          <div className="space-y-3">
            <h3 className="text-white font-bold text-sm uppercase tracking-wider font-mono">
              Navigation
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/about" className="hover:text-shorai-cyan transition-colors">
                  About SHORAI
                </Link>
              </li>
              <li>
                <Link href="/school-benefits" className="hover:text-shorai-cyan transition-colors">
                  Benefits for Schools
                </Link>
              </li>
              <li>
                <Link href="/partnerships" className="hover:text-shorai-cyan transition-colors">
                  Partnership Tracks
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-shorai-cyan transition-colors">
                  Book Discovery Meeting
                </Link>
              </li>
            </ul>
          </div>

          {/* Official Contact Info */}
          <div className="space-y-3">
            <h3 className="text-white font-bold text-sm uppercase tracking-wider font-mono">
              Official Portal
            </h3>
            <ul className="space-y-2 text-xs text-slate-300">
              <li className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-shorai-cyan shrink-0" />
                <a
                  href={`https://${SEG_ACADEMY_CREDIBILITY.domain}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${SEG_ACADEMY_CREDIBILITY.domain} (opens in a new tab)`}
                  className="hover:text-shorai-cyan transition-colors flex items-center gap-1"
                >
                  {SEG_ACADEMY_CREDIBILITY.domain}
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-shorai-cyan shrink-0" />
                <span>contact@shorai.in</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-shorai-cyan shrink-0 mt-0.5" />
                <span>SEG Academy Pvt. Ltd. Headquarters</span>
              </li>
            </ul>
            <div className="pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 text-xs font-semibold text-white px-4 py-2 rounded-lg bg-gradient-to-r from-shorai-cyan to-shorai-blue hover:shadow-lg hover:shadow-shorai-cyan/20 transition-all"
              >
                <span>Book Discovery Meeting</span>
              </Link>
            </div>
          </div>

        </div>

        {/* Bottom Credits & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} SHORAI / {SEG_ACADEMY_CREDIBILITY.parentOrg}. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/contact" className="hover:text-slate-300 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/contact" className="hover:text-slate-300 transition-colors">
              Terms of Partnership
            </Link>
            <a
              href={`https://${SEG_ACADEMY_CREDIBILITY.domain}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="SEG Academy Portal (opens in a new tab)"
              className="hover:text-slate-300 transition-colors"
            >
              SEG Academy Portal
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
