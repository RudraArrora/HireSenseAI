import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Lightbulb,
  Sparkles,
  Target,
} from "lucide-react";
import Label from "../components/Label";
import ScoreRing from "../components/ScoreRing";
import { CATEGORIES } from "../lib/constants";

export default function ResumeResults({ analysis, role, onNavigate, onReset }) {
  const categories = CATEGORIES.filter(([key]) => analysis[key]);

  return (
    <>
      <div className="page-heading">
        <button className="back-link" onClick={() => onNavigate("resume")}>
          <ArrowLeft size={15} /> Resume analyzer
        </button>
        <Label icon={Sparkles}>ANALYSIS COMPLETE</Label>
        <h1>Your resume, decoded.</h1>
        <p>Here's a focused breakdown for a {role} role.</p>
      </div>
      <div className="results-layout">
        <aside className="surface result-sidebar">
          <ScoreRing value={analysis.overallScore} />
          <h3>Overall resume score</h3>
          <p>Based on five evaluation categories</p>
          <div className="divider" />
          {categories.map(([key, label]) => (
            <a key={key} href={`#category-${key}`} className="category-nav">
              <span>{label}</span>
              <b>{analysis[key]?.score ?? "—"}/100</b>
            </a>
          ))}
          <button
            className="btn primary full"
            onClick={() => onNavigate("interview")}
          >
            Practice interview <ArrowRight size={17} />
          </button>
          <button className="btn secondary full" onClick={onReset}>
            Analyze another resume
          </button>
        </aside>
        <div className="result-panels">
          {categories.map(([key, label]) => (
            <article
              className="surface category-card"
              id={`category-${key}`}
              key={key}
            >
              <div className="cat-heading">
                <div>
                  <span className="cat-icon">
                    <Target size={20} />
                  </span>
                  <h3>{label}</h3>
                </div>
                <span className="cat-score">
                  {analysis[key]?.score ?? "—"}/100
                </span>
              </div>
              <div className="meter">
                <span
                  style={{
                    width: `${Math.max(0, Math.min(100, Number(analysis[key]?.score) || 0))}%`,
                  }}
                />
              </div>
              {(analysis[key]?.tips || []).map((tip, index) => (
                <div className="feedback-row" key={index}>
                  <span
                    className={
                      tip.type === "good" ? "feedback-good" : "feedback-improve"
                    }
                  >
                    {tip.type === "good" ? (
                      <CheckCircle2 size={19} />
                    ) : (
                      <Lightbulb size={19} />
                    )}
                  </span>
                  <div>
                    <b>{tip.tip}</b>
                    {tip.explanation && <p>{tip.explanation}</p>}
                  </div>
                </div>
              ))}
            </article>
          ))}
          <div className="next-up">
            <div>
              <Label icon={Sparkles}>WHAT'S NEXT?</Label>
              <h3>Ready to put your resume to the test?</h3>
              <p>Jiya will use your analysis to personalize the interview.</p>
            </div>
            <button
              className="btn white"
              onClick={() => onNavigate("interview")}
            >
              Start AI interview <ArrowRight size={17} />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
