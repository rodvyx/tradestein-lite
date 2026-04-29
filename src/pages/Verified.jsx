import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabaseClient";
import NeonLoader from "../components/ui/NeonLoader";
import ParticlesBg from "../components/ParticlesBg";

export default function Verified() {
  const navigate = useNavigate();
  const [status, setStatus] = useState("checking"); 
  const [showPulse, setShowPulse] = useState(true);
  const [redirecting, setRedirecting] = useState(false);

  useEffect(() => {
    const verify = async () => {
      const hash = window.location.hash;
      const params = new URLSearchParams(hash.replace("#", "?"));
      const type = params.get("type");
      const access = params.get("access_token");
      const refresh = params.get("refresh_token");

      try {
        // --- CRITICAL FIX ---
        // Force this page to handle "signup" verification
        if (type === "signup") {
          console.log("🔐 Handling signup verification…");
        }

        // Set session if tokens exist
        if (access && refresh) {
          const { error } = await supabase.auth.setSession({
            access_token: access,
            refresh_token: refresh,
          });
          if (error) throw error;
        }

        // Small delay to show animation
        setTimeout(() => setStatus("success"), 800);
      } catch (err) {
        console.error("Verification error:", err);
        setStatus("error");
      }
    };

    verify();
  }, []);

  // Loader
  if (status === "checking" || redirecting) {
    return <NeonLoader text="Verifying your email…" />;
  }

  // ❌ Error
  if (status === "error") {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-[#0A0A0B] text-center px-4 text-gray-300">
        <h1 className="text-2xl font-semibold text-red-500 mb-2">Verification Failed</h1>
        <p className="text-sm text-gray-400 mb-6">
          The verification link may be invalid or expired.
        </p>
        <button
          onClick={() => navigate("/auth")}
          className="px-6 py-2 bg-emerald-500 rounded-lg text-white shadow hover:bg-emerald-600"
        >
          Return to Login
        </button>
      </div>
    );
  }

  // ⭐ Success
  return (
    <div className="relative flex flex-col items-center justify-center h-screen bg-[#0A0A0B] text-center overflow-hidden px-4">
      <ParticlesBg />

      {/* Pulse ring */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{
          scale: [0, 1.2, 1],
          opacity: [0, 1, 0.4],
          boxShadow: [
            "0 0 0px #10b981",
            "0 0 60px #10b981",
            "0 0 0px #a855f7",
          ]
        }}
        transition={{ duration: 1.2, ease: "easeInOut" }}
        onAnimationComplete={() => setShowPulse(false)}
        className="absolute w-64 h-64 rounded-full border-4 border-emerald-500 blur-3xl"
      />

      {/* Confetti */}
      {!showPulse && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="absolute inset-0 pointer-events-none"
        >
          {[...Array(40)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full"
              style={{
                width: `${Math.random() * 4 + 2}px`,
                height: `${Math.random() * 4 + 2}px`,
                backgroundColor: Math.random() > 0.5 ? "#10b981" : "#a855f7",
                left: "50%",
                top: "50%"
              }}
              initial={{ x: 0, y: 0, opacity: 1 }}
              animate={{
                x: (Math.random() - 0.5) * 500,
                y: (Math.random() - 0.5) * 500,
                opacity: 0
              }}
              transition={{
                duration: 2,
                delay: Math.random() * 0.5,
                ease: "easeOut"
              }}
            />
          ))}
        </motion.div>
      )}

      {/* Success Card */}
      <AnimatePresence>
        {!redirecting && (
          <motion.div
            key="card"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.6 }}
            className="bg-[#111113]/80 backdrop-blur-xl border border-emerald-500/40 rounded-2xl shadow-[0_0_20px_#10b981] p-8 max-w-md w-full z-10"
          >
            <div className="text-5xl mb-4">✅</div>

            <h1 className="text-2xl text-emerald-400 font-semibold mb-2">
              Email Verified!
            </h1>

            <p className="text-gray-400 text-sm mb-5">
              Your account is ready. Continue to your dashboard.
            </p>

            <button
              onClick={() => {
                setRedirecting(true);
                setTimeout(() => navigate("/dashboard"), 1200);
              }}
              className="w-full py-2 bg-gradient-to-r from-purple-500 to-emerald-500 rounded-lg text-white shadow hover:opacity-90 transition"
            >
              Continue to Dashboard
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
