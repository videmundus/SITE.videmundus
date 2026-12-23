import { Component, input } from '@angular/core';
import { CaseKpiItem } from '@core/models/analytics-case-study-blocks.model';

@Component({
  selector: 'app-case-overview',
  standalone: true,
  templateUrl: './case-overview.component.html',
  styleUrl: './case-overview.component.css',
})
export class CaseOverviewComponent {
  readonly badge = input.required<string>();
  readonly title = input.required<string>();
  readonly lead = input.required<string>();
  readonly kpis = input.required<CaseKpiItem[]>();
}
