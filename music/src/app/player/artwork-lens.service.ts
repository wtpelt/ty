import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ArtworkLensService {
  private started = false;
  private observer: MutationObserver | null = null;

  start(): void {
    if (this.started || typeof window === 'undefined') {
      return;
    }
    if (typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    this.started = true;
    this.observer = new MutationObserver(() => this.scan());
    this.observer.observe(document.body, { childList: true, subtree: true });
    this.scan();
  }

  private scan(): void {
    document.querySelectorAll<HTMLElement>('.album-player-img').forEach((art) => {
      if (art.dataset['lensReady'] === 'true') {
        return;
      }
      if (art.closest('.hosted-artwork-stage') || art.hasAttribute('appArtworkLens') || art.querySelector('.artwork-sleeve')) {
        art.dataset['lensReady'] = 'true';
        return;
      }
      this.attach(art);
    });
  }

  private attach(art: HTMLElement): void {
    art.dataset['lensReady'] = 'true';
    const sleeve = document.createElement('div');
    sleeve.className = 'artwork-sleeve';
    sleeve.setAttribute('aria-hidden', 'true');
    art.appendChild(sleeve);

    const light = (event: PointerEvent) => {
      const rect = art.getBoundingClientRect();
      if (!rect.width || !rect.height) {
        return;
      }
      sleeve.style.setProperty('--sleeve-x', `${event.clientX - rect.left}px`);
      sleeve.style.setProperty('--sleeve-y', `${event.clientY - rect.top}px`);
      art.classList.add('is-lit');
    };
    art.addEventListener('pointerenter', light);
    art.addEventListener('pointermove', light);
    art.addEventListener('pointerleave', () => art.classList.remove('is-lit'));
  }
}
