"use client";

import React, { useEffect, useState } from "react";
import { Palette, Plane, Cpu, BrainCircuit, Rocket } from "lucide-react";

export const CrayonTrail: React.FC = () => {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const currentProgress = window.scrollY / totalHeight;
        setScrollProgress(Math.min(Math.max(currentProgress, 0), 1));
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const milestones = [
    { topPct: 8, label: "Pre-Primary Crayons", icon: Palette, color: "bg-pink-500 text-white" },
    { topPct: 28, label: "Drones & Robotics", icon: Plane, color: "bg-blue-600 text-white" },
    { topPct: 52, label: "Block & Python Coding", icon: Cpu, color: "bg-purple-600 text-white" },
    { topPct: 75, label: "AI & Machine Intelligence", icon: BrainCircuit, color: "bg-indigo-600 text-white" },
    { topPct: 93, label: "Mars Rover Prototype", icon: Rocket, color: "bg-orange-500 text-white" },
  ];

  return (
    <div className="absolute left-3 sm:left-8 top-0 bottom-0 w-8 pointer-events-none z-20 hidden md:block">
      {/* Background guide line */}
      <div className="absolute left-1/2 top-24 bottom-24 -translate-x-1/2 w-1.5 bg-slate-200/80 rounded-full"></div>

      {/* Dynamic Crayon Drawing Stroke */}
      <div
        className="absolute left-1/2 top-24 -translate-x-1/2 w-2.5 bg-gradient-to-b from-pink-500 via-blue-600 via-purple-600 to-orange-500 rounded-full transition-all duration-150 shadow-md shadow-blue-500/30"
        style={{ height: `${scrollProgress * 92}%` }}
      >
        {/* Animated Crayon Pointer Head */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-6 h-6 rounded-full bg-white border-2 border-blue-600 shadow-lg flex items-center justify-center animate-pulse">
          <div className="w-2.5 h-2.5 rounded-full bg-blue-600"></div>
        </div>
      </div>

      {/* Storytelling Milestone Markers */}
      {milestones.map((item, idx) => {
        const Icon = item.icon;
        const isReached = scrollProgress * 100 >= item.topPct - 2;

        return (
          <div
            key={idx}
            className="absolute left-1/2 -translate-x-1/2 flex items-center gap-3 transition-all duration-300"
            style={{ top: `${item.topPct}%` }}
          >
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all ${
                isReached
                  ? `${item.color} border-white shadow-lg scale-110`
                  : "bg-white text-slate-400 border-slate-300"
              }`}
            >
              <Icon className="w-4 h-4" />
            </div>

            <div
              className={`whitespace-nowrap px-2.5 py-1 rounded-md text-[10px] font-bold font-mono tracking-wider border shadow-sm transition-all ${
                isReached
                  ? "bg-slate-900 text-white border-slate-800 opacity-100 translate-x-0"
                  : "bg-white/90 text-slate-500 border-slate-200 opacity-0 -translate-x-2"
              }`}
            >
              {item.label}
            </div>
          </div>
        );
      })}
    </div>
  );
};
