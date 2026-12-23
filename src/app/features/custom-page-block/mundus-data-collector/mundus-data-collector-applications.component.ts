import { Component, input } from '@angular/core';
import { LinkFeaturesGridContent } from '@core/models/custom-page-blocks.model';

@Component({
  selector: 'app-mundus-data-collector-applications',
  imports: [],
  templateUrl: './mundus-data-collector-applications.component.html',
  styleUrls: ['./mundus-data-collector-applications.component.css']
})
export class MundusDataCollectorApplicationsComponent {
  readonly content = input.required<LinkFeaturesGridContent>();
}
