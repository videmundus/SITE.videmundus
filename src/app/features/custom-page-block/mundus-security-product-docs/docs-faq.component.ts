// docs-faq.component.ts
import { Component, input, signal } from '@angular/core';
import { DocsFaqContent } from '@core/models/custom-page-blocks.model';

@Component({
  selector: 'app-docs-faq',
  standalone: true,
  templateUrl: './docs-faq.component.html',
  styleUrl: './docs-faq.component.css',
})
export class DocsFaqComponent {
  readonly content = input.required<DocsFaqContent>();
  readonly openIndex = signal<number | null>(0);

  toggle(index: number): void {
    this.openIndex.update((current) => (current === index ? null : index));
  }
}
