import React, { useMemo, useState } from "react";
import {
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LabelList,
  LineChart,
  Line,
  ReferenceLine,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import { motion, AnimatePresence } from "framer-motion";
import { Listbox } from "@headlessui/react";
import { ChevronUpDownIcon, SunIcon, MoonIcon } from "@heroicons/react/24/outline";
import { demoTrades } from "../data/demoTrades";

const COLORS = {
  green: "#22c55e",
  red: "#ef4444",
  orange: "#f97316",
  cyan: "#06b6d4",
  violet: "#8b5cf6",
};

const weekdays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const slug = s => s.toLowerCase().replace(/\s+/g, "-");

export default function Analytics() {
  const [theme, setTheme] = useState("dark");
  const [filters, setFilters] = useState({
    pair: "All",
    session: "All",
    weekday: "All",
  });

  const trades = demoTrades;

  const sessionOf = time => {
    if (!time) return "Unknown";
    const [hour] = time.split(":").map(Number);
    if (hour >= 7 && hour < 12) return "Morning";
    if (hour >= 12 && hour < 16) return "Midday";
    if (hour >= 16 && hour <= 23) return "Afternoon/NY";
    return "Overnight";
  };

  const allPairs = useMemo(
    () => Array.from(new Set(trades.map(t => t.ticker.toUpperCase()))),
    [trades]
  );

  const filtered = useMemo(() => {
    return trades.filter(t => {
      const session = sessionOf(t.entry_time);
      const weekday = weekdays[new Date(t.date).getDay()];
      const pair = t.ticker.toUpperCase();

      return (
        (filters.pair === "All" || pair === filters.pair) &&
        (filters.session === "All" || session === filters.session) &&
        (filters.weekday === "All" || weekday === filters.weekday)
      );
    });
  }, [filters, trades]);

  const totalPnL = filtered.reduce((sum, trade) => sum + Number(trade.pnl || 0), 0);
  const wins = filtered.filter(trade => Number(trade.pnl) > 0).length;
  const winRate = filtered.length ? (wins / filtered.length) * 100 : 0;
  const avgRR =
    filtered.length > 0
      ? filtered.reduce((sum, trade) => sum + Number(trade.final_rr || 0), 0) /
        filtered.length
      : 0;

  const byPair = {};
  filtered.forEach(trade => {
    const pair = trade.ticker.toUpperCase();
    byPair[pair] = (byPair[pair] || 0) + Number(trade.pnl || 0);
  });

  const bestPair = Object.entries(byPair).sort((a, b) => b[1] - a[1])[0]?.[0] || "-";
  const weakestPair = Object.entries(byPair).sort((a, b) => a[1] - b[1])[0]?.[0] || "-";

  const pnlByPair = Object.entries(byPair).map(([name, value]) => ({ name, value }));

  const pnlBySession = ["Morning", "Midday", "Afternoon/NY", "Overnight"].map(session => ({
    name: session,
    value: filtered
      .filter(trade => sessionOf(trade.entry_time) === session)
      .reduce((sum, trade) => sum + Number(trade.pnl || 0), 0),
  }));

  const pnlByWeekday = weekdays.map(day => ({
    name: day,
    value: filtered
      .filter(trade => weekdays[new Date(trade.date).getDay()] === day)
      .reduce((sum, trade) => sum + Number(trade.pnl || 0), 0),
  }));

  const equityCurve = filtered.map((trade, index) => ({
    date: trade.date,
    equity: filtered
      .slice(0, index + 1)
      .reduce((sum, item) => sum + Number(item.pnl || 0), 0),
  }));

  const bestDay = [...pnlByWeekday].sort((a, b) => b.value - a.value)[0];
  const avgWinSize = wins > 0 ? totalPnL / wins : 0;
  const consistencyScore = Math.min(100, Math.max(0, Math.round(winRate * 0.8 + avgRR * 5)));

  const gradient = [COLORS.violet, COLORS.cyan];

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={theme}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
        className={`min-h-screen px-4 sm:px-6 py-6 pb-28 transition-colors duration-700 ${
          theme === "dark"
            ? "bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 text-gray-100"
            : "bg-gray-50 text-gray-900"
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-emerald-400/80">
              Demo Analytics
            </p>
            <h1 className="text-2xl font-bold">Performance Analytics</h1>
            <p className="text-sm opacity-70">
              Portfolio edition using sample trading data.
            </p>
          </div>

          <div className="flex flex-wrap justify-center sm:justify-end gap-3">
            <FilterDropdown
              label="Pair"
              options={["All", ...allPairs]}
              value={filters.pair}
              onChange={value => setFilters(current => ({ ...current, pair: value }))}
              theme={theme}
            />

            <FilterDropdown
              label="Session"
              options={["All", "Morning", "Midday", "Afternoon/NY", "Overnight"]}
              value={filters.session}
              onChange={value => setFilters(current => ({ ...current, session: value }))}
              theme={theme}
            />

            <FilterDropdown
              label="Weekday"
              options={["All", ...weekdays]}
              value={filters.weekday}
              onChange={value => setFilters(current => ({ ...current, weekday: value }))}
              theme={theme}
            />

            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="p-2 rounded-xl border hover:scale-105 transition"
              style={{
                background: theme === "dark" ? "rgba(255,255,255,0.08)" : "#fff",
                borderColor:
                  theme === "dark" ? "rgba(255,255,255,0.15)" : "rgba(0,0,0,0.1)",
              }}
            >
              {theme === "dark" ? (
                <SunIcon className="h-5 w-5 text-yellow-400" />
              ) : (
                <MoonIcon className="h-5 w-5 text-gray-600" />
              )}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-6">
          <Stat
            title="Total PnL"
            value={`$${Math.abs(totalPnL).toFixed(2)}`}
            color={totalPnL >= 0 ? COLORS.green : COLORS.red}
          />
          <Stat title="Win Rate" value={`${winRate.toFixed(1)}%`} color={COLORS.cyan} />
          <Stat title="Average R:R" value={avgRR.toFixed(2)} color={COLORS.violet} />
          <Stat title="Best Pair" value={bestPair} color={COLORS.orange} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          <BarChartCard title="PnL by Pair" data={pnlByPair} gradient={gradient} theme={theme} />
          <BarChartCard title="Performance by Session" data={pnlBySession} gradient={gradient} theme={theme} />
          <BarChartCard title="Performance by Weekday" data={pnlByWeekday} gradient={gradient} theme={theme} />
          <LineChartCard title="Equity Curve" data={equityCurve} stroke={gradient[0]} theme={theme} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 mt-6">
          <WinLossChart wins={wins} total={filtered.length} theme={theme} />
          <InsightsCard
            bestDay={bestDay}
            avgWinSize={avgWinSize}
            weakestPair={weakestPair}
            bestPair={bestPair}
            score={consistencyScore}
            theme={theme}
          />
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

function Stat({ title, value, color }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="p-4 sm:p-5 rounded-2xl shadow border backdrop-blur"
      style={{
        background: "rgba(255,255,255,0.05)",
        borderColor: "rgba(255,255,255,0.1)",
      }}
    >
      <p className="text-xs sm:text-sm text-gray-400">{title}</p>
      <h2 className="text-lg sm:text-2xl font-bold mt-1" style={{ color }}>
        {value}
      </h2>
    </motion.div>
  );
}

function FilterDropdown({ label, options, value, onChange, theme }) {
  return (
    <div className="flex flex-col">
      <label className="text-xs opacity-70 mb-1">{label}</label>

      <Listbox value={value} onChange={onChange}>
        <div className="relative w-36">
          <Listbox.Button
            className="w-full border rounded-xl px-3 py-2 text-left shadow-sm flex items-center justify-between"
            style={{
              background: theme === "dark" ? "rgba(255,255,255,0.05)" : "#fff",
              borderColor:
                theme === "dark" ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)",
            }}
          >
            <span className="truncate">{value}</span>
            <ChevronUpDownIcon className="h-4 w-4 opacity-70" />
          </Listbox.Button>

          <Listbox.Options
            className="absolute mt-1 w-full rounded-xl border shadow-lg z-10 max-h-60 overflow-auto"
            style={{
              background: theme === "dark" ? "rgba(20,24,33,0.98)" : "#fff",
              borderColor:
                theme === "dark" ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)",
            }}
          >
            {options.map(option => (
              <Listbox.Option
                key={option}
                value={option}
                className="px-3 py-2 text-sm cursor-pointer hover:bg-emerald-500/10"
              >
                {option}
              </Listbox.Option>
            ))}
          </Listbox.Options>
        </div>
      </Listbox>
    </div>
  );
}

function BarChartCard({ title, data, gradient, theme }) {
  return (
    <ChartShell title={title} theme={theme}>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data}>
          <defs>
            <linearGradient id={`grad-${slug(title)}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={gradient[0]} stopOpacity={0.9} />
              <stop offset="100%" stopColor={gradient[1]} stopOpacity={0.4} />
            </linearGradient>
          </defs>

          <CartesianGrid
            stroke={theme === "dark" ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)"}
            vertical={false}
          />

          <XAxis dataKey="name" stroke={theme === "dark" ? "#9CA3AF" : "#4B5563"} />
          <YAxis stroke={theme === "dark" ? "#9CA3AF" : "#4B5563"} />

          <Tooltip
            contentStyle={{
              background: theme === "dark" ? "rgba(17,24,39,0.95)" : "#f3f4f6",
              borderRadius: "8px",
              color: theme === "dark" ? "#e5e7eb" : "#111827",
              border: "none",
            }}
          />

          <Bar dataKey="value" fill={`url(#grad-${slug(title)})`} radius={[8, 8, 0, 0]}>
            <LabelList
              dataKey="value"
              position="top"
              fill={theme === "dark" ? "#e5e7eb" : "#111827"}
              fontSize={12}
            />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </ChartShell>
  );
}

function LineChartCard({ title, data, stroke, theme }) {
  return (
    <ChartShell title={title} theme={theme}>
      <ResponsiveContainer width="100%" height={220}>
        <LineChart data={data}>
          <CartesianGrid
            stroke={theme === "dark" ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)"}
            vertical={false}
          />

          <XAxis dataKey="date" stroke={theme === "dark" ? "#9CA3AF" : "#4B5563"} />
          <YAxis stroke={theme === "dark" ? "#9CA3AF" : "#4B5563"} />

          <Tooltip
            contentStyle={{
              background: theme === "dark" ? "rgba(17,24,39,0.95)" : "#f3f4f6",
              borderRadius: "8px",
              color: theme === "dark" ? "#e5e7eb" : "#111827",
              border: "none",
            }}
          />

          <Line type="monotone" dataKey="equity" stroke={stroke} strokeWidth={3} dot={false} />
          <ReferenceLine y={0} stroke="rgba(255,255,255,0.1)" />
        </LineChart>
      </ResponsiveContainer>
    </ChartShell>
  );
}

function ChartShell({ title, theme, children }) {
  return (
    <div
      className="p-4 sm:p-5 rounded-2xl border backdrop-blur shadow-lg"
      style={{
        background: theme === "dark" ? "rgba(21,25,34,0.7)" : "#fff",
        borderColor: theme === "dark" ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)",
      }}
    >
      <h2 className="text-base sm:text-lg font-semibold mb-3">{title}</h2>
      {children}
    </div>
  );
}

