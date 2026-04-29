import React, { useMemo, useState } from "react";
import {
  User,
  Flame,
  Crown,
  Target,
  LineChart,
  CalendarDays,
  Star,
  Trophy,
  Percent,
  TrendingUp,
  TrendingDown,
  NotebookPen,
} from "lucide-react";
import { demoTrades } from "../data/demoTrades";

const fmtMoney = n =>
  (Number(n) || 0).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

export default function Profile() {
  const [focusNote, setFocusNote] = useState(
    "Focus this week: wait for confirmation, respect risk, and review every losing trade."
  );

  const totals = useMemo(() => {
    const pnl = demoTrades.map(t => Number(t.pnl) || 0);
    const totalProfit = pnl.reduce((a, b) => a + b, 0);
    const winRate = (pnl.filter(p => p > 0).length / pnl.length) * 100;
    const best = Math.max(...pnl);
    const worst = Math.min(...pnl);

    return {
      totalTrades: demoTrades.length,
      totalProfit,
      winRate,
      best,
      worst,
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-white py-10 px-4 pb-28">
      <div className="mx-auto w-full max-w-5xl space-y-8">
        <div className="rounded-3xl border border-white/10 bg-[#0D1117]/70 p-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="h-20 w-20 rounded-full bg-gradient-to-br from-emerald-500/30 to-cyan-500/20 ring-2 ring-emerald-500/40 flex items-center justify-center">
                <User size={38} className="text-emerald-400" />
              </div>

              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-emerald-400/80">
                  Demo Profile
                </p>
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl font-bold">Demo Trader</h1>
                  <span className="inline-flex items-center gap-1 text-xs px-2 py-1 rounded-full bg-gradient-to-r from-emerald-400 to-teal-500 text-black font-semibold">
                    <Crown size={14} /> Consistent
                  </span>
                </div>
                <p className="text-sm text-white/60">
                  Portfolio preview account using sample trading data.
                </p>
              </div>
            </div>

            <div className="min-w-[260px]">
              <div className="flex items-center justify-between text-xs text-white/60 mb-1">
                <span>Level 2</span>
                <span>XP: 85 / 120</span>
              </div>
              <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                <div className="h-full bg-gradient-to-r from-emerald-400 to-teal-500 w-[70%]" />
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <StatCard icon={LineChart} label="Total Trades" value={totals.totalTrades} />
          <StatCard icon={TrendingUp} label="Total Profit" value={`$${fmtMoney(totals.totalProfit)}`} />
          <StatCard icon={Percent} label="Win Rate" value={`${totals.winRate.toFixed(1)}%`} />
          <StatCard icon={Star} label="Best Trade" value={`$${fmtMoney(totals.best)}`} />
          <StatCard icon={TrendingDown} label="Worst Trade" value={`$${fmtMoney(totals.worst)}`} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="rounded-2xl border border-white/10 bg-[#0D1117]/70 p-6">
            <h3 className="font-semibold mb-3 flex items-center gap-2">
              <Flame size={18} className="text-emerald-400" /> Consistency
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <MiniStat label="Current Streak" value="4 Days" />
              <MiniStat label="Max Streak" value="9 Days" />
            </div>
            <p className="text-xs text-white/40 mt-3">
              Demo streaks represent trading consistency.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0D1117]/70 p-6 lg:col-span-2">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <CalendarDays size={18} className="text-emerald-400" />
              30-Day Activity
            </h3>
            <div className="grid grid-cols-15 gap-[6px]">
              {Array.from({ length: 30 }).map((_, index) => {
                const active = index % 3 !== 0;
                return (
                  <div
                    key={index}
                    className={`h-6 w-6 rounded-sm border border-white/10 ${
                      active ? "bg-emerald-400/50" : "bg-white/10"
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="rounded-2xl border border-white/10 bg-[#0D1117]/70 p-6">
            <h3 className="font-semibold mb-2 flex items-center gap-2">
              <NotebookPen size={18} className="text-emerald-400" /> Focus Note
            </h3>
            <textarea
              value={focusNote}
              onChange={e => setFocusNote(e.target.value)}
              className="w-full h-28 rounded-xl bg-transparent border border-white/10 px-3 py-2 text-sm focus:outline-none focus:border-emerald-400/40"
            />
            <p className="text-xs text-white/40 mt-2">Demo-only note.</p>
          </div>

          <InfoCard title="Daily Fuel" text="Process first. Profit follows." icon={Target} />
          <InfoCard title="Achievement" text="Risk Managed badge unlocked." icon={Trophy} />
        </div>
      </div>

      <style>{`
        .grid-cols-15 { grid-template-columns: repeat(15, minmax(0, 1fr)); }
      `}</style>
    </div>
  );
}

function StatCard({ icon: Icon, label, value }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#0D1117]/70 p-5">
      <div className="flex items-center gap-2 text-white/60 text-sm">
        <Icon size={16} className="text-emerald-400" /> {label}
      </div>
      <div className="text-xl font-semibold mt-1">{value}</div>
    </div>
  );
}

function MiniStat({ label, value }) {
  return (
    <div className="rounded-xl border border-white/10 bg-[#0F1520]/70 p-3">
      <p className="text-xs text-white/60">{label}</p>
      <p className="text-lg font-semibold">{value}</p>
    </div>
  );
}

function InfoCard({ title, text, icon: Icon }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#0D1117]/70 p-6">
      <h3 className="font-semibold mb-3 flex items-center gap-2">
        <Icon size={18} className="text-emerald-400" /> {title}
      </h3>
      <p className="text-emerald-300">{text}</p>
    </div>
  );
}