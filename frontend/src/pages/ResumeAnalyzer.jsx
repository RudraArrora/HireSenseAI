import { useRef } from "react";
import {
  ArrowRight,
  Check,
  ChevronDown,
  FileCheck2,
  ShieldCheck,
  Sparkles,
  Target,
  UploadCloud,
  WandSparkles,
} from "lucide-react";
import Label from "../components/Label";
import { ROLE_OPTIONS } from "../lib/constants";

export default function ResumeAnalyzer({
  file,
  role,
  busy,
  error,
  dragging,
  setDragging,
  setRole,
  onAcceptFile,
  onAnalyze,
}) {
  const fileInput = useRef();

  function openPicker() {
    fileInput.current?.click();
  }

  return (
    <>
      <div className="page-heading">
        <Label icon={Sparkles}>AI RESUME INTELLIGENCE</Label>
        <h1>Resume analyzer</h1>
        <p>Get tailored, actionable feedback before your next interview.</p>
      </div>
      <div className="resume-layout">
        <section className="surface upload-surface">
          <div className="section-heading">
            <span className="step-index">01</span>
            <div>
              <h3>Upload your resume</h3>
              <p>Let's see what makes you stand out.</p>
            </div>
          </div>
          <input
            ref={fileInput}
            type="file"
            accept="application/pdf,.pdf"
            hidden
            onChange={(e) => onAcceptFile(e.target.files?.[0])}
          />
          <div
            className={`dropzone ${dragging ? "dragging" : ""}`}
            role="button"
            tabIndex={0}
            onClick={openPicker}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openPicker();
              }
            }}
            onDragEnter={(e) => {
              e.preventDefault();
              setDragging(true);
            }}
            onDragOver={(e) => e.preventDefault()}
            onDragLeave={(e) => {
              e.preventDefault();
              setDragging(false);
            }}
            onDrop={(e) => {
              e.preventDefault();
              setDragging(false);
              onAcceptFile(e.dataTransfer.files?.[0]);
            }}
          >
            <span className="upload-symbol">
              {file ? <FileCheck2 size={29} /> : <UploadCloud size={29} />}
            </span>
            <b>{file ? file.name : "Drop your resume here"}</b>
            <p>
              {file
                ? `${(file.size / 1024).toFixed(0)} KB · Click to change file`
                : "or click to browse your files"}
            </p>
            <span className="format-pill">
              PDF ONLY · MAX RECOMMENDED 10 MB
            </span>
          </div>
          <div className="form-field">
            <label htmlFor="role">Target job role</label>
            <div className="select-wrap">
              <Target size={18} />
              <select
                id="role"
                value={role}
                onChange={(e) => setRole(e.target.value)}
              >
                {ROLE_OPTIONS.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
              <ChevronDown size={16} />
            </div>
          </div>
          {error && <div className="error-msg">{error}</div>}
          <button
            className="btn primary full analyze-button"
            disabled={busy}
            onClick={onAnalyze}
          >
            {busy ? "Analyzing your resume…" : "Analyze my resume"}
            {!busy && <ArrowRight size={18} />}
          </button>
        </section>
        <aside className="resume-aside">
          <div className="surface insights-panel">
            <span className="aside-icon">
              <WandSparkles size={24} />
            </span>
            <h3>Feedback that actually helps.</h3>
            <p>
              Our AI evaluates five key dimensions of your resume and provides
              specific ways to improve.
            </p>
            <div className="insight-list">
              {[
                "ATS compatibility",
                "Tone & writing style",
                "Content impact",
                "Resume structure",
                "Skills alignment",
              ].map((item) => (
                <span key={item}>
                  <Check size={16} />
                  {item}
                </span>
              ))}
            </div>
          </div>
          <div className="notice">
            <ShieldCheck size={20} />
            <span>
              <b>You're in control</b>
              <small>
                Your PDF is sent to your configured analysis API. Avoid
                uploading sensitive documents to untrusted servers.
              </small>
            </span>
          </div>
        </aside>
      </div>
    </>
  );
}
