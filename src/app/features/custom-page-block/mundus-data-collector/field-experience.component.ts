import { Component, input } from '@angular/core';
import { AppliedExperienceContent } from '@core/models/custom-page-blocks.model';

@Component({
  selector: 'app-field-experience',
  imports: [],
  templateUrl: './field-experience.component.html',
  styleUrls: ['./field-experience.component.css']
})
export class FieldExperienceComponent {
  readonly content = input.required<AppliedExperienceContent>();
}