function WinLossChart({ wins, total, theme }) {
  const data = [
    { name: "Wins", value: wins },
    { name: "Losses", value: total - wins },
  ];

  const chartColors = [
    theme === "dark" ? "#10b981" : "#16a34a",
    theme === "dark" ? "#ef4444" : "#dc2626",
  ];

  return (
    <ChartShell title="Win vs Loss" theme={theme}>
      <ResponsiveContainer width="100%" height={220}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            outerRadius={85}
            paddingAngle={3}
            dataKey="value"
            label={({ name, value, percent }) =>
              `${name}: ${value} (${(percent * 100).toFixed(0)}%)`
            }
            labelLine={false}
          >
            {data.map((_, index) => (
              <Cell key={index} fill={chartColors[index]} />
            ))}
          </Pie>

          <Tooltip />
          <Legend verticalAlign="bottom" height={36} />
        </PieChart>
      </ResponsiveContainer>
    </ChartShell>
  );
}

function InsightsCard({ bestDay, avgWinSize, weakestPair, bestPair, score, theme }) {
  const ringColor = score > 70 ? "#10b981" : score > 40 ? "#facc15" : "#ef4444";

  return (
    <ChartShell title="Performance Insights" theme={theme}>
      <div className="flex flex-col items-center justify-center text-center">
        <p>
          Best Day:{" "}
          <span className="font-semibold text-green-400">
            {bestDay?.name}
          </span>{" "}
          (${bestDay?.value.toFixed(2)})
        </p>
        <p>
          Avg Win Size:{" "}
          <span className="font-semibold text-cyan-400">
            ${avgWinSize.toFixed(2)}
          </span>
        </p>
        <p>
          Weakest Pair:{" "}
          <span className="font-semibold text-red-400">{weakestPair}</span>
        </p>
        <p>
          Best Pair:{" "}
          <span className="font-semibold text-yellow-400">{bestPair}</span>
        </p>

        <div className="mt-6 relative w-24 h-24 flex items-center justify-center">
          <svg className="absolute inset-0" viewBox="0 0 36 36">
            <path
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              fill="none"
              stroke={ringColor}
              strokeWidth="2.5"
              strokeDasharray={`${score}, 100`}
              strokeLinecap="round"
            />
          </svg>
          <span className="text-lg font-bold">{score}%</span>
        </div>

        <p className="text-xs mt-1 text-gray-400">Consistency Score</p>
      </div>
    </ChartShell>
  );
}