import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '@core/services/seo-service';
import { FullscreenMenuComponent } from '@shared/components/menu/fullscreen-menu.component';
import { LetsTalkContent } from '@core/models/custom-page-blocks.model';
import { LetsTalkOverlayComponent } from '@shared/pages/lets-talk-overlay.component';
import {
  CaseDecisionProblemComponent,
  CaseMethodologyNoteComponent,
  CaseModelingArchitectureComponent,
  CaseOverviewComponent,
  CaseProductiveScenariosComponent,
  CaseProgressiveSimulationsComponent,
  CaseSensitivityAnalysisComponent,
} from '@features/custom-page-block/mundus-analytics-case-study';
import { CustomPageService } from '@core/services';


@Component({
  selector: 'app-mundus-analytics-case-study',
  standalone: true,
  imports: [
    RouterLink,
    FullscreenMenuComponent,
    LetsTalkOverlayComponent,
    CaseOverviewComponent,
    CaseDecisionProblemComponent,
    CaseModelingArchitectureComponent,
    CaseProductiveScenariosComponent,
    CaseProgressiveSimulationsComponent,
    CaseSensitivityAnalysisComponent,
    CaseMethodologyNoteComponent,
  ],
  templateUrl: './mundus-analytics-case-study.html',
  styleUrl: './mundus-analytics-case-study.css',
})
export class MundusAnalyticsCaseStudyComponent implements OnInit {
  private readonly pageService = inject(CustomPageService);
  private readonly seo = inject(SeoService);

  readonly pageResource = this.pageService.getPage('mundus-analytics-case-study');
  readonly pageConfig = computed(() =>
    this.pageResource.hasValue() ? this.pageResource.value() : undefined
  );

  // Extração tipada dos 8 blocos armazenados no banco de dados
  readonly sidebarNav = computed(() =>
    this.pageConfig()?.blocks.find((b) => b.type === 'docs-sidebar-nav')?.content
  );
  readonly overview = computed(() =>
    this.pageConfig()?.blocks.find((b) => b.type === 'case-overview')?.content
  );
  readonly decisionProblem = computed(() =>
    this.pageConfig()?.blocks.find((b) => b.type === 'comparison-benchmark')?.content
  );
  readonly modelingArchitecture = computed(() =>
    this.pageConfig()?.blocks.find((b) => b.type === 'complex-problems')?.content
  );
  readonly productiveScenarios = computed(() =>
    this.pageConfig()?.blocks.find((b) => b.type === 'scenarios-matrix')?.content
  );
  readonly progressiveSimulations = computed(() =>
    this.pageConfig()?.blocks.find((b) => b.type === 'simulations-grid')?.content
  );
  readonly sensitivityAnalysis = computed(() =>
    this.pageConfig()?.blocks.find((b) => b.type === 'docs-faq')?.content
  );
  readonly methodologyNote = computed(() =>
    this.pageConfig()?.blocks.find((b) => b.type === 'methodology-note')?.content
  );

  // Controle de estado para formulário "Fale com um especialista"
  readonly isLetsTalkOpen = signal<boolean>(false);
  
  readonly letsTalkContent: LetsTalkContent = {
    title: 'FALE COM UM ESPECIALISTA',
    subtitle: 'Vamos estruturar o modelo matemático ou analítico da sua operação.',
    contactEmail: 'contato@videmundus.com',
  };
  
  openLetsTalk(): void {
    this.isLetsTalkOpen.set(true);
  }
  
  closeLetsTalk(): void {
    this.isLetsTalkOpen.set(false);
  }
  
  // Controle de estado para seção ativa
  readonly activeSection = signal<string>('visao-geral');
  scrollToSection(sectionId: string): void {
    this.activeSection.set(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  ngOnInit(): void {
    this.seo.updateSeo(
      'Estudo de Caso: Otimização de Cenários na Sojicultura | mundus analytics',
      'Como a programação linear aplicada a 16 cenários produtivos e 36 restrições operacionais apoia decisões de alocação de área, caixa e recursos hídricos.',
      'videmundus.com'
    );
  }
}
