export const serializeInterview = (record) => ({
  id: String(record._id),
  role: record.role,
  overall: record.overall,
  duration: record.duration,
  summary: record.summary,
  transcript: record.transcript,
  factors: record.factors,
  createdAt: record.createdAt,
});
