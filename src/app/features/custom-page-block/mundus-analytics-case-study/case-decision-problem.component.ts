import { Component, input } from '@angular/core';
import { ComparisonColumn, CostBreakdownItem } from '@core/models/analytics-case-study-blocks.model';

@Component({
  selector: 'app-case-decision-problem',
  standalone: true,
  templateUrl: './case-decision-problem.component.html',
  styleUrl: './case-decision-problem.component.css',
})
export class CaseDecisionProblemComponent {
  readonly badge = input.required<string>();
  readonly title = input.required<string>();
  readonly leadHtml = input.required<string>();
  readonly columns = input.required<ComparisonColumn[]>();
  readonly benchmarkTitle = input.required<string>();
  readonly benchmarkTag = input.required<string>();
  readonly costBreakdown = input.required<CostBreakdownItem[]>();
}
