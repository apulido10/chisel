import type { Day } from './day';

const STORAGE_KEY = 'chisel.days';

type KeyValueStore = {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
};

function readAllDays(store: KeyValueStore): Record<string, Day> {
  const saved = store.getItem(STORAGE_KEY);
  return saved ? JSON.parse(saved) : {};
}

export function saveDay(day: Day, store: KeyValueStore = localStorage): void {
  const days = readAllDays(store);
  days[day.date] = day;
  store.setItem(STORAGE_KEY, JSON.stringify(days));
}

export function loadDay(
  date: string,
  store: KeyValueStore = localStorage,
): Day | null {
  const days = readAllDays(store);
  return days[date] ?? null;
}
