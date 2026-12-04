import { useEffect, useRef, useState } from "react";
import { INTERVIEW_API } from "../lib/constants";
import { api } from "../lib/api";
import { getError } from "../lib/utils";

export default function useInterview({
  token,
  role,
  analysisRef,
  setRecords,
  setError,
}) {
  const [status, setStatus] = useState(
    "Ready when you are. Jiya will start the conversation.",
  );
  const [isCalling, setIsCalling] = useState(false);
  const [duration, setDuration] = useState(0);
  const [transcript, setTranscript] = useState([]);
  const [score, setScore] = useState(null);

  const vapi = useRef(null);
  const silence = useRef(null);
  const closing = useRef(null);
  const callStarted = useRef(null);
  const lines = useRef([]);
  const lastCallEnded = useRef(false);

  useEffect(() => {
    if (!isCalling) return;
    const id = setInterval(() => setDuration((x) => x + 1), 1000);
    return () => clearInterval(id);
  }, [isCalling]);

  useEffect(
    () => () => {
      clearTimeout(silence.current);
      clearTimeout(closing.current);
      try {
        vapi.current?.stop();
      } catch {}
    },
    [],
  );

  function logLine(text, kind = "system") {
    setTranscript((old) => [
      ...old,
      { text, kind, time: new Date().toLocaleTimeString() },
    ]);
  }

  function stopSilence() {
    clearTimeout(silence.current);
    clearTimeout(closing.current);
  }

  function resetSilence() {
    stopSilence();
    silence.current = setTimeout(() => {
      try {
        vapi.current?.send({
          type: "add-message",
          message: {
            role: "system",
            content:
              "The candidate has been silent for 15 seconds. Gently ask if they are still there.",
          },
        });
      } catch {}
      closing.current = setTimeout(() => {
        try {
          vapi.current?.send({
            type: "add-message",
            message: {
              role: "system",
              content:
                "The candidate is still not responding. Wrap up the interview politely and say goodbye.",
            },
          });
        } catch {}
      }, 15000);
    }, 15000);
  }

  async function requestScore() {
    const content = lines.current.join("\n");
    if (!content.trim()) {
      setStatus("Interview ended. No transcript was captured for scoring.");
      return;
    }
    setStatus("Interview completed. Generating your score…");
    try {
      const res = await fetch(`${INTERVIEW_API}/api/interview/score`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ transcript: content }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.error) {
        throw new Error(data.detail || data.error || `HTTP ${res.status}`);
      }
      setScore(data);
      const item = {
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
        role: role || "General interview",
        overall: Number(data.overall) || 0,
        duration: Math.round(
          (Date.now() - (callStarted.current || Date.now())) / 1000,
        ),
        factors: data,
        summary: data.summary || "",
        transcript: content,
      };
      const saved = await api("/api/interviews", {
        token,
        method: "POST",
        body: item,
      });
      setRecords((prev) => [saved.interview, ...prev]);
      setStatus("Great work! Your interview results are saved in MongoDB.");
    } catch (err) {
      setStatus("Scoring failed: " + getError(err));
    }
  }

  async function startCall() {
    setError("");
    setScore(null);
    setTranscript([]);
    lines.current = [];
    lastCallEnded.current = false;
    setDuration(0);
    setStatus("Connecting you with Jiya…");
    try {
      const res = await fetch(`${INTERVIEW_API}/api/interview/start`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          resume_analysis: analysisRef.current,
          previous_qa: [],
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(
          data.detail ? JSON.stringify(data.detail) : `HTTP ${res.status}`,
        );
      }
      if (!data.vapi_public_key || !data.assistant) {
        throw new Error(
          "Interview start API returned incomplete Vapi configuration.",
        );
      }
      const { default: Vapi } = await import("@vapi-ai/web");
      const instance = new Vapi(data.vapi_public_key);
      vapi.current = instance;
      instance.on("call-start", () => {
        callStarted.current = Date.now();
        setIsCalling(true);
        setStatus("Interview live · Jiya will speak first.");
        resetSilence();
      });
      instance.on("call-end", async () => {
        if (lastCallEnded.current) return;
        lastCallEnded.current = true;
        setIsCalling(false);
        stopSilence();
        setStatus("Interview ended. Preparing feedback…");
        await requestScore();
      });
      instance.on("speech-start", () => {
        stopSilence();
        logLine("Jiya is speaking…");
      });
      instance.on("speech-end", () => resetSilence());
      instance.on("message", (message) => {
        if (
          message.type === "transcript" &&
          message.transcriptType === "final"
        ) {
          const who = message.role === "assistant" ? "Jiya" : "Candidate";
          const line = `${who}: ${message.transcript}`;
          lines.current.push(line);
          logLine(line, "speech");
          if (message.role === "user") resetSilence();
        }
      });
      instance.on("error", (err) => {
        setError(`Interview error: ${err?.message || "Connection issue"}`);
        stopSilence();
      });
      await instance.start(data.assistant);
    } catch (err) {
      setStatus("Interview could not start.");
      setError(getError(err));
      setIsCalling(false);
    }
  }

  function stopCall() {
    stopSilence();
    try {
      vapi.current?.stop();
    } catch {}
    setStatus("Ending the call…");
  }

  return {
    status,
    isCalling,
    duration,
    transcript,
    score,
    startCall,
    stopCall,
  };
}
