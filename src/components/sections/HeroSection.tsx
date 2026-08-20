"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Sparkles, ArrowRight, Bot, Compass, ShieldCheck, ChevronDown, Rocket, Cpu, Code2, Palette } from "lucide-react";

interface NodeItem {
  id: string;
  label: string;
  category: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
}

const STORY_CARDS = [
  {
    stage: "Pre-Primary (Age 3-5)",
    title: "Crayons & Logic Blocks",
    desc: "Tactile spatial play, fine motor skills, and foundational creative thinking.",
    icon: Palette,
    badgeColor: "bg-pink-100 text-pink-700 border-pink-300",
    glowColor: "from-pink-500/10 to-rose-500/10",
  },
  {
    stage: "Primary & Middle School",
    title: "Quadcopter Drones & Robotics",
    desc: "Constructing physical circuits, visual block coding, and autonomous quadcopter flights.",
    icon: Cpu,
    badgeColor: "bg-blue-100 text-blue-700 border-blue-300",
    glowColor: "from-blue-500/10 to-indigo-500/10",
  },
  {
    stage: "Secondary School",
    title: "Python AI & Computer Vision",
    desc: "Machine intelligence models, real-time dataset analysis, and IoT automation.",
    icon: Code2,
    badgeColor: "bg-purple-100 text-purple-700 border-purple-300",
    glowColor: "from-purple-500/10 to-violet-500/10",
  },
  {
    stage: "Senior Secondary",
    title: "Mars Rover Prototype & Capstone",
    desc: "Complex mechanics, satellite telemetry, design thinking, and entrepreneurial showcases.",
    icon: Rocket,
    badgeColor: "bg-orange-100 text-orange-700 border-orange-300",
    glowColor: "from-orange-500/10 to-amber-500/10",
  },
];

