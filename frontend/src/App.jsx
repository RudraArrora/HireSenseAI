import { useEffect, useRef, useState } from "react";
import { api } from "./lib/api";
import { RESUME_API } from "./lib/constants";
import { getError } from "./lib/utils";
import useInterview from "./hooks/useInterview";
import Auth from "./components/Auth";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import Footer from "./components/Footer";
import Dashboard from "./pages/Dashboard";
import ResumeAnalyzer from "./pages/ResumeAnalyzer";
import ResumeResults from "./pages/ResumeResults";
import Interview from "./pages/Interview";
import History from "./pages/History";

export default function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState("dashboard");
  const [collapsed, setCollapsed] = useState(false);
  const [records, setRecords] = useState([]);
  const [analysis, setAnalysis] = useState(null);
  const [role, setRole] = useState("Frontend Developer");
  const [file, setFile] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [dragging, setDragging] = useState(false);
  const [selected, setSelected] = useState(null);
  const [authChecking, setAuthChecking] = useState(true);
  const [notice, setNotice] = useState("");
  const [token, setToken] = useState(() => localStorage.getItem("hs_token"));
  const analysisRef = useRef(null);

  const interview = useInterview({
    token,
    role,
    analysisRef,
    setRecords,
    setError,
  });

  useEffect(() => {
    let active = true;
    if (!token) {
      setAuthChecking(false);
      setUser(null);
      setRecords([]);
      return;
    }
    setAuthChecking(true);
    Promise.all([
      api("/api/auth/me", { token }),
      api("/api/interviews", { token }),
    ])
      .then(([me, history]) => {
        if (active) {
          setUser(me.user);
          setRecords(history.interviews);
          setNotice("");
        }
      })
      .catch((err) => {
        if (active) {
          localStorage.removeItem("hs_token");
          setToken(null);
          setUser(null);
          setRecords([]);
          setNotice(err.message);
        }
      })
      .finally(() => {
        if (active) setAuthChecking(false);
      });
    return () => {
      active = false;
    };
  }, [token]);

  useEffect(() => {
    analysisRef.current = analysis;
  }, [analysis]);

  function signedIn(data) {
    localStorage.setItem("hs_token", data.token);
    setToken(data.token);
    setUser(data.user);
    setRecords([]);
  }

  function navigate(to) {
    setPage(to);
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function logout() {
    localStorage.removeItem("hs_token");
    setToken(null);
    setUser(null);
    setRecords([]);
    setAnalysis(null);
    setSelected(null);
    navigate("dashboard");
  }

  function acceptFile(nextFile) {
    if (!nextFile) return;
    if (!/\.pdf$/i.test(nextFile.name)) {
      setError("Only PDF files are supported.");
      return;
    }
    setFile(nextFile);
    setError("");
  }

  async function analyze() {
    setError("");
    if (!file) {
      setError("Select a PDF resume to continue.");
      return;
    }
    if (!role.trim()) {
      setError("Enter your target role.");
      return;
    }
    setBusy(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("target_role", role.trim());
      const res = await fetch(`${RESUME_API}/analyze-resume`, {
        method: "POST",
        body: formData,
      });
      const payload = await res.json().catch(() => ({}));
      if (!res.ok || payload.success === false) {
        throw new Error(
          typeof payload.detail === "string"
            ? payload.detail
            : `Analysis failed (HTTP ${res.status})`,
        );
      }
      const value = payload.data ?? payload;
      setAnalysis(value);
      try {
        await api("/api/resumes", {
          token,
          method: "POST",
          body: { role: role.trim(), fileName: file.name, analysis: value },
        });
      } catch (saveErr) {
        setNotice(
          "Analysis succeeded, but could not save to MongoDB: " +
            saveErr.message,
        );
      }
      navigate("results");
    } catch (err) {
      setError(getError(err));
    } finally {
      setBusy(false);
    }
  }

  if (authChecking) {
    return (
      <div className="boot-loading">
        Connecting to your HireSense workspace…
      </div>
    );
  }

  if (!user) {
    return (
      <>
        <Auth onAuth={signedIn} />
        {notice && <div className="auth-server-notice">{notice}</div>}
      </>
    );
  }

  return (
    <div className="app">
      <Sidebar
        collapsed={collapsed}
        page={page}
        records={records}
        user={user}
        onNavigate={navigate}
        onLogout={logout}
      />
      <div className="main-area">
        <Topbar
          page={page}
          user={user}
          onToggleMenu={() => setCollapsed((open) => !open)}
        />
        <main className="content">
          {notice && (
            <div className="error-msg" role="alert">
              {notice} <button onClick={() => setNotice("")}>Dismiss</button>
            </div>
          )}
          {page === "dashboard" && (
            <Dashboard
              user={user}
              records={records}
              analysis={analysis}
              onNavigate={navigate}
              onSelectRecord={(record) => {
                setSelected(record);
                navigate("history");
              }}
            />
          )}
          {page === "resume" && (
            <ResumeAnalyzer
              file={file}
              role={role}
              busy={busy}
              error={error}
              dragging={dragging}
              setDragging={setDragging}
              setRole={setRole}
              onAcceptFile={acceptFile}
              onAnalyze={analyze}
            />
          )}
          {page === "results" && analysis && (
            <ResumeResults
              analysis={analysis}
              role={role}
              onNavigate={navigate}
              onReset={() => {
                setAnalysis(null);
                setFile(null);
                navigate("resume");
              }}
            />
          )}
          {page === "interview" && (
            <Interview
              role={role}
              analysis={analysis}
              status={interview.status}
              error={error}
              isCalling={interview.isCalling}
              duration={interview.duration}
              transcript={interview.transcript}
              score={interview.score}
              onStart={interview.startCall}
              onStop={interview.stopCall}
            />
          )}
          {page === "history" && (
            <History
              records={records}
              selected={selected}
              onSelect={setSelected}
              onNavigate={navigate}
              onCloseSelected={() => setSelected(null)}
            />
          )}
        </main>
        <Footer />
      </div>
    </div>
  );
}
