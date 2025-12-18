import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiActivity, FiAward } from "react-icons/fi";

const ActiveExamsPage = () => {
  const [exams, setExams] = useState([]);
  const [results, setResults] = useState([]);
  const [view, setView] = useState("exams"); // "exams" | "results"
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Temporary user ID for demonstration
  const userId = 1;

  const formatDate = (iso) => {
    if (!iso) return "-";
    const d = new Date(iso);
    return d.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const fetchActiveExams = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:8000/api/exams/active");
      if (!res.ok) throw new Error("Failed to load active exams");
      const data = await res.json();
      setExams(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchResults = async () => {
    setLoading(true);
    try {
      const res = await fetch(`http://localhost:8000/api/users/${userId}/results`);
      if (!res.ok) throw new Error("Failed to load results");
      const data = await res.json();
      setResults(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (view === "exams") {
      fetchActiveExams();
    } else {
      fetchResults();
    }
  }, [view]);

  const colors = [
    "bg-sky-500",
    "bg-indigo-500",
    "bg-emerald-500",
    "bg-amber-500",
    "bg-rose-500",
  ];

  return (
    <div className="min-h-screen w-full text-slate-950/95 bg-gray-50 flex justify-center px-4 py-10">
      <div className="w-full max-w-5xl">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-indigo-500 font-bold">
              Student Portal
            </p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
              {view === "exams" ? "Active Exam Schedule" : "My Results History"}
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              {view === "exams"
                ? "Select an exam below to start."
                : "Review your past performance and scores."}
            </p>
          </div>

          <div className="flex bg-white p-1 rounded-xl shadow-sm border border-slate-200">
            <button
              onClick={() => setView("exams")}
              className={`
                    flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all
                    ${view === "exams"
                  ? "bg-indigo-50 text-indigo-600 shadow-sm"
                  : "text-slate-500 hover:text-slate-700 hover:bg-slate-50"}
                `}
            >
              <FiActivity /> Live Exams
            </button>
            <button
              onClick={() => setView("results")}
              className={`
                    flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all
                    ${view === "results"
                  ? "bg-indigo-50 text-indigo-600 shadow-sm"
                  : "text-slate-500 hover:text-slate-700 hover:bg-slate-50"}
                `}
            >
              <FiAward /> My Results
            </button>
          </div>
        </div>

        {loading && (
          <div className="flex items-center justify-center py-20">
            <div className="h-10 w-10 animate-spin rounded-full border-2 border-indigo-500 border-t-transparent" />
          </div>
        )}

        {!loading && view === "exams" && (
          <>
            {exams.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-14 text-center">
                <p className="text-sm font-medium text-slate-700">No active exams right now</p>
                <p className="mt-1 text-xs text-slate-400">Once an exam is activated, it will appear here.</p>
              </div>
            ) : (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {exams.map((exam, index) => {
                  const color = colors[index % colors.length];
                  return (
                    <article
                      key={exam.id || exam.title}
                      onClick={() => navigate(`/take/${exam.id}`)}
                      className="group cursor-pointer relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 p-4 shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl"
                    >
                      <div className={`w-full h-32 rounded-lg ${color} relative overflow-hidden`}>
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent" />
                      </div>
                      <div className="mt-4">
                        <h2 className="text-lg font-bold tracking-tight text-white line-clamp-1">
                          {exam.title}
                        </h2>
                        <p className="text-xs text-slate-400 mt-1 line-clamp-2">{exam.description}</p>
                      </div>
                      <div className="mt-4 flex items-center justify-between text-xs pt-4 border-t border-slate-800">
                        <span className="flex items-center gap-1 text-emerald-400 font-medium">
                          <div className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          Active
                        </span>
                        <span className="text-slate-500">
                          {formatDate(exam.created_at)}
                        </span>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </>
        )}

        {!loading && view === "results" && (
          <>
            {results.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-14 text-center">
                <p className="text-sm font-medium text-slate-700">No results found</p>
                <p className="mt-1 text-xs text-slate-400">Take an exam to see your history here.</p>
              </div>
            ) : (
              <div className="grid gap-4">
                {results.map((res) => (
                  <div key={res.id} className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:shadow-md transition-shadow">
                    <div>
                      <h3 className="font-semibold text-slate-900 text-lg">{res.exam_title}</h3>
                      <p className="text-sm text-slate-500">Submitted on {formatDate(res.created_at)}</p>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="text-right">
                        <div className="text-xs text-slate-400 uppercase font-semibold">Score</div>
                        <div className="font-bold text-xl text-indigo-600">{res.score} <span className="text-slate-400 text-sm">/ {res.total_marks}</span></div>
                      </div>
                      <div className={`
                                        px-4 py-1.5 rounded-full text-sm font-bold border
                                        ${res.passed
                          ? 'bg-green-50 text-green-600 border-green-200'
                          : 'bg-red-50 text-red-600 border-red-200'}
                                     `}>
                        {res.passed ? "Passed" : "Failed"}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

      </div>
    </div>
  );
};

export default ActiveExamsPage;
