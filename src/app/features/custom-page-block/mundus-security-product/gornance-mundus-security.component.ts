import { NgOptimizedImage } from '@angular/common';
import { afterNextRender, Component, DestroyRef, ElementRef, inject, input, signal, viewChild } from '@angular/core';
import { PainPointsContent } from '@core/models/custom-page-blocks.model';

@Component({
  selector: 'app-gornance-mundus-security',
  imports: [NgOptimizedImage],
  templateUrl: './gornance-mundus-security.component.html',
  styleUrls: ['./security-blocks.css', './gornance-mundus-security.component.css'],
})
export class GornanceMundusSecurityComponent {
  readonly content = input.required<PainPointsContent>();
  protected readonly desktopImageWidth = signal(208);
  private readonly textContent = viewChild.required<ElementRef<HTMLElement>>('textContent');
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => {
      let frame = 0;
      const observer = new ResizeObserver(([entry]) => {
        cancelAnimationFrame(frame);
        if (entry.contentRect.height > 0) {
          const width = Math.min(208, entry.contentRect.height * 208 / 360);
          frame = requestAnimationFrame(() => this.desktopImageWidth.set(width));
        }
      });

      observer.observe(this.textContent().nativeElement);
      this.destroyRef.onDestroy(() => {
        observer.disconnect();
        cancelAnimationFrame(frame);
      });
    });
  }
}
