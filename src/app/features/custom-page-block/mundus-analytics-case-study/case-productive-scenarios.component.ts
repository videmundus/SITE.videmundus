import { Component, computed, input, signal } from '@angular/core';
import { ProductiveScenario, ScenarioFilterType } from '@core/models/analytics-case-study-blocks.model';


@Component({
  selector: 'app-case-productive-scenarios',
  standalone: true,
  templateUrl: './case-productive-scenarios.component.html',
  styleUrl: './case-productive-scenarios.component.css',
})
export class CaseProductiveScenariosComponent {
  readonly badge = input.required<string>();
  readonly title = input.required<string>();
  readonly leadHtml = input.required<string>();
  readonly scenarios = input.required<ProductiveScenario[]>();

  readonly selectedFilter = signal<ScenarioFilterType>('all');

  readonly filteredScenarios = computed(() => {
    const filter = this.selectedFilter();
    const list = this.scenarios();

    if (filter === 'sequeiro') {
      return list.filter((s) => s.irrigation.startsWith('Sequeiro'));
    }
    if (filter === 'irrigado') {
      return list.filter((s) => s.irrigation.startsWith('Pivô'));
    }
    if (filter === 'top') {
      return [...list].sort((a, b) => b.netProfitHa - a.netProfitHa).slice(0, 5);
    }
    return list;
  });

  
  setFilter(filter: ScenarioFilterType): void {
    this.selectedFilter.set(filter);
  }
}
