import { AfterViewInit, Directive, ElementRef, OnDestroy, inject } from '@angular/core';

@Directive({
  selector: '[appArtworkLens]',
  standalone: true,
})
export class ArtworkLensDirective implements AfterViewInit, OnDestroy {
  private readonly host = inject(ElementRef<HTMLElement>);
  private sleeve: HTMLElement | null = null;
  private art: HTMLElement | null = null;
  private readonly onMove = (event: PointerEvent) => this.light(event);
  private readonly onLeave = () => this.hide();

  ngAfterViewInit(): void {
    if (typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const host = this.host.nativeElement as HTMLElement;
    this.art = host.matches('.album-player-img, .logo-imgs')
      ? host
      : host.querySelector('.album-player-img, .logo-imgs');
    if (!this.art) {
      return;
    }

    if (host.querySelector('.artwork-sleeve')) {
      return;
    }

    this.sleeve = document.createElement('div');
    this.sleeve.className = 'artwork-sleeve';
    this.sleeve.setAttribute('aria-hidden', 'true');
    host.appendChild(this.sleeve);

    host.addEventListener('pointerenter', this.onMove);
    host.addEventListener('pointermove', this.onMove);
    host.addEventListener('pointerleave', this.onLeave);
  }

  ngOnDestroy(): void {
    const host = this.host.nativeElement;
    host.removeEventListener('pointerenter', this.onMove);
    host.removeEventListener('pointermove', this.onMove);
    host.removeEventListener('pointerleave', this.onLeave);
    this.sleeve?.remove();
  }

  private light(event: PointerEvent): void {
    const host = this.host.nativeElement;
    const sleeve = this.sleeve;
    if (!this.art || !sleeve) {
      return;
    }
    const hostRect = host.getBoundingClientRect();
    if (!hostRect.width || !hostRect.height) {
      return;
    }
    sleeve.style.setProperty('--sleeve-x', `${event.clientX - hostRect.left}px`);
    sleeve.style.setProperty('--sleeve-y', `${event.clientY - hostRect.top}px`);
    host.classList.add('is-lit');
  }

  private hide(): void {
    this.host.nativeElement.classList.remove('is-lit');
  }
}
