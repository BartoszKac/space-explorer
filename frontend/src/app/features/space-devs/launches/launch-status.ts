import { Pipe, PipeTransform } from '@angular/core';

export type LaunchStatusTone = 'safe' | 'warning' | 'danger' | 'neutral';

const TONES: Record<string, LaunchStatusTone> = {
  Go: 'safe',
  Success: 'safe',
  'In Flight': 'safe',
  TBC: 'warning',
  TBD: 'warning',
  Hold: 'warning',
  Failure: 'danger',
  'Partial Failure': 'danger',
};

@Pipe({ name: 'launchStatusTone' })
export class LaunchStatusTonePipe implements PipeTransform {
  transform(statusCode: string | null): LaunchStatusTone {
    return (statusCode && TONES[statusCode]) || 'neutral';
  }
}
