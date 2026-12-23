import { Component, input } from '@angular/core';
import { OperationalCycleStep } from '@core/models/analytics-case-study-operation-cycle';

@Component({
  selector: 'app-case-modeling-architecture',
  standalone: true,
  templateUrl: './case-modeling-architecture.component.html',
  styleUrl: './case-modeling-architecture.component.css',
})
export class CaseModelingArchitectureComponent {
  readonly badge = input.required<string>();
  readonly title = input.required<string>();
  readonly steps = input.required<OperationalCycleStep[]>();
}
