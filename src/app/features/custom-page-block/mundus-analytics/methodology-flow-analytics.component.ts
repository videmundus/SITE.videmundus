// methodology-flow-analytics.component.ts
import { Component, input } from '@angular/core';
import { WordCloudContent } from '@core/models/custom-page-blocks.model';

@Component({
  selector: 'app-methodology-flow-analytics',
  templateUrl: './methodology-flow-analytics.component.html',
  styleUrls: ['./analytics-blocks.css', './methodology-flow-analytics.component.css'],
})
export class MethodologyFlowAnalyticsComponent {
  readonly content = input.required<WordCloudContent>();
}
