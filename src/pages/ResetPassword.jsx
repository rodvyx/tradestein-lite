import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabaseClient";
import NeonLoader from "../components/ui/NeonLoader";
import ParticlesBg from "../components/ParticlesBg";

export default function ResetPassword() {
  const navigate = useNavigate();

  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [redirecting, setRedirecting] = useState(false);
  const [message, setMessage] = useState("");

  const handlePasswordReset = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      // Update password
      const { error } = await supabase.auth.updateUser({ password });
      if (error) throw error;

      setMessage("✅ Password updated! Redirecting to login...");
      
      // Force logout & redirect
      await supabase.auth.signOut();

      setRedirecting(true);
      setTimeout(() => navigate("/auth"), 1500);

    } catch (err) {
      setMessage("❌ " + err.message);
    } finally {
      setLoading(false);
    }
  };

  // Loader when updating or redirecting
  if (loading || redirecting) {
    return (
      <NeonLoader
        text={redirecting ? "Redirecting to login..." : "Updating password..."}
      />
    );
  }

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-[#0A0A0B] text-white overflow-hidden">
      <ParticlesBg />

      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-[#0D1117]/80 backdrop-blur-2xl border border-emerald-500/20 
        rounded-2xl p-8 w-[90%] max-w-md text-center shadow-[0_0_40px_rgba(16,185,129,0.15)]"
      >
        <h1 className="text-3xl font-bold text-emerald-400 mb-6">
          Reset Password
        </h1>

        <form onSubmit={handlePasswordReset} className="space-y-5">
          <div className="text-left">
            <label className="text-sm text-gray-400 mb-2 block">
              New Password
            </label>

            <input
              type="password"
              value={password}
              required
              placeholder="Enter new password"
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 bg-[#10151C] border border-emerald-400/30 
              rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none text-white placeholder-gray-500"
            />
          </div>

          <motion.button
            whileTap={{ scale: 0.96 }}
            disabled={loading}
            type="submit"
            className="w-full bg-emerald-500 hover:bg-emerald-400 text-black font-semibold py-2 
            rounded-xl shadow-[0_0_15px_rgba(16,185,129,0.4)] transition"
          >
            Update Password
          </motion.button>
        </form>

        {/* Message */}
        {message && (
          <div className="mt-6 text-sm text-gray-300">{message}</div>
        )}

        {/* Manual fallback login button */}
        {!redirecting && (
          <button
            onClick={() => navigate("/auth")}
            className="mt-6 px-5 py-2 bg-transparent border border-emerald-400/40 
            rounded-lg text-emerald-400 hover:bg-emerald-500 hover:text-black 
            transition-all shadow-[0_0_10px_rgba(16,185,129,0.3)]"
          >
            Back to Login
          </button>
        )}
      </motion.div>
    </div>
  );
}
