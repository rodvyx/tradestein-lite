import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, BarChart3, NotebookPen } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Auth() {
  const navigate = useNavigate();

  const handleDemoAccess = () => {
    localStorage.setItem("tradestein_demo_access", "true");
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0A0A0B] text-white relative overflow-hidden px-6">
      {/* Background particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(24)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-emerald-400/40"
            initial={{ opacity: 0, y: 0 }}
            animate={{
              opacity: [0, 1, 0],
              y: [0, -140],
              x: [0, Math.sin(i) * 60],
            }}
            transition={{
              duration: 6 + i * 0.35,
              repeat: Infinity,
              delay: i * 0.2,
            }}
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 28, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.75 }}
        className="relative z-10 w-full max-w-xl rounded-3xl border border-emerald-500/10 bg-[#0D1117]/85 backdrop-blur-xl p-8 md:p-10 shadow-[0_0_45px_rgba(16,185,129,0.12)]"
      >
        <p className="text-sm uppercase tracking-[0.25em] text-emerald-400/80">
          Portfolio Edition
        </p>

        <h1 className="mt-3 text-4xl md:text-5xl font-bold text-white leading-tight">
          Tradestein Lite
        </h1>

        <p className="mt-4 text-gray-300 leading-relaxed">
          A modern trading journal and analytics dashboard built with React,
          Vite, Supabase architecture, and interactive data visualization.
        </p>

        <div className="mt-8 grid gap-3">
          <Feature
            icon={<NotebookPen size={18} />}
            text="Journal trade entries with structured reflection notes"
          />
          <Feature
            icon={<BarChart3 size={18} />}
            text="Track performance using charts, equity curves, and KPIs"
          />
          <Feature
            icon={<ShieldCheck size={18} />}
            text="Demo-safe public version with sample data"
          />
        </div>

        <button
          onClick={handleDemoAccess}
          className="mt-8 w-full flex items-center justify-center gap-2 rounded-2xl bg-emerald-500 px-5 py-3 text-black font-semibold hover:bg-emerald-400 transition shadow-[0_0_18px_rgba(16,185,129,0.35)]"
        >
          Enter Demo Dashboard
          <ArrowRight size={18} />
        </button>

        <p className="mt-5 text-center text-sm text-gray-400">
          Demo version for portfolio • No real accounts required
        </p>
      </motion.div>
    </div>
  );
}

function Feature({ icon, text }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3">
      <span className="text-emerald-400">{icon}</span>
      <span className="text-sm text-gray-200">{text}</span>
    </div>
  );
}