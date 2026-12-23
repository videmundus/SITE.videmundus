import { Component, input } from '@angular/core';
import { LetsTalkContent } from '@core/models/custom-page-blocks.model';

@Component({
  selector: 'app-arborix-presentation',
  imports: [],
  templateUrl: './arborix-presentation.component.html',
  styleUrls: ['./arborix-presentation.component.css']
})
export class ArborixPresentationComponent {
  readonly content = input.required<LetsTalkContent>();
}
