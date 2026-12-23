import { Component, computed, input } from '@angular/core';
import { PainPointsContent } from '@core/models/custom-page-blocks.model';

@Component({
  selector: 'app-what-can-be-modeled-analytics',
  templateUrl: './what-can-be-modeled-analytics.component.html',
  styleUrls: ['./analytics-blocks.css', './what-can-be-modeled-analytics.component.css'],
})
export class WhatCanBeModeledAnalyticsComponent {
  readonly content = input.required<PainPointsContent>();

  readonly modelItems = computed(() =>
    this.content().points.map((label, index) => ({
      code: `VAR_0${index + 1}`,
      label,
      featured: index === 0 || index === this.content().points.length - 1,
    }))
  );
}
