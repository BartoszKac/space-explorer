import { DestroyRef, inject, Signal, signal } from '@angular/core';

export function currentTime(intervalMs = 1000): Signal<number> {
  const now = signal(Date.now());
  const timer = setInterval(() => now.set(Date.now()), intervalMs);
  inject(DestroyRef).onDestroy(() => clearInterval(timer));
  return now.asReadonly();
}

export function every(intervalMs: number, action: () => void): void {
  const timer = setInterval(action, intervalMs);
  inject(DestroyRef).onDestroy(() => clearInterval(timer));
}

export function countdown(targetIso: string, nowMs: number): string {
  const diffMs = new Date(targetIso).getTime() - nowMs;
  const sign = diffMs >= 0 ? 'T−' : 'T+';
  const totalSeconds = Math.floor(Math.abs(diffMs) / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const time = [hours, minutes, seconds].map((part) => String(part).padStart(2, '0')).join(':');
  return days > 0 ? `${sign} ${days} d ${time}` : `${sign} ${time}`;
}

export function daysBetween(fromIso: string, toMs: number): number {
  return Math.floor((toMs - new Date(fromIso).getTime()) / 86_400_000);
}
