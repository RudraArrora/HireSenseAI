import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  ArrowRight,
  AudioLines,
  BarChart3,
  CalendarDays,
  CheckCircle2,
  FileCheck2,
  FileText,
  Gauge,
  History,
  Mic,
  Sparkles,
  Star,
  TrendingUp,
  Zap,
} from "lucide-react";
import Label from "../components/Label";
import Empty from "../components/Empty";
import { displayDate } from "../lib/utils";

export default function Dashboard({
  user,
  records,
  analysis,
  onNavigate,
  onSelectRecord,
}) {
  const avg = records.length
    ? records.reduce((sum, item) => sum + Number(item.overall || 0), 0) /
      records.length
    : 0;
  const chartData = records
    .slice(0, 8)
    .reverse()
    .map((record, index) => ({
      name: `#${index + 1}`,
      score: Number(record.overall || 0),
    }));
  const bestScore = records.length
    ? Math.max(...records.map((item) => Number(item.overall) || 0)).toFixed(1)
    : "—";

  return (
    <>
      <div className="welcome-bar">
        <div>
          <Label icon={Sparkles}>YOUR INTERVIEW COMMAND CENTER</Label>
          <h1>
            Welcome back, {user.name.split(" ")[0]}{" "}
            <span className="wave">✦</span>
          </h1>
          <p>
            Every great interview starts with great preparation. Let's make
            today count.
          </p>
        </div>
        <div className="today">
          <CalendarDays size={17} />
          {new Date().toLocaleDateString(undefined, {
            month: "short",
            day: "numeric",
            year: "numeric",
          })}
        </div>
      </div>

      <div className="hero-banner">
        <div className="hero-copy">
          <div className="hero-badge">
            <Zap size={14} /> LEVEL UP YOUR CAREER
          </div>
          <h2>
            Your next opportunity
            <br />
            starts <em>with preparation.</em>
          </h2>
          <p>
            Get instant resume feedback, practice with your AI interviewer, and
            walk into your next interview feeling ready.
          </p>
          <button className="btn white" onClick={() => onNavigate("resume")}>
            Start preparing <ArrowRight size={17} />
          </button>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="art-halo">
            <AudioLines size={81} />
          </div>
          <span className="float-bubble bubble-one">
            <CheckCircle2 size={16} /> Ready to grow
          </span>
          <span className="float-bubble bubble-two">
            <Sparkles size={16} /> AI feedback
          </span>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-top">
            <span>Interviews completed</span>
            <span className="stat-icon violet">
              <Mic size={19} />
            </span>
          </div>
          <div className="stat-value">
            {records.length.toString().padStart(2, "0")}
          </div>
          <small>Total practice sessions</small>
        </div>
        <div className="stat-card">
          <div className="stat-top">
            <span>Average interview score</span>
            <span className="stat-icon blue">
              <Gauge size={19} />
            </span>
          </div>
          <div className="stat-value">
            {records.length ? avg.toFixed(1) : "—"}
            <span>{records.length ? "/10" : ""}</span>
          </div>
          <small>Across completed sessions</small>
        </div>
        <div className="stat-card">
          <div className="stat-top">
            <span>Resume readiness</span>
            <span className="stat-icon green">
              <FileCheck2 size={19} />
            </span>
          </div>
          <div className="stat-value">
            {analysis ? `${Math.round(analysis.overallScore || 0)}%` : "—"}
          </div>
          <small>
            {analysis ? "Latest analysis" : "Start with an analysis"}
          </small>
        </div>
        <div className="stat-card">
          <div className="stat-top">
            <span>Best interview score</span>
            <span className="stat-icon orange">
              <Star size={19} />
            </span>
          </div>
          <div className="stat-value">
            {bestScore}
            <span>{records.length ? "/10" : ""}</span>
          </div>
          <small>Your personal best</small>
        </div>
      </div>

      <div className="two-col">
        <section className="surface progress-surface">
          <div className="surface-head">
            <div>
              <h3>Performance journey</h3>
              <p>Your interview score over time</p>
            </div>
            <span className="muted-tag">Last 8 sessions</span>
          </div>
          {chartData.length ? (
            <div className="chart-wrap">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={chartData}
                  margin={{ top: 10, right: 7, bottom: 0, left: -22 }}
                >
                  <defs>
                    <linearGradient id="scoreFill" x1="0" y1="0" x2="0" y2="1">
                      <stop
                        offset="0%"
                        stopColor="#7867f9"
                        stopOpacity={0.23}
                      />
                      <stop offset="100%" stopColor="#7867f9" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    vertical={false}
                    stroke="#edf0f7"
                    strokeDasharray="4 5"
                  />
                  <XAxis
                    dataKey="name"
                    tickLine={false}
                    axisLine={false}
                    tick={{ fill: "#9aa3b8", fontSize: 12 }}
                  />
                  <YAxis
                    domain={[0, 10]}
                    ticks={[0, 2, 4, 6, 8, 10]}
                    tickLine={false}
                    axisLine={false}
                    tick={{ fill: "#9aa3b8", fontSize: 12 }}
                  />
                  <Tooltip />
                  <Area
                    type="monotone"
                    dataKey="score"
                    stroke="#7566ed"
                    strokeWidth={3}
                    fill="url(#scoreFill)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <Empty
              icon={TrendingUp}
              title="Your growth story starts here"
              description="Complete an interview to see your performance trend."
              action={
                <button
                  className="text-link"
                  onClick={() => onNavigate("interview")}
                >
                  Practice now <ArrowRight size={15} />
                </button>
              }
            />
          )}
        </section>

        <section className="surface quick-actions">
          <div className="surface-head">
            <div>
              <h3>Quick actions</h3>
              <p>Pick up where you left off</p>
            </div>
          </div>
          <button onClick={() => onNavigate("resume")} className="action-row">
            <span className="action-icon purple">
              <FileText size={20} />
            </span>
            <span>
              <b>Analyze my resume</b>
              <small>Discover your strengths and gaps</small>
            </span>
            <ArrowRight size={18} />
          </button>
          <button
            onClick={() => onNavigate("interview")}
            className="action-row"
          >
            <span className="action-icon sky">
              <Mic size={20} />
            </span>
            <span>
              <b>Start an AI interview</b>
              <small>Practice live with Jiya</small>
            </span>
            <ArrowRight size={18} />
          </button>
          <button onClick={() => onNavigate("history")} className="action-row">
            <span className="action-icon peach">
              <BarChart3 size={20} />
            </span>
            <span>
              <b>Review my performance</b>
              <small>Track feedback and results</small>
            </span>
            <ArrowRight size={18} />
          </button>
        </section>
      </div>

      <section className="surface recent">
        <div className="surface-head">
          <div>
            <h3>Recent interviews</h3>
            <p>Your most recent practice sessions</p>
          </div>
          <button className="text-link" onClick={() => onNavigate("history")}>
            View all <ArrowRight size={15} />
          </button>
        </div>
        {records.length ? (
          <div className="history-table">
            <div className="table-header">
              <span>ROLE</span>
              <span>DATE & TIME</span>
              <span>SCORE</span>
              <span />
            </div>
            {records.slice(0, 3).map((record) => (
              <button
                className="table-row"
                key={record.id}
                onClick={() => onSelectRecord(record)}
              >
                <span>
                  <span className="mini-logo">
                    <Mic size={17} />
                  </span>
                  {record.role}
                </span>
                <span>{displayDate(record.createdAt)}</span>
                <span>
                  <b className="score-pill">
                    {Number(record.overall).toFixed(1)}/10
                  </b>
                </span>
                <ArrowRight size={16} />
              </button>
            ))}
          </div>
        ) : (
          <Empty
            icon={History}
            title="No interviews yet"
            description="Your completed practice sessions will appear here with scores and timestamps."
          />
        )}
      </section>
    </>
  );
}
