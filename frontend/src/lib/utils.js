export const read = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
};

export const persist = (key, value) =>
  localStorage.setItem(key, JSON.stringify(value));

export const displayDate = (iso) =>
  new Date(iso).toLocaleString(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  });

export const initials = (name) =>
  (name || "Guest")
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

export function getError(error) {
  return /Failed to fetch|NetworkError|Load failed/i.test(error.message)
    ? "Unable to reach the API. Check the backend URL, CORS configuration, and HTTPS requirements."
    : error.message;
}

export const formatDuration = (seconds) =>
  `${Math.floor(seconds / 60)
    .toString()
    .padStart(2, "0")}:${(seconds % 60).toString().padStart(2, "0")}`;
