 // QuestionsPage.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

const QuestionsPage = () => {
  const [exams, setExams] = useState([]);
  const [selectedExamId, setSelectedExamId] = useState("");
  const [questions, setQuestions] = useState([]);
  const [loadingExams, setLoadingExams] = useState(true);
  const [loadingQuestions, setLoadingQuestions] = useState(false);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    question: "",
    list_of_options: ["", "", "", ""],
    mark: 1,
    correct_option: "",
  });

  // Load exams for dropdown
  useEffect(() => {
    const fetchExams = async () => {
      try {
        const res = await axios.get("http://localhost:8000/api/exams");
        setExams(res.data);
      } catch (err) {
        console.error("Failed to load exams", err);
        toast.error("Failed to load exams");
      } finally {
        setLoadingExams(false);
      }
    };
    fetchExams();
  }, []); // typical useEffect+axios pattern for initial fetch.[web:23][web:35]

  // When exam changes, fetch questions for that exam_id
  const handleExamChange = async (e) => {
    const examId = e.target.value;
    setSelectedExamId(examId);
    setQuestions([]);

    if (!examId) return;

    setLoadingQuestions(true);
    try {
      const res = await axios.get(
        `http://localhost:8000/api/exams/${examId}/questions`
      );
      setQuestions(res.data);
    } catch (err) {
      console.error("Failed to load questions", err);
      toast.error("Failed to load questions");
    } finally {
      setLoadingQuestions(false);
    }
  };

  // Form handlers
  const handleFieldChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleOptionChange = (index, value) => {
    setForm((prev) => {
      const list = [...prev.list_of_options];
      list[index] = value;
      return { ...prev, list_of_options: list };
    });
  };

  // Create question for selected exam_id
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedExamId) {
      toast.error("Please select an exam first");
      return;
    }

    setSaving(true);
    try {
      const payload = {
        exam_id: Number(selectedExamId),
        question: form.question,
        list_of_options: form.list_of_options,
        mark: Number(form.mark),
        correct_option: form.correct_option,
      };

      const res = await axios.post(
        "http://localhost:8000/api/questions",
        payload
      );
      toast.success("Question created");

      setQuestions((prev) => [...prev, res.data]);

      setForm({
        question: "",
        list_of_options: ["", "", "", ""],
        mark: 1,
        correct_option: "",
      });
    } catch (err) {
      console.error("Failed to create question", err);
      toast.error("Failed to create question");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-gray-100 text-slate-950">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 md:px-8">
        {/* Header */}
        <header className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-emerald-500">
              Questions
            </p>
            <h1 className="text-2xl font-semibold tracking-tight">
              Question Manager
            </h1>
            <p className="mt-1 text-xs text-slate-500">
              Attach questions to exams and manage them in one place.
            </p>
          </div>
          <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] text-slate-600 shadow-sm">
            Admin · Exam Builder
          </span>
        </header>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1.1fr)]">
          {/* Left: exam select + form */}
          <section className="space-y-4">
            {/* Exam select card */}
            <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
              <div className="pointer-events-none absolute -top-24 -right-24 h-40 w-40 rounded-full bg-indigo-200/60 blur-3xl" />
              <div className="relative">
                <label className="block text-[11px] font-medium uppercase tracking-wide text-slate-700">
                  Select exam
                </label>
                <p className="mt-1 text-xs text-slate-500">
                  Questions you create will be linked to the chosen exam.
                </p>
                <select
                  value={selectedExamId}
                  onChange={handleExamChange}
                  className="mt-3 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-900 outline-none shadow-inner focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/40"
                >
                  <option value="">
                    {loadingExams ? "Loading exams..." : "-- Choose exam --"}
                  </option>
                  {exams.map((exam) => (
                    <option key={exam.id} value={exam.id}>
                      {exam.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Create question form */}
            {selectedExamId && (
              <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="mb-3 flex items-center justify-between">
                  <div>
                    <h2 className="text-sm font-semibold text-slate-900">
                      Add question
                    </h2>
                    <p className="mt-1 text-[11px] text-slate-500">
                      Exam ID: {selectedExamId}
                    </p>
                  </div>
                  <span className="rounded-full bg-indigo-100 px-3 py-1 text-[10px] font-medium text-indigo-700">
                    New item
                  </span>
                </div>

                <form onSubmit={handleSubmit} className="space-y-3 text-sm">
                  {/* Question */}
                  <div>
                    <label className="mb-1 block text-[11px] font-medium text-slate-800">
                      Question
                    </label>
                    <textarea
                      name="question"
                      value={form.question}
                      onChange={handleFieldChange}
                      rows={2}
                      className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 outline-none shadow-inner placeholder:text-slate-400 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/30"
                      placeholder="Type the question here..."
                      required
                    />
                  </div>

                  {/* Options */}
                  <div className="grid grid-cols-2 gap-3">
                    {form.list_of_options.map((opt, idx) => (
                      <div key={idx}>
                        <label className="mb-1 block text-[11px] font-medium text-slate-800">
                          Option {idx + 1}
                        </label>
                        <input
                          value={opt}
                          onChange={(e) =>
                            handleOptionChange(idx, e.target.value)
                          }
                          className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 outline-none shadow-inner placeholder:text-slate-400 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/30"
                          placeholder={`Choice ${idx + 1}`}
                          required
                        />
                      </div>
                    ))}
                  </div>

                  {/* Mark + correct option */}
                  <div className="grid grid-cols-[120px_minmax(0,1fr)] gap-3">
                    <div>
                      <label className="mb-1 block text-[11px] font-medium text-slate-800">
                        Mark
                      </label>
                      <input
                        type="number"
                        name="mark"
                        value={form.mark}
                        min={1}
                        onChange={handleFieldChange}
                        className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 outline-none shadow-inner focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/30"
                        required
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[11px] font-medium text-slate-800">
                        Correct option (exact text)
                      </label>
                      <input
                        name="correct_option"
                        value={form.correct_option}
                        onChange={handleFieldChange}
                        className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 outline-none shadow-inner placeholder:text-slate-400 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/30"
                        placeholder="Must match one option above"
                        required
                      />
                    </div>
                  </div>

                  <div className="flex justify-end pt-1">
                    <button
                      type="submit"
                      disabled={saving}
                      className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-500 to-violet-500 px-5 py-2 text-xs font-semibold text-white shadow-lg shadow-indigo-500/30 hover:from-indigo-600 hover:to-violet-600 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {saving ? "Saving..." : "Save Question"}
                    </button>
                  </div>
                </form>
              </div>
            )}
          </section>

          {/* Right: Questions list */}
          <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-3 flex items-center justify-between">
              <div>
                <h2 className="text-sm font-semibold text-slate-900">
                  Questions
                </h2>
                <p className="mt-1 text-[11px] text-slate-500">
                  Showing questions for the selected exam.
                </p>
              </div>
              <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[10px] text-slate-700">
                {questions.length} item
                {questions.length === 1 ? "" : "s"}
              </span>
            </div>

            {!selectedExamId ? (
              <p className="text-xs text-slate-500">
                Choose an exam to see its questions.
              </p>
            ) : loadingQuestions ? (
              <p className="text-xs text-slate-500">Loading questions...</p>
            ) : questions.length === 0 ? (
              <p className="text-xs text-slate-500">
                No questions yet. Add your first question on the left.
              </p>
            ) : (
              <ul className="space-y-3 text-sm">
                {questions.map((q) => (
                  <li
                    key={q.id}
                    className="rounded-2xl border border-slate-200 bg-slate-50 p-3.5 shadow-inner"
                  >
                    <div className="mb-1 flex items-center justify-between text-[11px] text-slate-500">
                      <span className="inline-flex items-center gap-1">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        Mark: {q.mark}
                      </span>
                      <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-medium text-emerald-700">
                        Correct: {q.correct_option}
                      </span>
                    </div>
                    <p className="mb-2 text-sm font-medium text-slate-900">
                      {q.question}
                    </p>
                    <ul className="grid grid-cols-2 gap-x-4 gap-y-1 text-[11px] text-slate-700">
                      {q.list_of_options.map((opt, idx) => (
                        <li key={idx}>• {opt}</li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};

export default QuestionsPage;
