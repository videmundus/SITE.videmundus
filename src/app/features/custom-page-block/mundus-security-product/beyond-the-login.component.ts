import { Component, computed, input } from '@angular/core';
import { FeaturesGridContent } from '@core/models/custom-page-blocks.model';

@Component({
  selector: 'app-beyond-the-login',
  templateUrl: './beyond-the-login.component.html',
  styleUrls: ['./security-blocks.css', './beyond-the-login.component.css'],
})
export class BeyondTheLoginComponent {
  readonly content = input.required<FeaturesGridContent>();
  readonly description = computed(() => this.content().description?.replaceAll('/n', '\n'));
}
