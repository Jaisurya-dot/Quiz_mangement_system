import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FiCheckCircle, FiAlertCircle, FiClock } from 'react-icons/fi';

const API_BASE_URL = "http://localhost:8000/api";

const TakeExamPage = () => {
  const { examId } = useParams();
  const navigate = useNavigate();
  const [exam, setExam] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [answers, setAnswers] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);

  // We assume a fixed user for now given the current auth state
  // In a real app, this comes from auth context
  const userId = 1;

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch Exam Details
        const examRes = await fetch(`${API_BASE_URL}/exams/${examId}`);
        if (!examRes.ok) throw new Error("Failed to load exam details");
        const examData = await examRes.json();
        setExam(examData);

        // Fetch Questions
        const questionsRes = await fetch(`${API_BASE_URL}/exams/${examId}/questions/student`);
        if (!questionsRes.ok) throw new Error("Failed to load questions");
        const questionsData = await questionsRes.json();
        setQuestions(questionsData);

      } catch (error) {
        console.error(error);
        toast.error("Could not load exam data.");
        navigate('/user');
      } finally {
        setLoading(false);
      }
    };

    if (examId) {
      fetchData();
    }
  }, [examId, navigate]);

  const handleOptionChange = (questionId, option) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: option
    }));
  };

  const handleSubmit = async () => {
    // Validation precaution
    const answeredCount = Object.keys(answers).length;
    const totalCount = questions.length;

    if (answeredCount < totalCount) {
      if (!window.confirm(`You have answered ${answeredCount} out of ${totalCount} questions. Are you sure you want to submit?`)) {
        return;
      }
    }

    setSubmitting(true);
    try {
      const submissionPayload = {
        exam_id: parseInt(examId),
        answers: answers
      };

      const res = await fetch(`${API_BASE_URL}/exams/${examId}/submit?user_id=${userId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(submissionPayload)
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.detail || "Submission failed");
      }

      const resultData = await res.json();
      setResult(resultData);
      toast.success("Exam submitted successfully!");

    } catch (error) {
      console.error(error);
      toast.error(error.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-gray-50 text-slate-900">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-indigo-500 border-t-transparent" />
      </div>
    );
  }

  if (!exam) return null;

  if (result) {
    return (
      <div className="min-h-screen w-full  bg-gray-50 flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-xl overflow-hidden text-center p-10 transform transition-all duration-500 scale-100">
          <div className="h-20 w-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <FiCheckCircle className="h-10 w-10" />
          </div>
          <h2 className="text-3xl font-bold text-slate-900 mb-2">Exam Completed!</h2>
          <p className="text-slate-500 mb-8">Your answers have been submitted successfully.</p>

          <div className="bg-slate-50 rounded-2xl p-6 mb-8 border border-slate-100">
            <p className="text-sm text-slate-400 uppercase tracking-wider font-semibold mb-1">Your Score</p>
            <div className="flex items-baseline justify-center gap-1">
              <span className="text-4xl font-extrabold text-indigo-600">{result.score}</span>
              <span className="text-slate-400 text-lg">/ {exam.total_marks}</span>
            </div>
          </div>

          <button
            onClick={() => navigate('/user')}
            className="w-full py-3.5 rounded-xl bg-indigo-600 text-white font-semibold shadow-lg shadow-indigo-200 hover:bg-indigo-700 hover:shadow-xl hover:-translate-y-0.5 transition-all"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-gray-50 p-6 md:p-10 text-slate-800">
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <div className="mb-8 bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="bg-slate-900 p-8 text-white">
            <h1 className="text-3xl font-bold">{exam.title}</h1>
            <p className="mt-2 text-indigo-200">{exam.description}</p>
          </div>
          <div className="px-8 py-4 bg-white flex flex-wrap gap-6 text-sm font-medium text-slate-500">
            <div className="flex items-center gap-2">
              <FiClock className="text-indigo-500" />
              <span>{exam.duration} Minutes</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span>Total Marks: {exam.total_marks}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-amber-400" />
              <span>Pass: {exam.pass_percentage}%</span>
            </div>
          </div>
        </div>

        {/* Questions */}
        <div className="space-y-6">
          {questions.map((q, index) => (
            <div key={q.id} className="p-8 bg-white rounded-3xl shadow-sm border border-slate-200 transition-all hover:shadow-md">
              <div className="flex items-start gap-4">
                <span className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 font-bold text-sm border border-indigo-100">
                  {index + 1}
                </span>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-slate-900 mb-6">{q.question}</h3>
                  <div className="space-y-3">
                    {q.list_of_options.map((option) => (
                      <label
                        key={option}
                        className={`
                                                    group flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-all duration-200
                                                    ${answers[q.id] === option
                            ? 'border-indigo-500 bg-indigo-50/50 ring-1 ring-indigo-500'
                            : 'border-slate-200 hover:border-indigo-300 hover:bg-slate-50'
                          }
                                                `}
                      >
                        <div className={`
                                                    relative flex items-center justify-center w-5 h-5 rounded-full border transition-all
                                                    ${answers[q.id] === option
                            ? 'border-indigo-600 bg-indigo-600'
                            : 'border-slate-300 group-hover:border-indigo-400'
                          }
                                                `}>
                          {answers[q.id] === option && (
                            <div className="w-2 h-2 bg-white rounded-full" />
                          )}
                        </div>
                        <span className={`${answers[q.id] === option ? 'text-indigo-900 font-medium' : 'text-slate-600'}`}>
                          {option}
                        </span>
                        <input
                          type="radio"
                          name={`question-${q.id}`}
                          value={option}
                          checked={answers[q.id] === option}
                          onChange={() => handleOptionChange(q.id, option)}
                          className="hidden"
                        />
                      </label>
                    ))}
                  </div>
                </div>
                <div className="flex-shrink-0 ml-4">
                  <span className="text-xs font-bold text-indigo-500 bg-indigo-50 px-3 py-1.5 rounded-full">
                    {q.mark} pts
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Submit Action */}
        <div className="mt-12 mb-20 flex justify-end">
          <button
            onClick={handleSubmit}
            disabled={submitting}
            className="
                            px-8 py-4 rounded-2xl bg-slate-900 text-white font-bold text-lg shadow-xl shadow-slate-200
                            hover:bg-slate-800 hover:scale-[1.02] hover:shadow-2xl transition-all duration-300
                            disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none
                            flex items-center gap-3
                        "
          >
            {submitting && <div className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />}
            {submitting ? 'Submitting Result...' : 'Submit Exam'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default TakeExamPage;
