"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Sparkles, ArrowRight, Bot, Compass, ShieldCheck, ChevronDown } from "lucide-react";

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

export const HeroSection: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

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

    // Initial node placement around center hub
    const rawNodes = [
      { id: "ai", label: "Artificial Intelligence", color: "#8b5cf6" },
      { id: "robotics", label: "Robotics & Automation", color: "#06b6d4" },
      { id: "coding", label: "Coding & Programming", color: "#3b82f6" },
      { id: "stem", label: "STEM & Electronics", color: "#10b981" },
      { id: "iot", label: "Internet of Things", color: "#f59e0b" },
      { id: "cyber", label: "Cyber Security", color: "#ec4899" },
      { id: "3d", label: "3D Design & Making", color: "#a855f7" },
      { id: "arvr", label: "AR / VR", color: "#6366f1" },
      { id: "drone", label: "Drone Tech", color: "#38bdf8" },
      { id: "design", label: "Design Thinking", color: "#f97316" },
      { id: "entrepreneurship", label: "Entrepreneurship", color: "#14b8a6" },
    ];

    const centerNode = {
      id: "shorai",
      label: "SHORAI 360° ECOSYSTEM",
      color: "#06b6d4",
      x: width / 2,
      y: height / 2,
      radius: 36,
    };

    const nodes: NodeItem[] = rawNodes.map((n, idx) => {
      const angle = (idx / rawNodes.length) * Math.PI * 2;
      const distance = Math.min(width, height) * 0.32;
      return {
        ...n,
        category: "Skill Node",
        x: width / 2 + Math.cos(angle) * distance,
        y: height / 2 + Math.sin(angle) * distance,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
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

      // Draw subtle orbital rings
      ctx.save();
      ctx.beginPath();
      ctx.arc(width / 2, height / 2, Math.min(width, height) * 0.32, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(255, 255, 255, 0.04)";
      ctx.setLineDash([6, 6]);
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();

      // Update and draw outer skill nodes & connection lines
      let activeHover: string | null = null;

      nodes.forEach((node) => {
        // Slow float movement
        node.x += node.vx;
        node.y += node.vy;

        // Soft rebound
        const distFromCenter = Math.hypot(node.x - width / 2, node.y - height / 2);
        const maxDist = Math.min(width, height) * 0.38;
        if (distFromCenter > maxDist) {
          node.vx *= -1;
          node.vy *= -1;
        }

        // Mouse interaction pulse
        const distToMouse = Math.hypot(node.x - currentMouseX, node.y - currentMouseY);
        const isMouseNear = distToMouse < 45;
        if (isMouseNear) {
          activeHover = node.label;
        }

        // Connection line to central SHORAI node
        ctx.beginPath();
        ctx.moveTo(centerNode.x, centerNode.y);
        ctx.lineTo(node.x, node.y);
        ctx.strokeStyle = isMouseNear
          ? "rgba(6, 182, 212, 0.8)"
          : "rgba(255, 255, 255, 0.08)";
        ctx.lineWidth = isMouseNear ? 2 : 1;
        ctx.stroke();

        // Node circle glow
        if (isMouseNear) {
          ctx.save();
          ctx.beginPath();
          ctx.arc(node.x, node.y, node.radius + 8, 0, Math.PI * 2);
          ctx.fillStyle = `${node.color}33`;
          ctx.fill();
          ctx.restore();
        }

        // Node circle body
        ctx.beginPath();
        ctx.arc(node.x, node.y, isMouseNear ? node.radius + 3 : node.radius, 0, Math.PI * 2);
        ctx.fillStyle = node.color;
        ctx.shadowColor = node.color;
        ctx.shadowBlur = isMouseNear ? 15 : 6;
        ctx.fill();
        ctx.shadowBlur = 0;

        // Node label
        ctx.font = isMouseNear ? "bold 12px sans-serif" : "11px sans-serif";
        ctx.fillStyle = isMouseNear ? "#ffffff" : "rgba(255, 255, 255, 0.7)";
        ctx.textAlign = "center";
        ctx.fillText(node.label, node.x, node.y + node.radius + 16);
      });

      // Draw Center SHORAI Node
      const distCenterToMouse = Math.hypot(centerNode.x - currentMouseX, centerNode.y - currentMouseY);
      const isCenterHover = distCenterToMouse < centerNode.radius + 10;
      if (isCenterHover) activeHover = "SHORAI Innovation Core";

      ctx.save();
      ctx.beginPath();
      ctx.arc(centerNode.x, centerNode.y, centerNode.radius + 14, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(6, 182, 212, 0.15)";
      ctx.fill();

      ctx.beginPath();
      ctx.arc(centerNode.x, centerNode.y, centerNode.radius, 0, Math.PI * 2);
      const gradient = ctx.createLinearGradient(
        centerNode.x - 30,
        centerNode.y - 30,
        centerNode.x + 30,
        centerNode.y + 30
      );
      gradient.addColorStop(0, "#06b6d4");
      gradient.addColorStop(0.5, "#3b82f6");
      gradient.addColorStop(1, "#8b5cf6");
      ctx.fillStyle = gradient;
      ctx.shadowColor = "#06b6d4";
      ctx.shadowBlur = 20;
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

  return (
    <section className="relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden bg-hero-pattern">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-shorai-cyan/15 via-shorai-purple/20 to-transparent rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">

            {/* Tag / Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider bg-gradient-to-r from-shorai-cyan/15 via-shorai-purple/15 to-transparent text-shorai-cyan border border-shorai-cyan/30 shadow-lg shadow-shorai-cyan/10">
              <Bot className="w-4 h-4 text-shorai-cyan animate-pulse" />
              <span>School Innovation & Future Skills Partner</span>
            </div>

            {/* Main Hero Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
              Building Future-Ready Schools. <br className="hidden sm:inline" />
              <span className="gradient-text-accent">
                Building Future Innovators.
              </span>
            </h1>

            {/* Supporting Statement */}
            <p className="text-lg sm:text-xl text-slate-300 font-normal leading-relaxed max-w-2xl mx-auto lg:mx-0">
              SHORAI helps schools build complete future-ready learning ecosystems through{" "}
              <span className="text-white font-medium">AI, Robotics, STEM, Coding, Innovation Labs</span>,{" "}
              <span className="text-shorai-cyan font-medium">Teacher Enablement</span>, and{" "}
              <span className="text-white font-medium">Student Development</span>.
            </p>

            {/* Key Value Callouts */}
            <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs font-semibold text-slate-300">
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10">
                <ShieldCheck className="w-4 h-4 text-shorai-cyan" />
                <span>Not a mere robotics class or kit provider</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10">
                <Compass className="w-4 h-4 text-shorai-purple" />
                <span>End-to-End School Transformation</span>
              </div>
            </div>

            {/* Hero CTA Buttons */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Link
                href="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full font-bold text-sm text-white bg-gradient-to-r from-shorai-cyan via-shorai-blue to-shorai-purple shadow-xl shadow-shorai-blue/30 hover:shadow-shorai-cyan/50 hover:scale-[1.03] active:scale-[0.98] transition-all group"
              >
                <Sparkles className="w-4 h-4 text-cyan-200 group-hover:rotate-12 transition-transform" />
                <span>Build Your School&apos;s Future</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                href="/ecosystem"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold text-sm text-slate-200 bg-white/5 hover:bg-white/10 border border-white/15 hover:border-shorai-cyan/40 hover:text-white transition-all"
              >
                <span>Explore SHORAI Ecosystem</span>
              </Link>
            </div>

            {/* Direct Action Link */}
            <div className="pt-2 text-xs text-slate-400">
              Planning for academic sessions?{" "}
              <Link href="/contact" className="text-shorai-cyan font-semibold hover:underline">
                Book a Discovery Meeting →
              </Link>
            </div>

          </div>

          {/* Right Interactive Visual Graph Column */}
          <div className="lg:col-span-5 relative h-[420px] sm:h-[480px] w-full flex items-center justify-center">

            {/* Glass panel container */}
            <div className="absolute inset-0 rounded-3xl glass-panel p-2 flex flex-col justify-between overflow-hidden border-white/10">

              <div className="flex items-center justify-between p-3 border-b border-white/10 relative z-20">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-shorai-cyan animate-pulse"></div>
                  <span className="text-xs font-mono font-bold text-slate-300 uppercase tracking-wider">
                    Interactive Skill Ecosystem
                  </span>
                </div>
                <div className="text-[11px] font-mono text-shorai-cyan bg-shorai-cyan/10 px-2 py-0.5 rounded border border-shorai-cyan/20">
                  {hoveredNode || "Hover / Touch Nodes"}
                </div>
              </div>

              {/* Canvas Graph */}
              <div className="relative flex-1 w-full h-full">
                <canvas ref={canvasRef} className="w-full h-full cursor-pointer" />
              </div>

              <div className="p-3 border-t border-white/10 text-[11px] text-slate-400 font-mono text-center relative z-20">
                Connected Nodes • AI • Robotics • STEM • Coding • IoT • Cyber Security
              </div>

            </div>

          </div>

        </div>
      </div>

      {/* Scroll down indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center text-slate-400 text-xs gap-1 pointer-events-none animate-bounce">
        <span>Scroll to Explore</span>
        <ChevronDown className="w-4 h-4 text-shorai-cyan" />
      </div>
    </section>
  );
};
