import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import {
  Quote,
  ChevronDown,
  BarChart3,
  NotebookPen,
  TrendingUp,
  LogOut,
} from "lucide-react";

import { useSupabaseTrades } from "../../lib/useSupabaseTrades";
import CumulativeGraph from "./CumulativeGraph";
import RecentTradesModern from "./RecentTradesModern";

export default function Dashboard() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const { trades, syncStatus } = useSupabaseTrades();

  const flatTrades = useMemo(
    () => (trades ? Object.values(trades).flat() : []),
    [trades]
  );

  const totalProfit = flatTrades.reduce(
    (sum, trade) => sum + (Number(trade.pnl) || 0),
    0
  );

  const totalTrades = flatTrades.length;
  const winningTrades = flatTrades.filter(trade => Number(trade.pnl) > 0).length;
  const winRate = totalTrades > 0 ? (winningTrades / totalTrades) * 100 : 0;

  const avgRR =
    flatTrades.reduce((sum, trade) => sum + (Number(trade.final_rr) || 0), 0) /
    (totalTrades || 1);

  const todayPL = flatTrades.slice(-2).reduce(
    (sum, trade) => sum + (Number(trade.pnl) || 0),
    0
  );

  const lastTrade = flatTrades.at(-1);
  const lastEmotion = lastTrade?.emotions || "Calm / Focused";

  const quote = "Discipline is your true edge.";

  const handleExitDemo = () => {
    localStorage.removeItem("tradestein_demo_access");
    navigate("/auth", { replace: true });
  };

  return (
    <div className="relative min-h-screen bg-[#0A0A0B] text-white p-6 pb-28 flex flex-col overflow-hidden">
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_top_left,rgba(16,185,129,0.12),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(168,85,247,0.1),transparent_35%)]" />

      <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-emerald-400/80">
            Portfolio Demo
          </p>
          <h1 className="text-3xl font-bold text-emerald-400 drop-shadow">
            Tradestein Lite
          </h1>
        </div>

        <div className="flex items-center gap-4">
          <SyncStatusIndicator status={syncStatus} />

          <div className="relative">
            <button
              onClick={() => setMenuOpen(open => !open)}
              className="flex items-center gap-3 glass-card px-3 py-2 rounded-2xl hover:border-emerald-500/40 transition"
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-400 flex items-center justify-center text-black font-bold">
                D
              </div>

              <div className="text-left hidden sm:block">
                <p className="text-sm font-medium leading-tight">Demo Trader</p>
                <p className="text-[11px] text-gray-500 leading-tight">
                  Recruiter Preview
                </p>
              </div>

              <ChevronDown className="w-4 h-4 text-gray-400" />
            </button>

            <AnimatePresence>
              {menuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className="absolute right-0 mt-2 w-48 glass-card rounded-xl border border-neutral-800 overflow-hidden z-20"
                >
                  <Link to="/journal" onClick={() => setMenuOpen(false)}>
                    <ItemBtn icon={<NotebookPen size={15} />}>Journal</ItemBtn>
                  </Link>
                  <Link to="/analytics" onClick={() => setMenuOpen(false)}>
                    <ItemBtn icon={<BarChart3 size={15} />}>Analytics</ItemBtn>
                  </Link>
                  <div className="h-px bg-white/10" />
                  <ItemBtn danger icon={<LogOut size={15} />} onClick={handleExitDemo}>
                    Exit demo
                  </ItemBtn>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <div className="relative z-10 grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Metric title="Total Profit" value={`$${totalProfit.toFixed(2)}`} />
        <Metric title="Win Rate" value={`${winRate.toFixed(1)}%`}>
          <WinRateRing percentage={winRate} />
        </Metric>
        <Metric title="Avg R:R" value={avgRR.toFixed(2)} />
        <Metric title="Total Trades" value={totalTrades} />
      </div>

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <Card className="lg:col-span-2">
          <CumulativeGraph trades={flatTrades} />
        </Card>

        <Card>
          <RecentTradesModern trades={flatTrades} />
        </Card>
      </div>

      <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6 mt-auto">
        <Card>
          <h2 className="text-lg font-semibold mb-3 text-gray-300">
            Daily Snapshot
          </h2>

          <div className="space-y-2 text-sm">
            <p>
              Sample P/L:{" "}
              <span
                className={`font-semibold ${
                  todayPL >= 0 ? "text-emerald-400" : "text-red-400"
                }`}
              >
                {todayPL >= 0 ? "+" : ""}${todayPL.toFixed(2)}
              </span>
            </p>
            <p>Trades Tracked: {totalTrades}</p>
            <p>Mode: Portfolio demo</p>
          </div>
        </Card>

        <Card>
          <h2 className="text-lg font-semibold mb-3 text-gray-300">
            Psychology
          </h2>

          <div className="space-y-2 text-sm">
            <p>
              Last Trade Emotion:{" "}
              <span className="text-yellow-400 font-medium">{lastEmotion}</span>
            </p>
            <p>
              Discipline:{" "}
              <span className="text-emerald-400 font-medium">
                Process focused
              </span>
            </p>
          </div>
        </Card>

        <motion.div
          whileHover={{ scale: 1.02 }}
          className="glass-card rounded-2xl p-5 flex items-center justify-between border border-emerald-400/20"
        >
          <div className="flex items-center gap-3">
            <Quote className="text-emerald-400 w-5 h-5" />
            <p className="italic text-gray-200 text-sm">{quote}</p>
          </div>

          <TrendingUp className="text-emerald-400 w-6 h-6" />
        </motion.div>
      </div>
    </div>
  );
}

