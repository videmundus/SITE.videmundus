import { Component, input } from '@angular/core';
import { ContactVideMundusContent } from '@core/models/custom-page-blocks.model';

@Component({
  selector: 'app-contact-analytics',
  templateUrl: './contact-analytics.component.html',
  styleUrls: ['./analytics-blocks.css', './contact-analytics.component.css'],
})
export class ContactAnalyticsComponent {
  readonly content = input.required<ContactVideMundusContent>();
}