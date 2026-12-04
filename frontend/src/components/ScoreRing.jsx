export default function ScoreRing({
  value = 0,
  label = "Overall score",
  size = "lg",
}) {
  const score = Math.max(0, Math.min(100, Number(value) || 0));

  return (
    <div className={`score-ring ${size}`} style={{ "--score": `${score}%` }}>
      <div>
        <b>{Math.round(score)}</b>
        <small>/100</small>
      </div>
      <span className="sr-only">
        {label}: {Math.round(score)} of 100
      </span>
    </div>
  );
}