const Metric = ({ title, value, children }) => (
  <div className="glass-card rounded-2xl p-5 border border-neutral-800 flex flex-col justify-between hover:border-emerald-500/40 transition-all relative overflow-hidden">
    <div>
      <h2 className="text-gray-400 text-sm">{title}</h2>
      <p className="text-2xl font-semibold mt-1">{value}</p>
      <p className="text-xs text-emerald-400 mt-1">Demo data</p>
    </div>
    {children}
  </div>
);

const Card = ({ children, className = "" }) => (
  <div
    className={`glass-card p-5 rounded-2xl border border-neutral-800 hover:border-emerald-500/40 transition-all ${className}`}
  >
    {children}
  </div>
);

const ItemBtn = ({ children, onClick, danger, icon }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center gap-2 text-left px-3 py-2 text-sm ${
      danger ? "text-red-400 hover:bg-red-500/10" : "hover:bg-white/5"
    }`}
  >
    {icon}
    {children}
  </button>
);

const SyncStatusIndicator = ({ status }) => {
  const text = status === "demo" ? "Demo Mode" : "Ready";
  return <p className="text-sm text-emerald-400">Status: {text}</p>;
};

const WinRateRing = ({ percentage }) => {
  const radius = 22;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(100, percentage));
  const offset = circumference - (clamped / 100) * circumference;

  return (
    <div className="absolute right-4 top-4">
      <svg className="w-16 h-16" viewBox="0 0 60 60">
        <circle
          cx="30"
          cy="30"
          r={radius}
          stroke="#1f2937"
          strokeWidth="6"
          fill="none"
        />

        <motion.circle
          cx="30"
          cy="30"
          r={radius}
          stroke="#10b981"
          strokeWidth="6"
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.4, ease: "easeOut" }}
        />

        <text
          x="50%"
          y="52%"
          textAnchor="middle"
          className="text-sm font-bold fill-white"
        >
          {clamped.toFixed(0)}%
        </text>
      </svg>
    </div>
  );
};

const style = document.createElement("style");
style.innerHTML = `
.glass-card {
  background: rgba(18,18,18,0.4);
  backdrop-filter: blur(12px);
  box-shadow: 0 0 25px rgba(0,255,200,0.05);
  border: 1px solid rgba(255,255,255,0.06);
  border-radius: 16px;
}`;
document.head.appendChild(style);