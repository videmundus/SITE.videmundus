import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LinkFeaturesGridContent } from '@core/models/custom-page-blocks.model';

@Component({
  selector: 'app-scenario-of-real-world-problems',
  imports: [RouterLink],
  templateUrl: './scenario-of-real-world-problems.component.html',
  styleUrls: ['./security-blocks.css', './scenario-of-real-world-problems.component.css'],
})
export class ScenarioOfRealWorldProblemsComponent {
  readonly content = input.required<LinkFeaturesGridContent>();
}
