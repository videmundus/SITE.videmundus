import { Component, computed, input, inject } from '@angular/core';
import { Router } from '@angular/router';
import { HeroSplitContent } from '@core/models/custom-page-blocks.model';
import { LetsTalkOverlayService } from '@shared/services/lets-talk-overlay.service';

@Component({
  selector: 'app-intro-mundus-analytics',
  templateUrl: './intro-mundus-analytics.component.html',
  styleUrls: ['./analytics-blocks.css', './intro-mundus-analytics.component.css'],
})
export class IntroMundusAnalyticsComponent {
  readonly content = input.required<HeroSplitContent>();
  private router = inject(Router);
  readonly letsTalkOverlay = inject(LetsTalkOverlayService);  

  readonly headlineLines = computed(() =>
    this.content()
      .headline.split(/\r?\n|\\n/)
      .map((line) => line.trim())
      .filter(Boolean)
  );

  navigateToCaseStudy(): void {
    this.router.navigate(['/features/custom-page/mundus-analytics-case-study']);
  }

  navigateToAnalytics(fragment?: string): void {
    this.router.navigate(['/features/custom-page/mundus-analytics'], { fragment });
  }
}