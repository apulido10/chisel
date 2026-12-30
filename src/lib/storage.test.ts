import { describe, it, expect, beforeEach } from 'vitest';
import { loadDay, saveDay } from './storage';
import { createEmptyDay } from './day';

beforeEach(() => {
  localStorage.clear();
});

describe('loadDay', () => {
  it('returns null when nothing has been saved', () => {
    expect(loadDay('2026-12-28')).toBeNull();
  });

  it('returns a page that was saved', () => {
    const day = createEmptyDay('2028-12-28');
    saveDay(day);
    expect(loadDay('2028-12-28')).toEqual(day);
  });

  it('replaces the page when the same date is saved again', () => {
    const morning = createEmptyDay('2026-12-28');
    saveDay(morning);

    const evening = { ...morning, calories: 2100 };
    saveDay(evening);

    expect(loadDay('2026-12-28')).toEqual(evening);
  });
});
