import React, { useState } from "react";
import { motion } from "framer-motion";
import { Camera, LogOut, ShieldCheck } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Settings() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("Demo Trader");
  const [bio, setBio] = useState(
    "Focused on process, discipline, and consistent journaling."
  );
  const [message, setMessage] = useState("");

  const handleSave = () => {
    setMessage("Demo settings saved locally for this session.");
    setTimeout(() => setMessage(""), 2500);
  };

  const handleExitDemo = () => {
    localStorage.removeItem("tradestein_demo_access");
    navigate("/auth", { replace: true });
  };

  return (
    <div className="relative min-h-screen bg-[#0B0C10] text-white flex flex-col items-center justify-center overflow-hidden px-5 py-10 pb-28">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(16,185,129,0.12),transparent_35%)]" />

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-lg bg-[#0D1117]/80 border border-white/10 backdrop-blur-xl rounded-3xl p-8 shadow-[0_0_30px_rgba(16,185,129,0.1)]"
      >
        <p className="text-xs uppercase tracking-[0.25em] text-emerald-400/80 text-center">
          Demo Settings
        </p>

        <h1 className="text-3xl font-bold mb-6 text-center">Settings</h1>

        <div className="flex flex-col items-center mb-6">
          <div className="relative">
            <div className="h-24 w-24 rounded-full bg-gradient-to-br from-emerald-500/30 to-cyan-500/20 flex items-center justify-center ring-1 ring-emerald-400/30">
              <span className="text-5xl">👤</span>
            </div>
            <button
              className="absolute bottom-2 right-2 bg-emerald-500 text-black p-2 rounded-full"
              title="Demo avatar"
            >
              <Camera size={16} />
            </button>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm text-gray-400 mb-1">Username</label>
            <input
              className="input"
              value={username}
              onChange={e => setUsername(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-1">Bio</label>
            <textarea
              className="input resize-none"
              rows={3}
              value={bio}
              onChange={e => setBio(e.target.value)}
            />
          </div>

          <div className="mt-6 border-t border-white/10 pt-6">
            <h2 className="text-lg font-semibold text-emerald-400 mb-3 flex items-center gap-2">
              <ShieldCheck size={18} />
              Portfolio Access
            </h2>

            <div className="bg-emerald-500/10 w-full text-center py-3 rounded-xl border border-emerald-400/20">
              <p className="text-emerald-400 font-semibold">Demo Mode Active</p>
              <p className="text-xs text-white/50 mt-1">
                No real account, database, or subscription required.
              </p>
            </div>
          </div>

          {message && (
            <p className="text-sm text-center text-emerald-400">{message}</p>
          )}

          <div className="flex justify-between items-center pt-6">
            <button
              onClick={handleSave}
              className="bg-emerald-500 hover:bg-emerald-400 text-black px-5 py-2 rounded-xl font-semibold transition"
            >
              Save Demo Settings
            </button>

            <button
              onClick={handleExitDemo}
              className="flex items-center gap-2 text-red-400 hover:text-red-300 transition"
            >
              <LogOut size={18} />
              Exit Demo
            </button>
          </div>
        </div>
      </motion.div>

      <style>{`
        .input {
          width: 100%;
          background: #10151C;
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 0.75rem;
          padding: 0.65rem 1rem;
          outline: none;
          color: white;
        }

        .input:focus {
          border-color: rgba(16,185,129,0.7);
          box-shadow: 0 0 0 3px rgba(16,185,129,0.12);
        }
      `}</style>
    </div>
  );
}