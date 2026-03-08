import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router";
import { studentQuizApi, type QuizSummary } from "../../api/studentQuizApi";

const SUBJECTS = ["", "Toán", "Lý", "Hóa", "Văn", "Anh", "Sinh", "Sử", "Địa"];

export default function StudentQuizzesPage() {
  const navigate = useNavigate();

  const [quizzes, setQuizzes] = useState<QuizSummary[]>([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [page, setPage] = useState(1);
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [subject, setSubject] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchQuizzes = useCallback(async () => {
    setLoading(true);
    try {
      const res = await studentQuizApi.getAll({ search, subject, page });
      setQuizzes(res.quizzes);
      setTotal(res.total);
      setTotalPages(res.totalPages);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [search, subject, page]);

  useEffect(() => {
    fetchQuizzes();
  }, [fetchQuizzes]);

  // Debounce search
  useEffect(() => {
    const t = setTimeout(() => {
      setSearch(searchInput);
      setPage(1);
    }, 400);
    return () => clearTimeout(t);
  }, [searchInput]);

  return (
    <div className="p-6 space-y-5">
      {/* Header */}
      <div>
        <h1 className="text-lg font-bold text-foreground tracking-tight">
          Danh sách Quiz
        </h1>
        <p className="text-xs text-muted-foreground mt-0.5">
          {total} quiz đang mở
        </p>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3 flex-wrap">
        {/* Search */}
        <div className="relative flex-1 min-w-52">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none">
            <svg
              className="w-3.5 h-3.5"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
              />
            </svg>
          </span>
          <input
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Tìm theo tiêu đề, môn học..."
            className="w-full pl-8 pr-3 py-2 rounded-lg bg-input border border-border text-xs text-foreground placeholder:text-muted-foreground/60 outline-none focus:border-ring focus:ring-2 focus:ring-ring/20 transition-all"
          />
        </div>

        {/* Subject filter */}
        <select
          value={subject}
          onChange={(e) => {
            setSubject(e.target.value);
            setPage(1);
          }}
          className="px-3 py-2 rounded-lg bg-input border border-border text-xs text-foreground outline-none focus:border-ring transition-all"
        >
          {SUBJECTS.map((s) => (
            <option key={s} value={s}>
              {s || "Tất cả môn"}
            </option>
          ))}
        </select>
      </div>

      {/* Loading */}
      {loading ? (
        <div className="flex items-center justify-center py-16">
          <svg
            className="w-5 h-5 animate-spin text-primary"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
            />
          </svg>
        </div>
      ) : quizzes.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center mb-3">
            <svg
              className="w-5 h-5 text-muted-foreground"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z"
              />
            </svg>
          </div>
          <p className="text-sm font-medium text-foreground">
            Không có quiz nào
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            Thử tìm kiếm với từ khóa khác
          </p>
        </div>
      ) : (
        /* Quiz grid */
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {quizzes.map((quiz) => (
            <QuizCard
              key={quiz._id}
              quiz={quiz}
              onStart={() => navigate(`/student/quizzes/${quiz._id}`)}
            />
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between pt-2">
          <p className="text-xs text-muted-foreground">
            Trang {page} / {totalPages}
          </p>
          <div className="flex gap-1">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="px-3 py-1.5 rounded-lg text-xs border border-border text-muted-foreground hover:bg-muted disabled:opacity-40 transition-colors"
            >
              ← Trước
            </button>
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="px-3 py-1.5 rounded-lg text-xs border border-border text-muted-foreground hover:bg-muted disabled:opacity-40 transition-colors"
            >
              Tiếp →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ── Quiz Card ─────────────────────────────────────────────────────────────────
function QuizCard({
  quiz,
  onStart,
}: {
  quiz: QuizSummary;
  onStart: () => void;
}) {
  const subjectColor: Record<string, string> = {
    Toán: "bg-chart-2/15 text-chart-2",
    Lý: "bg-chart-3/15 text-chart-3",
    Hóa: "bg-chart-4/15 text-chart-4",
    Văn: "bg-chart-1/15 text-chart-1",
    Anh: "bg-primary/15 text-primary",
  };
  const badgeCls =
    subjectColor[quiz.subject] ?? "bg-muted text-muted-foreground";

  return (
    <div className="bg-card border border-border rounded-xl p-4 flex flex-col gap-3 hover:border-ring/50 hover:shadow-sm transition-all group">
      {/* Top */}
      <div className="flex items-start justify-between gap-2">
        <span
          className={`text-[10px] font-semibold px-2 py-0.5 rounded uppercase tracking-wide shrink-0 ${badgeCls}`}
        >
          {quiz.subject}
        </span>
        <span className="text-[10px] text-muted-foreground">
          {new Date(quiz.createdAt).toLocaleDateString("vi-VN")}
        </span>
      </div>

      {/* Title */}
      <div className="flex-1">
        <h3 className="text-sm font-semibold text-foreground leading-snug line-clamp-2 group-hover:text-primary transition-colors">
          {quiz.title}
        </h3>
        {quiz.description && (
          <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
            {quiz.description}
          </p>
        )}
      </div>

      {/* Meta */}
      <div className="flex items-center gap-3 text-[10px] text-muted-foreground">
        <span className="flex items-center gap-1">
          <svg
            className="w-3 h-3"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          {quiz.questionCount} câu
        </span>
        <span className="flex items-center gap-1">
          <svg
            className="w-3 h-3"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          {quiz.duration} phút
        </span>
        <span className="flex items-center gap-1 ml-auto">
          <svg
            className="w-3 h-3"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
            />
          </svg>
          {quiz.createdBy?.name}
        </span>
      </div>

      {/* CTA */}
      <button
        onClick={onStart}
        className="w-full py-2 rounded-lg bg-primary text-primary-foreground text-xs font-semibold hover:opacity-90 active:scale-[0.99] transition-all flex items-center justify-center gap-1.5"
      >
        <svg
          className="w-3.5 h-3.5"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2.5}
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.348a1.125 1.125 0 010 1.971l-11.54 6.347a1.125 1.125 0 01-1.667-.985V5.653z"
          />
        </svg>
        Bắt đầu làm
      </button>
    </div>
  );
}
