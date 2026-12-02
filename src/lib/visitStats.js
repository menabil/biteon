import { readAppStorageItem } from "./storage.js";

const VISITS_KEY = "biteon-visit-stats";
const SESSION_FLAG = "biteon-visit-counted";

// Local (device timezone) date key in YYYY-MM-DD format.
const getDateKey = (date = new Date()) => date.toLocaleDateString("en-CA");

const readStats = () => {
  const raw = readAppStorageItem(VISITS_KEY);
  if (!raw) return {};
  try {
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" && !Array.isArray(parsed)
      ? parsed
      : {};
  } catch {
    return {};
  }
};

// A visitor is counted once per browser session, per day.
export const recordVisit = () => {
  try {
    const todayKey = getDateKey();
    if (sessionStorage.getItem(SESSION_FLAG) === todayKey) return;

    const stats = readStats();
    stats[todayKey] = (Number(stats[todayKey]) || 0) + 1;
    localStorage.setItem(VISITS_KEY, JSON.stringify(stats));
    sessionStorage.setItem(SESSION_FLAG, todayKey);
  } catch {
    // Storage can be unavailable in private or restricted browser contexts.
  }
};

export const getVisitStats = () => readStats();

export const getTotalVisitors = () =>
  Object.values(readStats()).reduce(
    (total, value) => total + (Number(value) || 0),
    0,
  );

export const getRecentVisitorSeries = (days = 7) => {
  const stats = readStats();
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const series = [];
  for (let offset = days - 1; offset >= 0; offset -= 1) {
    const day = new Date(today);
    day.setDate(today.getDate() - offset);
    const key = getDateKey(day);
    series.push({
      date: key,
      label: day.toLocaleDateString(undefined, { weekday: "short" }),
      value: Number(stats[key]) || 0,
    });
  }
  return series;
};
