import { useAuth } from "../context/AuthContext";

// ── Shared stat card ──────────────────────────────────────────────────────────
const StatCard = ({
  label,
  value,
  color,
}: {
  label: string;
  value: string;
  color: string;
}) => (
  <div className="bg-card border border-border rounded-xl p-4">
    <p className="text-xs text-muted-foreground mb-1">{label}</p>
    <p className={`text-2xl font-bold ${color}`}>{value}</p>
  </div>
);

const PageHeader = ({ title, sub }: { title: string; sub: string }) => (
  <div className="px-6 py-5 border-b border-border">
    <h1 className="text-lg font-bold text-foreground tracking-tight">
      {title}
    </h1>
    <p className="text-xs text-muted-foreground mt-0.5">{sub}</p>
  </div>
);

// ── Admin Dashboard ───────────────────────────────────────────────────────────
export function AdminDashboard() {
  const { user } = useAuth();
  return (
    <div>
      <PageHeader
        title={`Xin chào, ${user?.name} 👋`}
        sub="Tổng quan hệ thống Quiz Education"
      />
      <div className="p-6 space-y-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            label="Tổng người dùng"
            value="1,284"
            color="text-chart-2"
          />
          <StatCard label="Giáo viên" value="48" color="text-chart-3" />
          <StatCard label="Học sinh" value="1,236" color="text-primary" />
          <StatCard label="Tổng Quiz" value="320" color="text-chart-4" />
        </div>

        <div className="bg-card border border-border rounded-xl p-4">
          <p className="text-sm font-semibold text-foreground mb-3">
            Hoạt động gần đây
          </p>
          <div className="space-y-2">
            {[
              {
                text: "Nguyễn Văn A đăng ký tài khoản Student",
                time: "2 phút trước",
              },
              {
                text: "Trần Thị B tạo quiz Toán lớp 10",
                time: "15 phút trước",
              },
              {
                text: "Lê Văn C hoàn thành quiz Lý lớp 11",
                time: "1 giờ trước",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="flex items-center justify-between py-1.5 border-b border-border last:border-0"
              >
                <span className="text-xs text-foreground">{item.text}</span>
                <span className="text-[10px] text-muted-foreground shrink-0 ml-4">
                  {item.time}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Teacher Dashboard ─────────────────────────────────────────────────────────
export function TeacherDashboard() {
  const { user } = useAuth();
  return (
    <div>
      <PageHeader
        title={`Xin chào, ${user?.name} 👋`}
        sub="Quản lý quiz và kết quả học sinh"
      />
      <div className="p-6 space-y-6">
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
          <StatCard label="Quiz đã tạo" value="24" color="text-chart-2" />
          <StatCard label="Học sinh thi" value="312" color="text-primary" />
          <StatCard label="Điểm TB" value="7.4" color="text-chart-5" />
        </div>

        <div className="bg-card border border-border rounded-xl p-4">
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm font-semibold text-foreground">
              Quiz gần đây
            </p>
            <button className="text-xs text-primary font-medium hover:opacity-75">
              Tạo mới +
            </button>
          </div>
          <div className="space-y-2">
            {[
              { name: "Toán lớp 10 — Chương 1", students: 45, avg: "8.2" },
              { name: "Vật lý lớp 11 — Điện", students: 38, avg: "7.1" },
              { name: "Hóa học — Axit Bazơ", students: 52, avg: "6.8" },
            ].map((q, i) => (
              <div
                key={i}
                className="flex items-center justify-between py-2 border-b border-border last:border-0"
              >
                <span className="text-xs text-foreground">{q.name}</span>
                <div className="flex items-center gap-3 shrink-0 ml-4">
                  <span className="text-[10px] text-muted-foreground">
                    {q.students} HS
                  </span>
                  <span className="text-xs font-semibold text-primary">
                    {q.avg}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Student Dashboard ─────────────────────────────────────────────────────────
export function StudentDashboard() {
  const { user } = useAuth();
  return (
    <div>
      <PageHeader
        title={`Xin chào, ${user?.name} 👋`}
        sub="Kết quả học tập và quiz của bạn"
      />
      <div className="p-6 space-y-6">
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
          <StatCard label="Đã hoàn thành" value="18" color="text-primary" />
          <StatCard label="Điểm TB" value="8.1" color="text-chart-5" />
          <StatCard label="Hạng lớp" value="#3" color="text-chart-4" />
        </div>

        <div className="bg-card border border-border rounded-xl p-4">
          <p className="text-sm font-semibold text-foreground mb-3">
            Quiz đang chờ
          </p>
          <div className="space-y-2">
            {[
              {
                name: "Toán lớp 10 — Chương 2",
                deadline: "Hôm nay",
                urgent: true,
              },
              {
                name: "Lý lớp 11 — Sóng âm",
                deadline: "Ngày mai",
                urgent: false,
              },
              {
                name: "Hóa học — Phản ứng oxi",
                deadline: "3 ngày nữa",
                urgent: false,
              },
            ].map((q, i) => (
              <div
                key={i}
                className="flex items-center justify-between py-2 border-b border-border last:border-0"
              >
                <span className="text-xs text-foreground">{q.name}</span>
                <div className="flex items-center gap-2 shrink-0 ml-4">
                  <span
                    className={`text-[10px] font-medium px-1.5 py-0.5 rounded ${q.urgent ? "bg-destructive/10 text-destructive" : "bg-muted text-muted-foreground"}`}
                  >
                    {q.deadline}
                  </span>
                  <button className="text-[10px] font-semibold text-primary hover:opacity-75">
                    Làm ngay
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
