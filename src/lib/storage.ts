import type { Day } from './day';

const STORAGE_KEY = 'chisel.days';

function readAllDays(): Record<string, Day> {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved ? JSON.parse(saved) : {};
}

export function saveDay(day: Day): void {
  const days = readAllDays();
  days[day.date] = day;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(days));
}

export function loadDay(date: string): Day | null {
  const days = readAllDays();
  return days[date] ?? null;
}