export const HeroSection: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const [activeStoryIdx, setActiveStoryIdx] = useState(0);

  // Auto rotate story cards
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStoryIdx((prev) => (prev + 1) % STORY_CARDS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 800);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 600);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };

    window.addEventListener("resize", handleResize);

    const rawNodes = [
      { id: "ai", label: "Artificial Intelligence", color: "#7c3aed" },
      { id: "robotics", label: "Robotics & Automation", color: "#2563eb" },
      { id: "coding", label: "Coding & Python", color: "#0284c7" },
      { id: "stem", label: "STEM Electronics", color: "#059669" },
      { id: "iot", label: "Internet of Things", color: "#d97706" },
      { id: "cyber", label: "Cyber Security", color: "#db2777" },
      { id: "3d", label: "3D Design & Making", color: "#9333ea" },
      { id: "arvr", label: "AR / VR Lab", color: "#4f46e5" },
      { id: "drone", label: "Drone Technology", color: "#0284c7" },
      { id: "design", label: "Design Thinking", color: "#ea580c" },
      { id: "entrepreneurship", label: "Entrepreneurship", color: "#0d9488" },
    ];

    const centerNode = {
      id: "shorai",
      label: "SHORAI Core",
      color: "#2563eb",
      x: width / 2,
      y: height / 2,
      radius: 36,
    };

    const nodes: NodeItem[] = rawNodes.map((n, idx) => {
      const angle = (idx / rawNodes.length) * Math.PI * 2;
      const distance = Math.min(width, height) * 0.32;
      return {
        ...n,
        category: "Domain Node",
        x: width / 2 + Math.cos(angle) * distance,
        y: height / 2 + Math.sin(angle) * distance,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        radius: 12,
      };
    });

    let currentMouseX = width / 2;
    let currentMouseY = height / 2;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      currentMouseX = e.clientX - rect.left;
      currentMouseY = e.clientY - rect.top;
    };

    canvas.addEventListener("mousemove", handleMouseMove);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Light background grid rings
      ctx.save();
      ctx.beginPath();
      ctx.arc(width / 2, height / 2, Math.min(width, height) * 0.32, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(148, 163, 184, 0.25)";
      ctx.setLineDash([5, 5]);
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();

      let activeHover: string | null = null;

      nodes.forEach((node) => {
        node.x += node.vx;
        node.y += node.vy;

        const distFromCenter = Math.hypot(node.x - width / 2, node.y - height / 2);
        const maxDist = Math.min(width, height) * 0.38;
        if (distFromCenter > maxDist) {
          node.vx *= -1;
          node.vy *= -1;
        }

        const distToMouse = Math.hypot(node.x - currentMouseX, node.y - currentMouseY);
        const isMouseNear = distToMouse < 45;
        if (isMouseNear) {
          activeHover = node.label;
        }

        // Connection line to central SHORAI node
        ctx.beginPath();
        ctx.moveTo(centerNode.x, centerNode.y);
        ctx.lineTo(node.x, node.y);
        ctx.strokeStyle = isMouseNear ? "rgba(37, 99, 235, 0.8)" : "rgba(203, 213, 225, 0.6)";
        ctx.lineWidth = isMouseNear ? 2 : 1;
        ctx.stroke();

        // Node halo
        if (isMouseNear) {
          ctx.save();
          ctx.beginPath();
          ctx.arc(node.x, node.y, node.radius + 8, 0, Math.PI * 2);
          ctx.fillStyle = `${node.color}22`;
          ctx.fill();
          ctx.restore();
        }

        // Node body
        ctx.beginPath();
        ctx.arc(node.x, node.y, isMouseNear ? node.radius + 3 : node.radius, 0, Math.PI * 2);
        ctx.fillStyle = node.color;
        ctx.fill();

        // Node text label
        ctx.font = isMouseNear ? "bold 12px sans-serif" : "11px sans-serif";
        ctx.fillStyle = isMouseNear ? "#0f172a" : "#475569";
        ctx.textAlign = "center";
        ctx.fillText(node.label, node.x, node.y + node.radius + 16);
      });

      // Center SHORAI Node
      const distCenterToMouse = Math.hypot(centerNode.x - currentMouseX, centerNode.y - currentMouseY);
      const isCenterHover = distCenterToMouse < centerNode.radius + 10;
      if (isCenterHover) activeHover = "SHORAI Innovation Hub";

      ctx.save();
      ctx.beginPath();
      ctx.arc(centerNode.x, centerNode.y, centerNode.radius + 12, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(37, 99, 235, 0.12)";
      ctx.fill();

      ctx.beginPath();
      ctx.arc(centerNode.x, centerNode.y, centerNode.radius, 0, Math.PI * 2);
      const gradient = ctx.createLinearGradient(
        centerNode.x - 30,
        centerNode.y - 30,
        centerNode.x + 30,
        centerNode.y + 30
      );
      gradient.addColorStop(0, "#2563eb");
      gradient.addColorStop(0.5, "#4f46e5");
      gradient.addColorStop(1, "#7c3aed");
      ctx.fillStyle = gradient;
      ctx.fill();
      ctx.restore();

      ctx.font = "bold 11px sans-serif";
      ctx.fillStyle = "#ffffff";
      ctx.textAlign = "center";
      ctx.fillText("SHORAI", centerNode.x, centerNode.y + 4);

      setHoveredNode(activeHover);
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      if (canvas) canvas.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  const currentCard = STORY_CARDS[activeStoryIdx];
  const CardIcon = currentCard.icon;

  return (
    <section className="relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden bg-gradient-to-b from-slate-50 via-blue-50/30 to-indigo-50/20">
      {/* Background soft ambient glowing light */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-blue-300/20 via-purple-300/20 to-pink-300/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Left Text & Storytelling Column */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">

            {/* Header Tag / Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider bg-blue-100/80 text-blue-800 border border-blue-200/80 shadow-sm">
              <Bot className="w-4 h-4 text-blue-600 animate-pulse" />
              <span>School Innovation & Future Skills Partner</span>
            </div>

            {/* Main Hero Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.1]">
              Building Future-Ready Schools. <br className="hidden sm:inline" />
              <span className="gradient-text-accent">
                Building Future Innovators.
              </span>
            </h1>

            {/* Supporting Statement */}
            <p className="text-lg sm:text-xl text-slate-600 font-normal leading-relaxed max-w-2xl mx-auto lg:mx-0">
              SHORAI helps schools build complete future-ready learning ecosystems through{" "}
              <span className="text-slate-900 font-semibold">AI, Robotics, STEM, Coding, Innovation Labs</span>,{" "}
              <span className="text-blue-600 font-semibold">Teacher Enablement</span>, and{" "}
              <span className="text-purple-600 font-semibold">Student Development</span>.
            </p>

            {/* Interactive K-12 Progression Spotlight Card */}
            <div className="p-5 rounded-2xl bg-white/90 backdrop-blur-md border border-slate-200/80 shadow-lg shadow-slate-200/50 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500">
                  Continuous Student Learning Journey
                </span>
                <div className="flex items-center gap-1.5">
                  {STORY_CARDS.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveStoryIdx(i)}
                      className={`h-2 rounded-full transition-all ${
                        activeStoryIdx === i ? "w-6 bg-blue-600" : "w-2 bg-slate-300"
                      }`}
                      aria-label={`Go to story stage ${i + 1}`}
                    />
                  ))}
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-xl border ${currentCard.badgeColor}`}>
                  <CardIcon className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-0.5 rounded text-[11px] font-bold border ${currentCard.badgeColor}`}>
                      {currentCard.stage}
                    </span>
                    <h3 className="text-base font-bold text-slate-900">{currentCard.title}</h3>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{currentCard.desc}</p>
                </div>
              </div>
            </div>

            {/* Key Value Callouts */}
            <div className="pt-1 flex flex-wrap items-center justify-center lg:justify-start gap-3 text-xs font-semibold text-slate-700">
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 shadow-sm">
                <ShieldCheck className="w-4 h-4 text-blue-600" />
                <span>Not a mere robotics class or kit provider</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 shadow-sm">
                <Compass className="w-4 h-4 text-purple-600" />
                <span>End-to-End School Transformation</span>
              </div>
            </div>

            {/* Hero CTA Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Link
                href="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full font-bold text-sm text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all group"
              >
                <Sparkles className="w-4 h-4 text-blue-200 group-hover:rotate-12 transition-transform" />
                <span>Build Your School&apos;s Future</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                href="/ecosystem"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold text-sm text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 shadow-sm hover:border-blue-400 hover:text-blue-600 transition-all"
              >
                <span>Explore SHORAI Ecosystem</span>
              </Link>
            </div>

            {/* Direct Action Link */}
            <div className="pt-1 text-xs text-slate-500">
              Planning for academic sessions?{" "}
              <Link href="/contact" className="text-blue-600 font-bold hover:underline">
                Book a Discovery Meeting →
              </Link>
            </div>

          </div>

          {/* Right Interactive Visual Graph Column */}
          <div className="lg:col-span-5 relative h-[420px] sm:h-[480px] w-full flex items-center justify-center">

            {/* Glass panel container */}
            <div className="absolute inset-0 rounded-3xl bg-white/80 backdrop-blur-md p-2 flex flex-col justify-between overflow-hidden border border-slate-200 shadow-xl shadow-slate-200/50">

              <div className="flex items-center justify-between p-3 border-b border-slate-200 relative z-20">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-blue-600 animate-pulse"></div>
                  <span className="text-xs font-mono font-bold text-slate-700 uppercase tracking-wider">
                    Interactive Skill Ecosystem
                  </span>
                </div>
                <div className="text-[11px] font-mono font-semibold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                  {hoveredNode || "Hover / Touch Nodes"}
                </div>
              </div>

              {/* Canvas Graph */}
              <div className="relative flex-1 w-full h-full">
                <canvas ref={canvasRef} className="w-full h-full cursor-pointer" />
              </div>

              <div className="p-3 border-t border-slate-200 text-[11px] text-slate-500 font-mono text-center relative z-20">
                Connected Nodes • AI • Robotics • STEM • Coding • IoT • Cyber Security
              </div>

            </div>

          </div>

        </div>
      </div>

      {/* Scroll down indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center text-slate-400 text-xs gap-1 pointer-events-none animate-bounce">
        <span>Scroll to Explore</span>
        <ChevronDown className="w-4 h-4 text-blue-600" />
      </div>
    </section>
  );
};
