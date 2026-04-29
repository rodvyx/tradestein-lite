import React, { useMemo, useState } from "react";
import {
  PlusCircle,
  Target,
  Award,
  TrendingUp,
  Trophy,
  Star,
  CheckCircle2,
  X,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const initialGoals = [
  {
    id: 1,
    title: "Follow risk plan for 10 trades",
    description: "Do not exceed 1% risk per setup.",
    category: "Trading",
    deadline: "2026-04-30",
    progress: 70,
    completed: false,
  },
  {
    id: 2,
    title: "Review journal every weekend",
    description: "Summarize mistakes and improvements.",
    category: "Learning",
    deadline: "2026-05-05",
    progress: 100,
    completed: true,
  },
  {
    id: 3,
    title: "Improve execution discipline",
    description: "Wait for confirmation before entering trades.",
    category: "Personal",
    deadline: "2026-05-20",
    progress: 45,
    completed: false,
  },
];

const categories = ["Trading", "Learning", "Finance", "Personal"];

function clamp(num, min, max) {
  return Math.max(min, Math.min(max, num));
}

function computeXP(goals) {
  let base = 0;
  let bonus = 0;

  for (const goal of goals) {
    base += Math.floor(Number(goal.progress || 0) / 2);
    if (goal.completed) bonus += 50;
  }

  const totalXP = base + bonus;
  const level = Math.floor(totalXP / 120);
  const inLevel = totalXP % 120;

  return {
    totalXP,
    level,
    inLevel,
    need: 120,
    pct: (inLevel / 120) * 100,
  };
}

export default function Goals() {
  const [goals, setGoals] = useState(initialGoals);
  const [openModal, setOpenModal] = useState(false);
  const [activeCat, setActiveCat] = useState("All");
  const [reflection, setReflection] = useState(
    "This week I focused on patience, cleaner execution, and avoiding revenge trades."
  );

  const [form, setForm] = useState({
    title: "",
    description: "",
    deadline: "",
    progress: 0,
    category: "Trading",
  });

  const filteredGoals = useMemo(() => {
    if (activeCat === "All") return goals;
    return goals.filter(goal => goal.category === activeCat);
  }, [goals, activeCat]);

  const completed = filteredGoals.filter(goal => goal.completed).length;
  const avgProgress =
    filteredGoals.length > 0
      ? Math.round(
          filteredGoals.reduce((sum, goal) => sum + Number(goal.progress || 0), 0) /
            filteredGoals.length
        )
      : 0;

  const xp = useMemo(() => computeXP(goals), [goals]);

  const handleChange = event => {
    const { name, value } = event.target;
    setForm(current => ({ ...current, [name]: value }));
  };

  const addGoal = () => {
    if (!form.title) return;

    const progress = clamp(Number(form.progress || 0), 0, 100);

    setGoals(current => [
      {
        id: Date.now(),
        title: form.title,
        description: form.description,
        deadline: form.deadline || null,
        category: form.category,
        progress,
        completed: progress >= 100,
      },
      ...current,
    ]);

    setForm({
      title: "",
      description: "",
      deadline: "",
      progress: 0,
      category: "Trading",
    });

    setOpenModal(false);
  };

  const updateProgress = (id, nextProgress) => {
    setGoals(current =>
      current.map(goal => {
        if (goal.id !== id) return goal;

        const progress = clamp(nextProgress, 0, 100);

        return {
          ...goal,
          progress,
          completed: progress >= 100,
        };
      })
    );
  };

  const deleteGoal = id => {
    setGoals(current => current.filter(goal => goal.id !== id));
  };

  const badges = [
    {
      title: "First Step",
      desc: "Create your first goal",
      achieved: goals.length >= 1,
      icon: Star,
    },
    {
      title: "Finisher",
      desc: "Complete one goal",
      achieved: goals.some(goal => goal.completed),
      icon: CheckCircle2,
    },
    {
      title: "Grinder",
      desc: "Reach 150+ XP",
      achieved: xp.totalXP >= 150,
      icon: Trophy,
    },
  ];

  return (
    <div className="relative min-h-screen bg-[#0A0A0B] text-white px-5 py-8 pb-28">
      <div className="mx-auto max-w-5xl">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-emerald-400/80">
              Demo Goals
            </p>
            <h1 className="flex items-center gap-2 text-3xl font-bold text-emerald-400">
              <Target />
              Goals
            </h1>
            <p className="mt-2 text-gray-400">
              Track trading discipline, habits, and improvement targets.
            </p>
          </div>

          <div className="w-full sm:w-[340px]">
            <div className="mb-1 flex justify-between text-xs text-gray-500">
              <span>Level {xp.level}</span>
              <span>
                XP: {xp.inLevel} / {xp.need}
              </span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full bg-gradient-to-r from-emerald-400 to-teal-500"
                style={{ width: `${xp.pct}%` }}
              />
            </div>
          </div>
        </div>

        <div className="mb-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <StatCard icon={<Award />} label="Total Goals" value={filteredGoals.length} />
          <StatCard icon={<TrendingUp />} label="Completed" value={completed} />
          <StatCard icon={<Target />} label="Avg Progress" value={`${avgProgress}%`} />
        </div>

        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            <Chip active={activeCat === "All"} onClick={() => setActiveCat("All")}>
              All
            </Chip>
            {categories.map(category => (
              <Chip
                key={category}
                active={activeCat === category}
                onClick={() => setActiveCat(category)}
              >
                {category}
              </Chip>
            ))}
          </div>

          <button
            onClick={() => setOpenModal(true)}
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2 font-semibold text-black hover:bg-emerald-400"
          >
            <PlusCircle size={18} />
            New Goal
          </button>
        </div>

        <div className="mb-8 grid gap-4">
          {filteredGoals.map(goal => (
            <motion.div
              key={goal.id}
              whileHover={{ scale: 1.01 }}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-lg font-semibold text-emerald-400">
                      {goal.title}
                    </h3>
                    <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 text-xs text-emerald-200">
                      {goal.category}
                    </span>
                    {goal.completed && (
                      <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-xs text-emerald-200">
                        Completed
                      </span>
                    )}
                  </div>

                  <p className="mt-2 text-sm text-gray-400">{goal.description}</p>
                  <p className="mt-2 text-xs text-gray-500">
                    Deadline: {goal.deadline || "No deadline"}
                  </p>
                </div>

                <button
                  onClick={() => deleteGoal(goal.id)}
                  className="text-gray-500 hover:text-red-400"
                >
                  ✕
                </button>
              </div>

              <div className="mt-4">
                <div className="mb-1 flex justify-between text-xs text-gray-500">
                  <span>Progress</span>
                  <span>{goal.progress}%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full bg-emerald-400"
                    style={{ width: `${goal.progress}%` }}
                  />
                </div>

                <button
                  onClick={() => updateProgress(goal.id, goal.progress + 10)}
                  className="mt-3 rounded-lg border border-white/10 px-3 py-1 text-sm text-gray-300 hover:bg-white/10"
                >
                  +10% progress
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mb-8">
          <h3 className="mb-3 flex items-center gap-2 font-semibold text-emerald-400">
            <Trophy />
            Achievements
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {badges.map(({ title, desc, achieved, icon: Icon }) => (
              <div
                key={title}
                className={`rounded-2xl border p-4 ${
                  achieved
                    ? "border-emerald-500/40 bg-emerald-400/10"
                    : "border-white/10 bg-white/[0.03]"
                }`}
              >
                <div className="flex items-center gap-2">
                  <Icon size={17} className={achieved ? "text-emerald-400" : "text-gray-500"} />
                  <p className="font-semibold">{title}</p>
                </div>
                <p className="mt-1 text-xs text-gray-500">{desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
          <h3 className="mb-2 font-semibold text-gray-200">Weekly Reflection</h3>
          <textarea
            value={reflection}
            onChange={event => setReflection(event.target.value)}
            className="h-28 w-full rounded-xl border border-white/10 bg-black/20 px-3 py-2 text-sm outline-none focus:border-emerald-400/50"
            placeholder="What did you improve this week?"
          />
          <p className="mt-2 text-xs text-gray-500">
            Demo version stores this only in page state.
          </p>
        </div>
      </div>

      <AnimatePresence>
        {openModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 8 }}
              className="relative w-full max-w-md rounded-2xl border border-white/10 bg-[#101418] p-6"
            >
              <button
                onClick={() => setOpenModal(false)}
                className="absolute right-4 top-4 text-gray-500 hover:text-white"
              >
                <X size={18} />
              </button>

              <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-emerald-400">
                <PlusCircle size={18} />
                New Demo Goal
              </h3>

              <div className="space-y-3">
                <input
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  placeholder="Goal title"
                  className="input"
                />

                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Short description"
                  className="input h-24"
                />

                <input
                  name="deadline"
                  type="date"
                  value={form.deadline}
                  onChange={handleChange}
                  className="input"
                />

                <select
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  className="input"
                >
                  {categories.map(category => (
                    <option key={category}>{category}</option>
                  ))}
                </select>

                <input
                  name="progress"
                  type="number"
                  value={form.progress}
                  onChange={handleChange}
                  placeholder="Progress %"
                  className="input"
                />
              </div>

              <button
                onClick={addGoal}
                className="mt-5 w-full rounded-xl bg-emerald-500 py-3 font-semibold text-black hover:bg-emerald-400"
              >
                Add Goal
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <style>{`
        .input {
          width: 100%;
          border-radius: 0.9rem;
          border: 1px solid rgba(255,255,255,0.12);
          background: rgba(0,0,0,0.25);
          padding: 0.75rem 0.9rem;
          color: white;
          outline: none;
        }

        .input:focus {
          border-color: rgba(16,185,129,0.7);
        }
      `}</style>
    </div>
  );
}

function Chip({ active, children, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full border px-3 py-1 text-xs ${
        active
          ? "border-emerald-400/40 bg-emerald-500/20 text-emerald-200"
          : "border-white/10 bg-white/5 text-gray-300 hover:bg-white/10"
      }`}
    >
      {children}
    </button>
  );
}

function StatCard({ icon, label, value }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-center">
      <div className="mb-1 flex justify-center text-emerald-400">{icon}</div>
      <h3 className="text-xl font-bold">{value}</h3>
      <p className="text-sm text-gray-500">{label}</p>
    </div>
  );
}