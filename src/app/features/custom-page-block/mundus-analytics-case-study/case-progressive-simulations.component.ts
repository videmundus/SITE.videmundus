import { Component, input } from '@angular/core';
import { SimulationRound } from '@core/models/analytics-case-study-operation-cycle';


@Component({
  selector: 'app-case-progressive-simulations',
  standalone: true,
  templateUrl: './case-progressive-simulations.component.html',
  styleUrl: './case-progressive-simulations.component.css',
})
export class CaseProgressiveSimulationsComponent {
  readonly badge = input.required<string>();
  readonly title = input.required<string>();
  readonly lead = input.required<string>();
  readonly simulations = input.required<SimulationRound[]>();
}
