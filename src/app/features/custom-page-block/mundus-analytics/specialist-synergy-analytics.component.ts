import { Component, input } from '@angular/core';
import { LetsTalkContent } from '@core/models/custom-page-blocks.model';

@Component({
  selector: 'app-specialist-synergy-analytics',
  templateUrl: './specialist-synergy-analytics.component.html',
  styleUrls: ['./analytics-blocks.css', './specialist-synergy-analytics.component.css'],
})
export class SpecialistSynergyAnalyticsComponent {
  readonly content = input.required<LetsTalkContent>();
}
