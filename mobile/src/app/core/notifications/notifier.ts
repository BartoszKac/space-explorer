import { Injectable } from '@angular/core';
import { LocalNotifications } from '@capacitor/local-notifications';

export interface ScheduledNotification {
  readonly id: number;
  readonly title: string;
  readonly body: string;
  readonly at: Date;
}

@Injectable({ providedIn: 'root' })
export class Notifier {
  async ensurePermission(): Promise<boolean> {
    try {
      const current = await LocalNotifications.checkPermissions();
      if (current.display === 'granted') {
        return true;
      }
      const requested = await LocalNotifications.requestPermissions();
      return requested.display === 'granted';
    } catch {
      return false;
    }
  }

  async replace(idRange: readonly [number, number], notifications: readonly ScheduledNotification[]): Promise<void> {
    if (!(await this.hasPermission())) {
      return;
    }
    const pending = await LocalNotifications.getPending();
    const stale = pending.notifications.filter((notification) => notification.id >= idRange[0] && notification.id <= idRange[1]);
    if (stale.length > 0) {
      await LocalNotifications.cancel({ notifications: stale.map(({ id }) => ({ id })) });
    }
    if (notifications.length > 0) {
      await LocalNotifications.schedule({
        notifications: notifications.map(({ id, title, body, at }) => ({ id, title, body, schedule: { at, allowWhileIdle: true } })),
      });
    }
  }

  private async hasPermission(): Promise<boolean> {
    try {
      return (await LocalNotifications.checkPermissions()).display === 'granted';
    } catch {
      return false;
    }
  }
}
