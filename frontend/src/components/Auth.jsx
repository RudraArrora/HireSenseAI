import { useState } from "react";
import {
  ArrowRight,
  AudioLines,
  CheckCircle2,
  LockKeyhole,
  Mail,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { api } from "../lib/api";
import { getError } from "../lib/utils";
import Label from "./Label";

export default function Auth({ onAuth }) {
  const [mode, setMode] = useState("signup");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setError("");
    if (password.length < 8) {
      setError("Password must have at least 8 characters.");
      return;
    }
    setLoading(true);
    try {
      const data = await api(
        `/api/auth/${mode === "signup" ? "register" : "login"}`,
        {
          method: "POST",
          body: { name: name.trim(), email: email.trim(), password },
        },
      );
      onAuth(data);
    } catch (err) {
      setError(getError(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-left">
        <div className="brand large">
          <span className="brand-mark">
            <AudioLines size={22} />
          </span>{" "}
          HireSense<span>AI</span>
        </div>
        <div className="auth-copy">
          <div className="glow-tag">
            <Sparkles size={14} /> PREPARE SMARTER. PERFORM BETTER.
          </div>
          <h1>
            Turn preparation into <em>confidence.</em>
          </h1>
          <p>
            Your personal AI interview studio. Understand your resume, practice
            with a voice interviewer, and track every improvement.
          </p>
          <div className="auth-features">
            <span>
              <CheckCircle2 size={17} /> Resume intelligence
            </span>
            <span>
              <CheckCircle2 size={17} /> AI voice interviews
            </span>
            <span>
              <CheckCircle2 size={17} /> Progress analytics
            </span>
          </div>
        </div>
        <div className="auth-testimonial">
          <span className="quote-stars">★★★★★</span>
          <p>Practice with purpose. See exactly where you can improve.</p>
          <small>HIREsense AI · Interview preparation, reimagined</small>
        </div>
        <div className="auth-orb orb1" />
        <div className="auth-orb orb2" />
      </div>
      <div className="auth-right">
        <div className="auth-form">
          <div className="mini-mark">
            <AudioLines size={25} />
          </div>
          <Label icon={Sparkles}>WELCOME TO HIRESENSE</Label>
          <h2>{mode === "signup" ? "Create your account" : "Welcome back"}</h2>
          <p>Sign in to your personal interview workspace.</p>
          <div className="auth-toggle">
            <button
              className={mode === "signup" ? "selected" : ""}
              onClick={() => setMode("signup")}
            >
              Sign up
            </button>
            <button
              className={mode === "login" ? "selected" : ""}
              onClick={() => setMode("login")}
            >
              Log in
            </button>
          </div>
          <form onSubmit={submit}>
            {mode === "signup" && (
              <label>
                Full name
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Morgan"
                  autoComplete="name"
                />
              </label>
            )}
            <label>
              Email address
              <div className="field-icon">
                <Mail size={17} />
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  autoComplete="email"
                />
              </div>
            </label>
            <label>
              Password
              <div className="field-icon">
                <LockKeyhole size={17} />
                <input
                  required
                  minLength={8}
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 8 characters"
                  autoComplete={
                    mode === "signup" ? "new-password" : "current-password"
                  }
                />
              </div>
            </label>
            {error && <div className="error-msg">{error}</div>}
            <button
              className="btn primary full"
              disabled={loading}
              type="submit"
            >
              {loading
                ? "Connecting…"
                : mode === "signup"
                  ? "Get started"
                  : "Continue to dashboard"}{" "}
              <ArrowRight size={17} />
            </button>
          </form>
          <p className="auth-disclaimer">
            <ShieldCheck size={14} /> Account protected by password hashing and
            server authentication.
          </p>
        </div>
      </div>
    </div>
  );
}
