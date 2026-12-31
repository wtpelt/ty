import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class BackgroundViewService {
  readonly active = signal(false);

  enter(): void {
    this.active.set(true);
    document.body.classList.add('is-background-view');
    const root = document.documentElement;
    if (!document.fullscreenElement && root.requestFullscreen) {
      void root.requestFullscreen().catch(() => undefined);
    }
  }

  exit(): void {
    this.active.set(false);
    document.body.classList.remove('is-background-view');
    if (document.fullscreenElement && document.exitFullscreen) {
      void document.exitFullscreen().catch(() => undefined);
    }
  }

  toggle(): void {
    if (this.active()) {
      this.exit();
      return;
    }
    this.enter();
  }
}
