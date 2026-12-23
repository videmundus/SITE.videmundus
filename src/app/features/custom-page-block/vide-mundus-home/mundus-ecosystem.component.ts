import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LinkFeaturesGridContent } from '@core/models/custom-page-blocks.model';


@Component({
  selector: 'app-mundus-ecosystem',
  imports: [RouterLink],
  templateUrl: './mundus-ecosystem.component.html',
  styleUrls: ['./mundus-ecosystem.component.css']
})
export class MundusEcosystemComponent {
  readonly content = input.required<LinkFeaturesGridContent>();
}