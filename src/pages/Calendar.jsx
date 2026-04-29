import React, { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { demoTrades } from "../data/demoTrades";

const WEEKDAYS_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function fmtMoney(value) {
  const num = Number(value || 0);
  return `${num >= 0 ? "+" : "-"}$${Math.abs(num).toFixed(2)}`;
}

function toISO(date) {
  const copy = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  copy.setMinutes(copy.getMinutes() - copy.getTimezoneOffset());
  return copy.toISOString().slice(0, 10);
}

export default function Calendar() {
  const [current, setCurrent] = useState(new Date("2026-04-01"));
  const [selectedDay, setSelectedDay] = useState(null);

  const tradesByDate = useMemo(() => {
    return demoTrades.reduce((acc, trade) => {
      if (!acc[trade.date]) acc[trade.date] = [];
      acc[trade.date].push(trade);
      return acc;
    }, {});
  }, []);

  const days = useMemo(() => {
    const year = current.getFullYear();
    const month = current.getMonth();

    const first = new Date(year, month, 1);
    const last = new Date(year, month + 1, 0);

    const start = new Date(first);
    start.setDate(first.getDate() - first.getDay());

    const end = new Date(last);
    end.setDate(last.getDate() + (6 - last.getDay()));

    const output = [];

    for (let day = new Date(start); day <= end; day.setDate(day.getDate() + 1)) {
      const iso = toISO(day);

      output.push({
        date: new Date(day),
        iso,
        inMonth: day.getMonth() === month,
        trades: tradesByDate[iso] || [],
      });
    }

    return output;
  }, [current, tradesByDate]);

  const monthLabel = current.toLocaleString(undefined, {
    month: "long",
    year: "numeric",
  });

  const selectedTrades = selectedDay ? tradesByDate[selectedDay] || [] : [];
  const selectedPnL = selectedTrades.reduce(
    (sum, trade) => sum + Number(trade.pnl || 0),
    0
  );

  const monthTrades = days
    .filter(day => day.inMonth)
    .flatMap(day => day.trades);

  const monthPnL = monthTrades.reduce(
    (sum, trade) => sum + Number(trade.pnl || 0),
    0
  );

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-white px-5 py-8 pb-28">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6">
          <p className="text-xs uppercase tracking-[0.25em] text-emerald-400/80">
            Demo Calendar
          </p>
          <h1 className="text-3xl font-bold text-emerald-400">
            Trading Calendar
          </h1>
          <p className="mt-2 text-gray-400">
            Visualize demo trade activity by day and review P/L patterns.
          </p>
        </div>

        <div className="mb-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <StatCard title="Monthly P/L" value={fmtMoney(monthPnL)} positive={monthPnL >= 0} />
          <StatCard title="Trades This Month" value={monthTrades.length} />
          <StatCard title="Mode" value="Portfolio Demo" />
        </div>

        <div className="mb-4 flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-3 py-3">
          <button
            className="rounded-xl p-2 hover:bg-white/10"
            onClick={() =>
              setCurrent(new Date(current.getFullYear(), current.getMonth() - 1, 1))
            }
          >
            <ChevronLeft />
          </button>

          <div className="text-lg font-semibold">{monthLabel}</div>

          <button
            className="rounded-xl p-2 hover:bg-white/10"
            onClick={() =>
              setCurrent(new Date(current.getFullYear(), current.getMonth() + 1, 1))
            }
          >
            <ChevronRight />
          </button>
        </div>

        <div className="grid grid-cols-7 text-center text-xs text-gray-500 mb-2">
          {WEEKDAYS_SHORT.map(day => (
            <div key={day} className="py-1">
              {day}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-2">
          {days.map(day => {
            const pnl = day.trades.reduce(
              (sum, trade) => sum + Number(trade.pnl || 0),
              0
            );

            const positive = pnl >= 0;

            return (
              <button
                key={day.iso}
                onClick={() => day.inMonth && setSelectedDay(day.iso)}
                className={`min-h-[105px] rounded-2xl border p-3 text-left transition hover:scale-[1.01] ${
                  day.inMonth ? "opacity-100" : "opacity-35"
                }`}
                style={{
                  background: "rgba(255,255,255,0.035)",
                  borderColor: day.trades.length
                    ? positive
                      ? "rgba(16,185,129,0.35)"
                      : "rgba(239,68,68,0.35)"
                    : "rgba(255,255,255,0.08)",
                }}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-400">
                    {day.date.getDate()}
                  </span>

                  {day.trades.length > 0 && (
                    <span
                      className={`h-2.5 w-2.5 rounded-full ${
                        positive ? "bg-emerald-400" : "bg-red-400"
                      }`}
                    />
                  )}
                </div>

                {day.trades.slice(0, 2).map(trade => (
                  <div
                    key={trade.id}
                    className={`mt-2 truncate rounded-lg px-2 py-1 text-[11px] ${
                      Number(trade.pnl) >= 0
                        ? "bg-emerald-500/10 text-emerald-200"
                        : "bg-red-500/10 text-red-200"
                    }`}
                  >
                    {trade.ticker} {fmtMoney(trade.pnl)}
                  </div>
                ))}
              </button>
            );
          })}
        </div>

        {selectedDay && (
          <div className="fixed inset-0 z-50 flex items-end sm:items-center sm:justify-center bg-black/70 px-4">
            <div className="w-full max-w-lg rounded-t-3xl sm:rounded-3xl border border-white/10 bg-[#101418] p-5 shadow-xl">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">{selectedDay}</p>
                  <h2
                    className={`text-2xl font-bold ${
                      selectedPnL >= 0 ? "text-emerald-400" : "text-red-400"
                    }`}
                  >
                    {fmtMoney(selectedPnL)}
                  </h2>
                </div>

                <button
                  onClick={() => setSelectedDay(null)}
                  className="rounded-xl px-3 py-2 text-gray-400 hover:bg-white/10"
                >
                  Close
                </button>
              </div>

              {selectedTrades.length === 0 ? (
                <p className="text-gray-500">No demo trades on this day.</p>
              ) : (
                <div className="space-y-3">
                  {selectedTrades.map(trade => (
                    <div
                      key={trade.id}
                      className="rounded-2xl border border-white/10 bg-black/20 p-4"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-semibold">{trade.ticker}</h3>
                          <p className="text-sm text-gray-500">
                            {trade.entry_time || "—"} • R:R {trade.final_rr}
                          </p>
                        </div>

                        <p
                          className={
                            Number(trade.pnl) >= 0
                              ? "text-emerald-400 font-semibold"
                              : "text-red-400 font-semibold"
                          }
                        >
                          {fmtMoney(trade.pnl)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function StatCard({ title, value, positive }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
      <p className="text-sm text-gray-500">{title}</p>
      <h3
        className={`mt-1 text-2xl font-bold ${
          positive === undefined
            ? "text-white"
            : positive
            ? "text-emerald-400"
            : "text-red-400"
        }`}
      >
        {value}
      </h3>
    </div>
  );
}