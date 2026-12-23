import { Component, input } from '@angular/core';
import { PainPointsContent } from '@core/models/custom-page-blocks.model';

@Component({
  selector: 'app-pain-points',
  templateUrl: './pain-points.component.html',
  styleUrl: './pain-points.component.css',
})
export class PainPointsComponent {
  readonly content = input.required<PainPointsContent>();
}
