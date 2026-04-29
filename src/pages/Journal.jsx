import React, { useMemo, useState } from "react";
import { Save, Trash2 } from "lucide-react";
import { demoTrades } from "../data/demoTrades";

export default function Journal() {
  const [trades, setTrades] = useState(demoTrades);
  const [form, setForm] = useState({
    date: "",
    ticker: "",
    pnl: "",
    final_rr: "",
    emotions: "",
    confluences: "",
    done_right: "",
    done_wrong: "",
    what_to_improve: "",
  });

  const sortedTrades = useMemo(
    () => [...trades].sort((a, b) => new Date(b.date) - new Date(a.date)),
    [trades]
  );

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(current => ({ ...current, [name]: value }));
  };

  const handleAddTrade = e => {
    e.preventDefault();

    if (!form.date || !form.ticker) return;

    const newTrade = {
      id: Date.now(),
      date: form.date,
      ticker: form.ticker.toUpperCase(),
      pnl: Number(form.pnl) || 0,
      final_rr: Number(form.final_rr) || 0,
      emotions: form.emotions || "Focused",
      confluences: form.confluences,
      done_right: form.done_right,
      done_wrong: form.done_wrong,
      what_to_improve: form.what_to_improve,
    };

    setTrades(current => [newTrade, ...current]);

    setForm({
      date: "",
      ticker: "",
      pnl: "",
      final_rr: "",
      emotions: "",
      confluences: "",
      done_right: "",
      done_wrong: "",
      what_to_improve: "",
    });
  };

  const handleDelete = id => {
    setTrades(current => current.filter(trade => trade.id !== id));
  };

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-white px-6 py-8 pb-28">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <p className="text-xs uppercase tracking-[0.25em] text-emerald-400/80">
            Demo Journal
          </p>
          <h1 className="text-3xl font-bold text-emerald-400">
            Trading Journal
          </h1>
          <p className="mt-2 text-gray-400">
            Add demo trades, review decisions, and track trading psychology.
            Data in this portfolio version is sample-only.
          </p>
        </div>

        <form
          onSubmit={handleAddTrade}
          className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 shadow-lg"
        >
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Field label="Date">
              <input
                name="date"
                type="date"
                value={form.date}
                onChange={handleChange}
                className="input"
              />
            </Field>

            <Field label="Symbol">
              <input
                name="ticker"
                value={form.ticker}
                onChange={handleChange}
                placeholder="EURUSD"
                className="input"
              />
            </Field>

            <Field label="P/L ($)">
              <input
                name="pnl"
                type="number"
                value={form.pnl}
                onChange={handleChange}
                placeholder="150"
                className="input"
              />
            </Field>

            <Field label="R:R">
              <input
                name="final_rr"
                type="number"
                value={form.final_rr}
                onChange={handleChange}
                placeholder="2.5"
                className="input"
              />
            </Field>
          </div>

          <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field label="Emotion">
              <input
                name="emotions"
                value={form.emotions}
                onChange={handleChange}
                placeholder="Calm / Focused"
                className="input"
              />
            </Field>

            <Field label="Confluences">
              <textarea
                name="confluences"
                value={form.confluences}
                onChange={handleChange}
                placeholder="Why did you take this setup?"
                className="textarea"
              />
            </Field>

            <Field label="Done Right">
              <textarea
                name="done_right"
                value={form.done_right}
                onChange={handleChange}
                placeholder="What went well?"
                className="textarea"
              />
            </Field>

            <Field label="Done Wrong">
              <textarea
                name="done_wrong"
                value={form.done_wrong}
                onChange={handleChange}
                placeholder="What could improve?"
                className="textarea"
              />
            </Field>

            <Field label="Next Improvement">
              <textarea
                name="what_to_improve"
                value={form.what_to_improve}
                onChange={handleChange}
                placeholder="What will you do differently next time?"
                className="textarea"
              />
            </Field>
          </div>

          <button className="mt-6 inline-flex items-center gap-2 rounded-full bg-emerald-500 px-7 py-3 text-black font-semibold hover:bg-emerald-400 transition">
            <Save size={18} />
            Add Demo Trade
          </button>
        </form>

        <h2 className="mt-10 mb-4 text-xl font-semibold">
          Journal Entries
        </h2>

        <div className="space-y-4">
          {sortedTrades.map(trade => {
            const isWin = Number(trade.pnl) >= 0;

            return (
              <article
                key={trade.id}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-sm text-gray-500">{trade.date}</p>
                    <h3 className="text-xl font-semibold">
                      {trade.ticker}{" "}
                      <span className={isWin ? "text-emerald-400" : "text-red-400"}>
                        {isWin ? "+" : ""}
                        ${Number(trade.pnl).toFixed(2)}
                      </span>
                    </h3>
                    <p className="text-sm text-gray-400">
                      R:R {Number(trade.final_rr || 0).toFixed(2)} •{" "}
                      {trade.emotions}
                    </p>
                  </div>

                  <button
                    onClick={() => handleDelete(trade.id)}
                    className="flex items-center gap-1 text-sm text-red-400 hover:text-red-300"
                  >
                    <Trash2 size={16} />
                    Delete
                  </button>
                </div>

                <div className="mt-4 grid md:grid-cols-2 gap-3">
                  {trade.confluences && (
                    <Note title="Confluences" text={trade.confluences} />
                  )}
                  {trade.done_right && (
                    <Note title="Done Right" text={trade.done_right} />
                  )}
                  {trade.done_wrong && (
                    <Note title="Done Wrong" text={trade.done_wrong} />
                  )}
                  {trade.what_to_improve && (
                    <Note title="What to Improve" text={trade.what_to_improve} />
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <style>{`
        .input,
        .textarea {
          width: 100%;
          border-radius: 0.9rem;
          border: 1px solid rgba(255,255,255,0.12);
          background: rgba(255,255,255,0.04);
          padding: 0.75rem 0.9rem;
          color: white;
          outline: none;
        }

        .input:focus,
        .textarea:focus {
          border-color: rgba(16,185,129,0.7);
          box-shadow: 0 0 0 3px rgba(16,185,129,0.12);
        }

        .textarea {
          min-height: 96px;
          resize: vertical;
        }
      `}</style>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-gray-400">
        {label}
      </span>
      {children}
    </label>
  );
}

function Note({ title, text }) {
  return (
    <div className="rounded-xl border border-white/10 bg-black/20 p-3">
      <p className="text-xs font-semibold text-emerald-400">{title}</p>
      <p className="mt-1 whitespace-pre-wrap text-sm text-gray-300">{text}</p>
    </div>
  );
}