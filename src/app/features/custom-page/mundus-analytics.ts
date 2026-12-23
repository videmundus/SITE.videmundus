import { Component, computed, inject } from '@angular/core';
import { CustomPageService } from '@core/services';
import { SeoService } from '@core/services/seo-service';
import { FullscreenMenuComponent } from '@shared/components/menu/fullscreen-menu.component';
import { ConstraintImpactAnalyticsComponent } from '@features/custom-page-block/mundus-analytics/constraint-impact-analytics.component';
import { ContactAnalyticsComponent } from '@features/custom-page-block/mundus-analytics/contact-analytics.component';
import { DecisionLimitsAnalyticsComponent } from '@features/custom-page-block/mundus-analytics/decision-limits-analytics.component';
import { IntroMundusAnalyticsComponent } from '@features/custom-page-block/mundus-analytics/intro-mundus-analytics.component';
import { MathModelAnalyticsComponent } from '@features/custom-page-block/mundus-analytics/math-model-analytics.component';
import { MethodologyFlowAnalyticsComponent } from '@features/custom-page-block/mundus-analytics/methodology-flow-analytics.component';
import { SpecialistSynergyAnalyticsComponent } from '@features/custom-page-block/mundus-analytics/specialist-synergy-analytics.component';
import { WhatCanBeModeledAnalyticsComponent } from '@features/custom-page-block/mundus-analytics/what-can-be-modeled-analytics.component';


@Component({
  selector: 'app-mundus-analytics',
  templateUrl: './mundus-analytics.html',
  styleUrl: './mundus-analytics.css',
  imports: [
    FullscreenMenuComponent,
    IntroMundusAnalyticsComponent,
    DecisionLimitsAnalyticsComponent,
    MethodologyFlowAnalyticsComponent,
    WhatCanBeModeledAnalyticsComponent,
    ConstraintImpactAnalyticsComponent,
    MathModelAnalyticsComponent,
    SpecialistSynergyAnalyticsComponent,
    ContactAnalyticsComponent,
  ],
})
export class MundusAnalyticsProductComponent {
  private readonly pageService = inject(CustomPageService);
  private readonly seo = inject(SeoService);
  
  readonly pageResource = this.pageService.getPage('mundus-analytics');
  readonly pageConfig = computed(() =>
    this.pageResource.hasValue() ? this.pageResource.value() : undefined
  );

  readonly hero = computed(() =>
    this.pageConfig()?.blocks.find((b) => b.type === 'hero-split')?.content
  );

  readonly decisionLimits = computed(() =>
    this.pageConfig()?.blocks.find((b) => b.type === 'string-items')?.content
  );

  readonly methodologyFlow = computed(() =>
    this.pageConfig()?.blocks.find((b) => b.type === 'word-cloud')?.content
  );

  readonly modelableDomains = computed(() =>
    this.pageConfig()?.blocks.find((b) => b.type === 'pain-points')?.content
  );

  readonly constraintImpact = computed(() =>
    this.pageConfig()?.blocks.find((b) => b.type === 'treeview')?.content
  );

  readonly mathModel = computed(() =>
    this.pageConfig()?.blocks.find((b) => b.type === 'applied-experience')?.content
  );

  readonly specialistSynergy = computed(() =>
    this.pageConfig()?.blocks.find((b) => b.type === 'lets-talk')?.content
  );

  readonly contact = computed(() =>
    this.pageConfig()?.blocks.find((b) => b.type === 'contact-vide-mundus')?.content
  );
  
  ngOnInit(): void {
    this.seo.updateSeo(
      'mundus analytics | Planejamento Operacional e Otimização | Planejamento operacional auxiliado por modelagem ' + 
      'matemática, pesquisa operacional e otimização de cenários para tomada de decisão.',
      'https://www.videmundus.com/pages/vide-mundus-home'
    );
  }
}