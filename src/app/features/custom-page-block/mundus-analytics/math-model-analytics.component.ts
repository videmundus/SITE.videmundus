import { Component, computed, input } from '@angular/core';
import { AppliedExperienceContent } from '@core/models/custom-page-blocks.model';

@Component({
  selector: 'app-math-model-analytics',
  templateUrl: './math-model-analytics.component.html',
  styleUrls: ['./analytics-blocks.css', './math-model-analytics.component.css'],
})
export class MathModelAnalyticsComponent {
  readonly content = input.required<AppliedExperienceContent>();

  readonly objectiveItem = computed(() => this.content().specialties[0]);
  readonly constraintItems = computed(() => this.content().specialties.slice(1));
}
