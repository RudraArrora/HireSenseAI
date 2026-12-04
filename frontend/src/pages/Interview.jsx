import {
  Activity,
  AudioLines,
  CheckCircle2,
  Clock3,
  FileText,
  Mic,
  Play,
  Square,
  Target,
} from "lucide-react";
import Label from "../components/Label";
import { FACTORS } from "../lib/constants";
import { formatDuration } from "../lib/utils";

export default function Interview({
  role,
  analysis,
  status,
  error,
  isCalling,
  duration,
  transcript,
  score,
  onStart,
  onStop,
}) {
  return (
    <>
      <div className="page-heading">
        <Label icon={AudioLines}>AI INTERVIEW STUDIO</Label>
        <h1>Practice makes possible.</h1>
        <p>
          Meet Jiya, your AI interviewer. Speak naturally and receive
          personalized feedback.
        </p>
      </div>
      <div className="interview-grid">
        <section className="surface call-stage">
          <div className="call-top">
            <span className="session-label">
              <span className={`live-dot ${isCalling ? "active" : ""}`} />
              {isCalling ? "INTERVIEW IN PROGRESS" : "INTERVIEW STUDIO"}
            </span>
            <span className="timer">
              <Clock3 size={16} />
              {formatDuration(duration)}
            </span>
          </div>
          <div className={`voice-stage ${isCalling ? "calling" : ""}`}>
            <div className="voice-rings">
              <div className="voice-core">
                <AudioLines size={55} />
              </div>
            </div>
            <h2>
              Jiya <span className="ai-badge">AI</span>
            </h2>
            <p>
              {isCalling
                ? "Your AI interviewer is listening"
                : "Your personal AI interviewer"}
            </p>
          </div>
          <div className="call-status">{status}</div>
          {error && <div className="error-msg">{error}</div>}
          <div className="call-controls">
            {!isCalling ? (
              <button className="btn primary" onClick={onStart}>
                <Play size={17} fill="currentColor" />{" "}
                {score ? "Start another interview" : "Start interview"}
              </button>
            ) : (
              <button className="btn danger" onClick={onStop}>
                <Square size={17} fill="currentColor" /> End interview
              </button>
            )}
          </div>
          <p className="mic-note">
            <Mic size={14} /> Use headphones in a quiet space · Allow microphone
            access
          </p>
        </section>
        <aside className="interview-side">
          <section className="surface session-details">
            <h3>Session details</h3>
            <div className="detail-row">
              <span>
                <Target size={16} /> Role
              </span>
              <b>{role}</b>
            </div>
            <div className="detail-row">
              <span>
                <FileText size={16} /> Resume context
              </span>
              <b>{analysis ? "Analyzed" : "Not added"}</b>
            </div>
            <div className="detail-row">
              <span>
                <Activity size={16} /> Status
              </span>
              <b>{isCalling ? "Live" : score ? "Completed" : "Ready"}</b>
            </div>
          </section>
          <section className="surface transcript-panel">
            <div className="surface-head">
              <div>
                <h3>Live conversation</h3>
                <p>Final transcript entries appear here</p>
              </div>
            </div>
            <div className="transcript-feed">
              {transcript.length ? (
                transcript.map((entry, index) => (
                  <div className={`transcript-entry ${entry.kind}`} key={index}>
                    <small>{entry.time}</small>
                    <p>{entry.text}</p>
                  </div>
                ))
              ) : (
                <div className="transcript-placeholder">
                  <AudioLines size={24} />
                  <p>
                    Your conversation will appear here once the interview
                    starts.
                  </p>
                </div>
              )}
            </div>
          </section>
        </aside>
      </div>
      {score && (
        <section className="surface score-report">
          <div className="surface-head">
            <div>
              <Label icon={CheckCircle2}>SESSION COMPLETED</Label>
              <h3>Your interview report</h3>
              <p>{score.summary}</p>
            </div>
            <span className="big-number">
              {score.overall}
              <small>/10</small>
            </span>
          </div>
          <div className="factor-grid">
            {FACTORS.map(([key, label]) => (
              <div className="factor-item" key={key}>
                <div>
                  <b>{label}</b>
                  <strong>{score[key]?.score ?? "—"}/10</strong>
                </div>
                <div className="meter">
                  <span
                    style={{
                      width: `${Math.max(0, Math.min(100, Number(score[key]?.score || 0) * 10))}%`,
                    }}
                  />
                </div>
                <small>{score[key]?.detail || ""}</small>
              </div>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
