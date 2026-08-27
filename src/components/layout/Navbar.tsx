"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight, Bot, Sparkles, ChevronRight } from "lucide-react";

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Ecosystem", href: "/ecosystem" },
    { name: "Future Skills", href: "/future-skills" },
    { name: "Learning Journey", href: "/learning-journey" },
    { name: "School Benefits", href: "/school-benefits" },
    { name: "How It Works", href: "/how-it-works" },
    { name: "Partnerships", href: "/partnerships" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-shorai-dark/85 backdrop-blur-md border-b border-white/10 py-3 shadow-2xl shadow-shorai-cyan/5"
          : "bg-transparent py-5"
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-shorai-cyan focus:text-shorai-dark focus:font-bold focus:rounded-lg focus:shadow-lg focus:outline-none"
      >
        Skip to main content
      </a>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-shorai-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-shorai-dark rounded-xl"
          >
            <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-shorai-cyan via-shorai-blue to-shorai-purple p-0.5 shadow-lg shadow-shorai-cyan/20 group-hover:shadow-shorai-cyan/40 transition-all">
              <div className="w-full h-full bg-shorai-dark rounded-[10px] flex items-center justify-center">
                <Bot className="w-6 h-6 text-shorai-cyan group-hover:scale-110 transition-transform" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-extrabold tracking-wider text-white font-mono flex items-center gap-1">
                SHORAI
                <span className="inline-block w-2 h-2 rounded-full bg-shorai-cyan animate-pulse"></span>
              </span>
              <span className="text-[10px] uppercase tracking-widest text-slate-400 font-medium">
                SEG ACADEMY
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2 glass-panel rounded-full px-4 py-1.5 border-white/10">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`px-3 py-1.5 text-xs font-medium rounded-full transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-shorai-cyan ${
                    isActive
                      ? "bg-gradient-to-r from-shorai-cyan/20 to-shorai-purple/20 text-shorai-cyan border border-shorai-cyan/30 shadow-sm"
                      : "text-slate-300 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* CTA Button */}
          <div className="hidden sm:flex items-center gap-3">
            <Link
              href="/contact"
              className="relative inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white rounded-full bg-gradient-to-r from-shorai-cyan via-shorai-blue to-shorai-purple shadow-lg shadow-shorai-blue/25 hover:shadow-shorai-cyan/40 hover:scale-[1.02] active:scale-[0.98] transition-all group overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-shorai-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-shorai-dark"
            >
              <Sparkles className="w-3.5 h-3.5 text-cyan-200 group-hover:rotate-12 transition-transform" />
              <span>Book Discovery Meeting</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Mobile menu trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-shorai-cyan"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" aria-hidden="true" /> : <Menu className="w-6 h-6" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="lg:hidden fixed inset-x-0 top-[65px] bg-shorai-dark/95 backdrop-blur-xl border-b border-white/10 p-6 shadow-2xl transition-all animate-fadeIn"
        >
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-shorai-cyan ${
                    isActive
                      ? "bg-shorai-cyan/15 text-shorai-cyan border border-shorai-cyan/30"
                      : "text-slate-200 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <span>{link.name}</span>
                  <ChevronRight className="w-4 h-4 opacity-60" />
                </Link>
              );
            })}
            <div className="pt-4 mt-2 border-t border-white/10">
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 py-3 px-5 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-shorai-cyan via-shorai-blue to-shorai-purple shadow-lg shadow-shorai-cyan/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-shorai-cyan"
              >
                <span>Book Discovery Meeting</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
