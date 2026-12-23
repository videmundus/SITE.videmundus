import { Component, input } from '@angular/core';
import { FeaturesGridContent } from '@core/models/custom-page-blocks.model';

@Component({
  selector: 'app-real-operations-capabilities',
  imports: [],
  templateUrl: './real-operations-capabilities.component.html',
  styleUrls: ['./real-operations-capabilities.component.css']
})
export class RealOperationsCapabilitiesComponent {
  readonly content = input.required<FeaturesGridContent>();
}
