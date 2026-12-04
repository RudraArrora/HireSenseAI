import {
  ArrowRight,
  History as HistoryIcon,
  Mic,
  Plus,
  Star,
  X,
} from "lucide-react";
import Label from "../components/Label";
import Empty from "../components/Empty";
import { FACTORS } from "../lib/constants";
import { displayDate, formatDuration } from "../lib/utils";

export default function History({
  records,
  selected,
  onSelect,
  onNavigate,
  onCloseSelected,
}) {
  return (
    <>
      <div className="page-heading history-heading">
        <div>
          <Label icon={HistoryIcon}>YOUR PROGRESS ARCHIVE</Label>
          <h1>Interview history</h1>
          <p>Reflect on every session. Celebrate your progress.</p>
        </div>
        <button className="btn primary" onClick={() => onNavigate("interview")}>
          <Plus size={17} /> New interview
        </button>
      </div>
      <section className="surface history-surface">
        <div className="surface-head">
          <div>
            <h3>All sessions</h3>
            <p>
              {records.length} completed{" "}
              {records.length === 1 ? "interview" : "interviews"} · Saved
              securely in MongoDB
            </p>
          </div>
        </div>
        {records.length ? (
          <div className="history-table">
            <div className="table-header">
              <span>ROLE</span>
              <span>DATE & TIME</span>
              <span>SCORE</span>
              <span />
            </div>
            {records.map((record) => (
              <button
                className="table-row"
                key={record.id}
                onClick={() =>
                  onSelect(selected?.id === record.id ? null : record)
                }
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
            icon={HistoryIcon}
            title="No practice sessions yet"
            description="Take your first interview to build your personal progress timeline."
            action={
              <button
                className="btn primary"
                onClick={() => onNavigate("interview")}
              >
                Start your first interview <ArrowRight size={16} />
              </button>
            }
          />
        )}
      </section>
      {selected && (
        <section className="surface history-detail">
          <div className="surface-head">
            <div>
              <Label icon={Star}>SESSION FEEDBACK</Label>
              <h3>{selected.role}</h3>
              <p>
                {displayDate(selected.createdAt)} ·{" "}
                {formatDuration(selected.duration || 0)} duration
              </p>
            </div>
            <button className="icon-button" onClick={onCloseSelected}>
              <X size={19} />
            </button>
          </div>
          <div className="history-rating">
            <span>
              {Number(selected.overall).toFixed(1)}
              <small>/10</small>
            </span>
            <p>{selected.summary}</p>
          </div>
          <div className="factor-grid">
            {FACTORS.map(([key, label]) => (
              <div key={key} className="factor-item">
                <div>
                  <b>{label}</b>
                  <strong>{selected.factors?.[key]?.score ?? "—"}/10</strong>
                </div>
                <div className="meter">
                  <span
                    style={{
                      width: `${Math.min(
                        100,
                        Math.max(
                          0,
                          (Number(selected.factors?.[key]?.score) || 0) * 10,
                        ),
                      )}%`,
                    }}
                  />
                </div>
                <small>{selected.factors?.[key]?.detail || ""}</small>
              </div>
            ))}
          </div>
          <details className="transcript-details">
            <summary>View full transcript</summary>
            <pre>{selected.transcript || "No transcript saved"}</pre>
          </details>
        </section>
      )}
    </>
  );
}
