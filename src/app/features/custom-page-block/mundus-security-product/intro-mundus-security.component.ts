import { NgOptimizedImage } from '@angular/common';
import { Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HeroSplitContent } from '@core/models/custom-page-blocks.model';
import { LetsTalkOverlayService } from '@shared/services/lets-talk-overlay.service';

@Component({
  selector: 'app-intro-mundus-security',
  imports: [NgOptimizedImage, RouterLink],
  templateUrl: './intro-mundus-security.component.html',
  styleUrls: ['./security-blocks.css', './intro-mundus-security.component.css'],
})
export class IntroMundusSecurityComponent {
  readonly letsTalkOverlay = inject(LetsTalkOverlayService);
  readonly content = input.required<HeroSplitContent>();
}
