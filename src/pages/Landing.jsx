import React, { useEffect } from "react";
import { motion } from "framer-motion";

export default function Landing({ onFinish }) {
  useEffect(() => {
    const timer = setTimeout(() => onFinish(), 1800);
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className="relative flex h-screen w-screen items-center justify-center overflow-hidden bg-[#0A0A0B] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.18),transparent_35%)]" />

      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 text-center px-6"
      >
        <p className="text-xs uppercase tracking-[0.35em] text-emerald-400/80">
          Portfolio Edition
        </p>

        <h1 className="mt-4 text-4xl sm:text-6xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-purple-500">
          Tradestein Lite
        </h1>

        <p className="mt-3 text-sm uppercase tracking-[0.3em] text-gray-500">
          Demo Trading Journal
        </p>
      </motion.div>
    </div>
  );
}