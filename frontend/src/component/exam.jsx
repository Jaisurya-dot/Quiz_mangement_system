 import React, { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import {
  FiMoreVertical,
  FiTrash2,
  FiToggleLeft,
  FiToggleRight,
} from "react-icons/fi";

const cardColors = [
  "from-sky-500 to-indigo-500",
  "from-emerald-500 to-teal-500",
  "from-amber-500 to-orange-500",
  "from-rose-500 to-pink-500",
  "from-violet-500 to-fuchsia-500",
]; // example gradient stop pairs for cards using Tailwind's gradient utilities.[web:107][web:114]

const ExamCard = ({ exam, index, onToggleActive, onDelete }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const gradient = cardColors[index % cardColors.length];

  return (
    <div className="group relative flex flex-col rounded-3xl bg-white/90 p-1 shadow-[0_18px_45px_rgba(15,23,42,0.12)] ring-1 ring-slate-200/80 transition hover:-translate-y-1  h-55 hover:shadow-[0_22px_55px_rgba(15,23,42,0.18)]">
      {/* gradient strip */}
      <div
        className={`h-60 w-full rounded-2xl bg-gradient-to-r ${gradient} opacity-90`}
      />

      {/* content */}
      <div className="relative -mt-10 flex flex-col justify-between rounded-2xl bg-slate-950 text-slate-50 p-4">
        {/* subtle glow */}
        <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-indigo-500/30 blur-3xl" />

        {/* header */}
        <div className="relative flex items-start justify-between gap-2">
          <div>
            <h3 className="text-sm font-semibold text-slate-50 line-clamp-1">
              {exam.title}
            </h3>

            <p className="mt-1 text-xs text-slate-400 line-clamp-2">
              {exam.description}
            </p>
            
          </div>

          {/* actions menu */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-slate-200 shadow-sm hover:bg-white/15 focus:outline-none focus:ring-2 focus:ring-indigo-400/60"
            >
              <FiMoreVertical className="h-4 w-4" />
            </button>

            {menuOpen && (
              <div className="absolute right-0 mt-2 w-40 rounded-2xl border border-slate-700/60 bg-slate-900/95 shadow-xl text-xs text-slate-100 z-20">
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onToggleActive(exam);
                  }}
                  className="flex w-full items-center gap-2 px-3 py-2 hover:bg-slate-800/70"
                >
                  {exam.is_active ? (
                    <>
                      <FiToggleLeft className="h-4 w-4 text-amber-400" />
                      <span>Deactivate</span>
                    </>
                  ) : (
                    <>
                      <FiToggleRight className="h-4 w-4 text-emerald-400" />
                      <span>Activate</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onDelete(exam);
                  }}
                  className="flex w-full items-center gap-2 px-3 py-2 text-red-400 hover:bg-red-900/30"
                >
                  <FiTrash2 className="h-4 w-4" />
                  <span>Delete</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* footer info */}
        <div className="relative mt-4 flex items-center justify-between text-[11px] text-slate-300">
          <div className="flex flex-wrap gap-2">
            <span className="rounded-full bg-slate-800/80 px-2 py-0.5">
              {exam.duration} min
            </span>
            <span className="rounded-full bg-slate-800/80 px-2 py-0.5">
              {exam.total_marks} marks
            </span>
            <span className="rounded-full bg-slate-800/80 px-2 py-0.5">
              Pass {exam.pass_percentage}%
            </span>
          </div>
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium border ${
              exam.is_active
                ? "border-emerald-400/50 bg-emerald-500/15 text-emerald-200"
                : "border-slate-500/40 bg-slate-700/60 text-slate-200"
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                exam.is_active ? "bg-emerald-400" : "bg-slate-400"
              }`}
            />
            {exam.is_active ? "Active" : "Inactive"}
          </span>
        </div>
      </div>
    </div>
  );
};

const ExamRoom = () => {
  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(true);

  // fetch exams
  useEffect(() => {
    const fetchExams = async () => {
      try {
        const res = await axios.get("http://localhost:8000/api/exams");
        setExams(res.data);
      } catch (err) {
        console.error("Failed to fetch exams", err);
        toast.error("Failed to load exams");
      } finally {
        setLoading(false);
      }
    };
    fetchExams();
  }, []); // standard pattern: fetch in useEffect with empty deps.[web:23][web:26]

  // toggle active / inactive
  const handleToggleActive = async (exam) => {
    const newStatus = !exam.is_active;
    try {
      const res = await axios.patch(
        `http://localhost:8000/api/exams/${exam.id}/toggle-active`
      );
      setExams((prev) => prev.map((e) => (e.id === exam.id ? res.data : e)));
      toast.success(
        newStatus ? "Exam activated successfully" : "Exam deactivated"
      );
    } catch (err) {
      console.error("Failed to update exam status", err);
      toast.error("Could not update exam status");
    }
  };

  // delete exam
  const handleDelete = async (exam) => {
    if (!window.confirm("Delete this exam?")) return;
    try {
      await axios.delete(`http://localhost:8000/api/exams/${exam.id}`);
      setExams((prev) => prev.filter((e) => e.id !== exam.id));
      toast.success("Exam deleted");
    } catch (err) {
      console.error("Failed to delete exam", err);
      toast.error("Could not delete exam");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 text-slate-500">
        Loading exams...
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-slate-100 text-slate-950">
      <div className="mx-auto max-w-6xl px-4 py-8 md:px-8">
        {/* header */}
        <header className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-emerald-500">
              Exams
            </p>
            <h1 className="mt-1 text-3xl font-semibold tracking-tight">
              Exam Room
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Manage all your exams, toggle availability, and clean up old ones.
            </p>
          </div>
          <div className="flex items-center gap-2 text-[11px] text-slate-600">
            <span className="rounded-full border border-slate-200 bg-white px-3 py-1 shadow-sm">
              Total exams: {exams.length}
            </span>
          </div>
        </header>

        {/* content */}
        {exams.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-14 text-center">
            <p className="text-sm font-medium text-slate-700">
              No exams found.
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Create an exam to get started.
            </p>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {exams.map((exam, index) => (
              <ExamCard
                key={exam.id}
                exam={exam}
                index={index}
                onToggleActive={handleToggleActive}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ExamRoom;
