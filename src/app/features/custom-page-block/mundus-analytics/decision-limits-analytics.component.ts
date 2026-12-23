import { Component, input } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { StringItemsContent } from '@core/models/custom-page-blocks.model';

@Component({
  selector: 'app-decision-limits-analytics',
  templateUrl: './decision-limits-analytics.component.html',
  styleUrls: ['./analytics-blocks.css', './decision-limits-analytics.component.css'],
})
export class DecisionLimitsAnalyticsComponent {
  readonly content = input.required<StringItemsContent>();

  constructor(private sanitizer: DomSanitizer) {}

  getSafeHtml(html: string): SafeHtml {
    return this.sanitizer.bypassSecurityTrustHtml(html);
  }
}
