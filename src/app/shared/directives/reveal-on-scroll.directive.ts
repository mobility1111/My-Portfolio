import { Directive, ElementRef, AfterViewInit, OnDestroy, inject } from '@angular/core';

@Directive({
  selector: '[appRevealOnScroll]',
  standalone: true
})
export class RevealOnScrollDirective implements AfterViewInit, OnDestroy {
  private readonly el = inject(ElementRef<HTMLElement>);
  private frameId?: number;
  private timerId?: ReturnType<typeof setTimeout>;

  ngAfterViewInit(): void {
    const host = this.el.nativeElement;
    host.classList.add('cg-reveal');

    // Wait one animation frame so the browser has definitely painted
    // the element in its initial (hidden) state, then reveal it.
    // This is a simple, guaranteed-to-fire fade-in — no scroll
    // position math, no IntersectionObserver timing edge cases.
    this.frameId = requestAnimationFrame(() => {
      this.timerId = setTimeout(() => {
        host.classList.add('cg-revealed');
      }, 80);
    });
  }

  ngOnDestroy(): void {
    if (this.frameId) {
      cancelAnimationFrame(this.frameId);
    }
    if (this.timerId) {
      clearTimeout(this.timerId);
    }
  }
}