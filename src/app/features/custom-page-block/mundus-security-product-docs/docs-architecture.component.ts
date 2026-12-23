import { Component, input } from '@angular/core';
import { DoubleBlockContent } from '@core/models/custom-page-blocks.model';

@Component({
  selector: 'app-docs-architecture',
  standalone: true,
  templateUrl: './docs-architecture.component.html',
  styleUrl: './docs-architecture.component.css',
})
export class DocsArchitectureComponent {
  readonly content = input.required<DoubleBlockContent>();
}