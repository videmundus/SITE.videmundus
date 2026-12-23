import { Component, input, signal } from '@angular/core';

export interface SensitivityFaqItem {
  category: string;
  question: string;
  answer: string;
}

@Component({
  selector: 'app-case-sensitivity-analysis',
  standalone: true,
  templateUrl: './case-sensitivity-analysis.component.html',
  styleUrl: './case-sensitivity-analysis.component.css',
})
export class CaseSensitivityAnalysisComponent {
  readonly badge = input.required<string>();
  readonly title = input.required<string>();
  readonly items = input.required<SensitivityFaqItem[]>();

  readonly openFaqIndex = signal<number | null>(0);

  toggleFaq(index: number): void {
    this.openFaqIndex.update((curr) => (curr === index ? null : index));
  }
}
