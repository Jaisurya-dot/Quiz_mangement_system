 import React, { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

const CreateExam = () => {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    title: "",
    description: "",
    duration: 0,
    total_marks: 0,
    pass_percentage: 0,
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]:
        name === "title" || name === "description" ? value : Number(value),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post("http://localhost:8000/api/exams", form);
      console.log("Created exam:", res.data);
      toast.success("Exam created successfully!");
      setOpen(false);
      setForm({
        title: "",
        description: "",
        duration: 0,
        total_marks: 0,
        pass_percentage: 0,
      });
    } catch (err) {
      console.error("Failed to create exam", err);
      toast.error("Failed to create exam");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Trigger button */}
      <button
        onClick={() => setOpen(true)}
        className="flex absolute right-10 items-center gap-2 rounded-lg bg-amber-400  px-4 py-2.5 text-sm font-semibold text-white shadow-md hover:shadow-lg hover:from-indigo-600 hover:to-violet-600 focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:ring-offset-2 focus:ring-offset-slate-900 active:scale-[0.98] transition"
      >
        <span>+ Create Exam</span>
      </button>

      {/* Modal */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-lg">
          <div className="relative w-full max-w-lg rounded-3xl bg-gradient-to-br from-slate-900/80 via-slate-900/60 to-slate-900/80 border border-white/10 shadow-2xl p-6 sm:p-8 text-slate-100">
            {/* top accent blur */}
            <div className="pointer-events-none absolute -top-24 -right-24 h-48 w-48 rounded-full bg-indigo-500/40 blur-3xl" />

            {/* header */}
            <div className="relative flex items-center justify-between mb-4">
              <div>
                <h2 className="text-xl font-semibold tracking-tight">
                  New Exam
                </h2>
                <p className="mt-1 text-xs text-slate-300">
                  Configure title, description and basic exam settings.
                </p>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="rounded-full border border-white/10 bg-white/5 px-2 py-1 text-xs text-slate-200 hover:bg-white/10"
              >
                Esc
              </button>
            </div>

            {/* form */}
            <form onSubmit={handleSubmit} className="relative mt-3 space-y-5">
              {/* title (floating label) */}
              <div className="relative">
                <input
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  placeholder=" "
                  className="peer w-full rounded-xl border border-white/15 bg-white/5 px-3.5 pb-2.5 pt-4 text-sm text-slate-50 shadow-sm outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/50"
                  required
                />
                <label className="pointer-events-none absolute left-3.5 top-2.5 origin-[0] -translate-y-1 scale-75 transform text-[11px] font-medium uppercase tracking-wide text-slate-300 transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-placeholder-shown:text-xs peer-focus:top-2.5 peer-focus:-translate-y-1 peer-focus:scale-75 peer-focus:text-indigo-300">
                  Title
                </label>
              </div>

              {/* description */}
              <div className="relative">
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  placeholder=" "
                  rows={3}
                  className="peer w-full resize-none rounded-xl border border-white/15 bg-white/5 px-3.5 pb-2.5 pt-4 text-sm text-slate-50 shadow-sm outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/50"
                  required
                />
                <label className="pointer-events-none absolute left-3.5 top-2.5 origin-[0] -translate-y-1 scale-75 transform text-[11px] font-medium uppercase tracking-wide text-slate-300 transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-placeholder-shown:text-xs peer-focus:top-2.5 peer-focus:-translate-y-1 peer-focus:scale-75 peer-focus:text-indigo-300">
                  Description
                </label>
              </div>

              {/* numeric fields */}
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="relative">
                  <input
                    type="number"
                    name="duration"
                    value={form.duration}
                    onChange={handleChange}
                    placeholder=" "
                    min={1}
                    className="peer w-full rounded-xl border border-white/15 bg-white/5 px-3.5 pb-2.5 pt-4 text-sm text-slate-50 shadow-sm outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/50"
                    required
                  />
                  <label className="pointer-events-none absolute left-3.5 top-2.5 origin-[0] -translate-y-1 scale-75 transform text-[11px] font-medium uppercase tracking-wide text-slate-300 transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-placeholder-shown:text-xs peer-focus:top-2.5 peer-focus:-translate-y-1 peer-focus:scale-75 peer-focus:text-indigo-300">
                    Duration (min)
                  </label>
                </div>

                <div className="relative">
                  <input
                    type="number"
                    name="total_marks"
                    value={form.total_marks}
                    onChange={handleChange}
                    placeholder=" "
                    min={1}
                    className="peer w-full rounded-xl border border-white/15 bg-white/5 px-3.5 pb-2.5 pt-4 text-sm text-slate-50 shadow-sm outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/50"
                    required
                  />
                  <label className="pointer-events-none absolute left-3.5 top-2.5 origin-[0] -translate-y-1 scale-75 transform text-[11px] font-medium uppercase tracking-wide text-slate-300 transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-placeholder-shown:text-xs peer-focus:top-2.5 peer-focus:-translate-y-1 peer-focus:scale-75 peer-focus:text-indigo-300">
                    Total Marks
                  </label>
                </div>

                <div className="relative">
                  <input
                    type="number"
                    name="pass_percentage"
                    value={form.pass_percentage}
                    onChange={handleChange}
                    placeholder=" "
                    min={0}
                    max={100}
                    className="peer w-full rounded-xl border border-white/15 bg-white/5 px-3.5 pb-2.5 pt-4 text-sm text-slate-50 shadow-sm outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/50"
                    required
                  />
                  <label className="pointer-events-none absolute left-3.5 top-2.5 origin-[0] -translate-y-1 scale-75 transform text-[11px] font-medium uppercase tracking-wide text-slate-300 transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-placeholder-shown:text-xs peer-focus:top-2.5 peer-focus:-translate-y-1 peer-focus:scale-75 peer-focus:text-indigo-300">
                    Pass %
                  </label>
                </div>
              </div>

              {/* footer buttons */}
              <div className="mt-6 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  disabled={loading}
                  className="rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-slate-200 hover:bg-white/10 disabled:opacity-60"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-500 px-5 py-2 text-xs font-semibold text-white shadow-lg shadow-indigo-500/30 hover:from-indigo-600 hover:to-violet-600 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {loading ? "Saving..." : "Save Exam"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default CreateExam;
