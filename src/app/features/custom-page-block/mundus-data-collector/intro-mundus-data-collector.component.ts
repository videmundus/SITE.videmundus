import { Component, inject, input } from '@angular/core';
import { HeroSplitContent } from '@core/models/custom-page-blocks.model';
import { LetsTalkOverlayService } from '@shared/services/lets-talk-overlay.service';

@Component({
  selector: 'app-intro-mundus-data-collector',
  imports: [],
  templateUrl: './intro-mundus-data-collector.component.html',
  styleUrls: ['./intro-mundus-data-collector.component.css']
})
export class IntroMundusDataCollectorComponent {
  readonly content = input.required<HeroSplitContent>();
  readonly letsTalkOverlay = inject(LetsTalkOverlayService);  
}
