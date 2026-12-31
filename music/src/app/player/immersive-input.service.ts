import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ImmersiveInputService {
  lookX = 0;
  lookY = 0;
  pulse = 0;
  shove = 0;
  hitX = 0.5;
  hitY = 0.5;

  private started = false;
  private targetLookX = 0;
  private targetLookY = 0;

  start(): void {
    if (this.started || typeof window === 'undefined') {
      return;
    }
    this.started = true;
    window.addEventListener('pointermove', (event) => this.onPointerMove(event), { passive: true });
    window.addEventListener('pointerdown', (event) => this.onPointerDown(event), { passive: true });
    window.addEventListener('keydown', (event) => this.onKey(event));
    window.addEventListener('deviceorientation', (event) => this.onTilt(event), { passive: true });
  }

  step(): void {
    this.lookX += (this.targetLookX - this.lookX) * 0.08;
    this.lookY += (this.targetLookY - this.lookY) * 0.08;
    this.pulse *= 0.9;
    this.shove *= 0.88;
  }

  prefersReducedMotion(): boolean {
    return typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  private onPointerMove(event: PointerEvent): void {
    if (!window.innerWidth || !window.innerHeight) {
      return;
    }
    this.targetLookX = (event.clientX / window.innerWidth) * 2 - 1;
    this.targetLookY = (event.clientY / window.innerHeight) * 2 - 1;
  }

  private onPointerDown(event: PointerEvent): void {
    if (!window.innerWidth || !window.innerHeight) {
      return;
    }
    this.hitX = event.clientX / window.innerWidth;
    this.hitY = event.clientY / window.innerHeight;
    this.pulse = Math.max(this.pulse, 0.85);
  }

  private onKey(event: KeyboardEvent): void {
    if (event.metaKey || event.ctrlKey || event.altKey) {
      return;
    }
    if (event.code === 'Space') {
      this.pulse = 1;
      return;
    }
    if (event.key === 'ArrowLeft') {
      this.shove = -1;
      this.pulse = Math.max(this.pulse, 0.7);
      return;
    }
    if (event.key === 'ArrowRight') {
      this.shove = 1;
      this.pulse = Math.max(this.pulse, 0.7);
    }
  }

  private onTilt(event: DeviceOrientationEvent): void {
    if (event.gamma == null || event.beta == null) {
      return;
    }
    this.targetLookX = Math.max(-1, Math.min(1, event.gamma / 28));
    this.targetLookY = Math.max(-1, Math.min(1, (event.beta - 45) / 28));
  }
}
