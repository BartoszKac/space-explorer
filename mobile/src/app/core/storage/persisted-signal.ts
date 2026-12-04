import { effect, signal, WritableSignal } from '@angular/core';

export function persistedSignal<T>(key: string, initial: T): WritableSignal<T> {
  const state = signal<T>(read(key, initial));
  effect(() => localStorage.setItem(key, JSON.stringify(state())));
  return state;
}

function read<T>(key: string, initial: T): T {
  const stored = localStorage.getItem(key);
  if (stored === null) {
    return initial;
  }
  try {
    const parsed = JSON.parse(stored) as T;
    return isPlainObject(initial) && isPlainObject(parsed) ? { ...initial, ...parsed } : parsed;
  } catch {
    return initial;
  }
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}
