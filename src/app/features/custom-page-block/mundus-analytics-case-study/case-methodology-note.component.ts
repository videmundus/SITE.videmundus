import { Component, input } from '@angular/core';
import { BibliographySource, MethodologyPremiseItem } from '@core/models/analytics-case-study-blocks.model';

@Component({
  selector: 'app-case-methodology-note',
  standalone: true,
  templateUrl: './case-methodology-note.component.html',
  styleUrl: './case-methodology-note.component.css',
})
export class CaseMethodologyNoteComponent {
  readonly badge = input.required<string>();
  readonly title = input.required<string>();
  readonly lead = input.required<string>();
  readonly premises = input.required<MethodologyPremiseItem[]>();
  readonly disclaimer = input.required<string>();
  readonly bibliographySource = input<BibliographySource>();
}
