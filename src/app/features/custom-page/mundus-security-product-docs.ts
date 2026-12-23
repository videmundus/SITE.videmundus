import { Component, computed, inject, signal } from '@angular/core';
import { SeoService } from '@core/services/seo-service';
import { CustomPageService } from '@core/services';
import { FullscreenMenuComponent } from '@shared/components/menu/fullscreen-menu.component';
import { DocsArchitectureComponent } from '@features/custom-page-block/mundus-security-product-docs/docs-architecture.component';
import { DocsFaqComponent } from '@features/custom-page-block/mundus-security-product-docs/docs-faq.component';


@Component({
  selector: 'app-mundus-security-docs',
  standalone: true,
  templateUrl: './mundus-security-product-docs.html',
  styleUrl: './mundus-security-product-docs.css',
  imports: [
    FullscreenMenuComponent,
    DocsArchitectureComponent,
    DocsFaqComponent
  ],
})
export class MundusSecurityDocsComponent {
  private readonly pageService = inject(CustomPageService);
  private readonly seo = inject(SeoService);

  readonly pageResource = this.pageService.getPage('mundus-security-product-docs');
  readonly pageConfig = computed(() =>
    this.pageResource.hasValue() ? this.pageResource.value() : undefined
  );

  // Extração tipada dos 6 blocos únicos da documentação
  readonly overview = computed(() =>
    this.pageConfig()?.blocks.find((b) => b.type === 'hero-split')?.content
  );
  readonly concepts = computed(() =>
    this.pageConfig()?.blocks.find((b) => b.type === 'features-grid')?.content
  );
  readonly quickstart = computed(() =>
    this.pageConfig()?.blocks.find((b) => b.type === 'complex-problems')?.content
  );
  readonly architecture = computed(() =>
    this.pageConfig()?.blocks.find((b) => b.type === 'double-block')?.content
  );
  readonly securityControls = computed(() =>
    this.pageConfig()?.blocks.find((b) => b.type === 'pain-points')?.content
  );
  readonly apiReference = computed(() =>
    this.pageConfig()?.blocks.find((b) => b.type === 'link-features-grid')?.content
  );
  readonly faq = computed(() =>
    this.pageConfig()?.blocks.find((b) => b.type === 'docs-faq')?.content
  );

  readonly activeSection = signal<string>('visao-geral');
  readonly copiedStepId = signal<string | null>(null);

  readonly navGroups = [
    {
      group: 'Introdução',
      items: [
        { id: 'visao-geral', label: 'Visão Geral', icon: 'overview' },
        { id: 'conceitos', label: 'Conceitos Fundamentais', icon: 'concepts' },
      ],
    },
    {
      group: 'Implementação',
      items: [
        { id: 'primeira-integracao', label: 'Primeira Integração', icon: 'code' },
        { id: 'arquitetura', label: 'Arquitetura & Fluxos', icon: 'architecture' },
        { id: 'controles-seguranca', label: 'Controles de Segurança', icon: 'shield' },
      ],
    },
    {
      group: 'Referência',
      items: [
        { id: 'api-reference', label: 'API Reference & SDK', icon: 'api' },
        { id: 'faq-tecnico', label: 'FAQ Técnico', icon: 'faq' },
      ],
    },
  ];

  ngOnInit(): void {
    this.seo.updateSeo(
      'mundus security documentation | Guia técnico de arquitetura, conceitos fundamentais, integração via API REST e ' + 
      'SDK .NET para autenticação JWT, controle de acesso tridimensional e auditoria transacional.',
      'https://www.videmundus.com/features/custom-page/mundus-security-product-docs'
    );
  }

  scrollToSection(sectionId: string): void {
    this.activeSection.set(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  copySnippet(stepId: string, code: string): void {
    navigator.clipboard?.writeText(code).then(() => {
      this.copiedStepId.set(stepId);
      setTimeout(() => this.copiedStepId.set(null), 2000);
    });
  }
}
