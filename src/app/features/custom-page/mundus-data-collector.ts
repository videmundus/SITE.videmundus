import { Component, computed, inject } from '@angular/core';
import { SeoService } from '@core/services/seo-service';
import { CustomPageService } from '@core/services';
import { FullscreenMenuComponent } from '@shared/components/menu/fullscreen-menu.component';
import { IntroMundusDataCollectorComponent } from '@features/custom-page-block/mundus-data-collector/intro-mundus-data-collector.component';
import { DecisionMakingInTheFieldComponent } from '@features/custom-page-block/mundus-data-collector/decision-making-in-the-field.component';
import { FromFieldToDecisionComponent } from '@features/custom-page-block/mundus-data-collector/from-field-to-decision.component';
import { RealOperationsCapabilitiesComponent } from '@features/custom-page-block/mundus-data-collector/real-operations-capabilities.component';
import { ApplicationForRemoteRealityComponent } from '@features/custom-page-block/mundus-data-collector/application-for-remote-reality.component';
import { MundusDataCollectorApplicationsComponent } from '@features/custom-page-block/mundus-data-collector/mundus-data-collector-applications.component';
import { ArborixPresentationComponent } from '@features/custom-page-block/mundus-data-collector/arborix-presentation.component';
import { FieldExperienceComponent } from '@features/custom-page-block/mundus-data-collector/field-experience.component';
import { MundusDataCollectorContactComponent } from '@features/custom-page-block/mundus-data-collector/mundus-data-collector-contact.component';


@Component({
  selector: 'app-mundus-data-collector',
  templateUrl: './mundus-data-collector.html',
  styleUrl: './mundus-data-collector.css',
  imports: [
    FullscreenMenuComponent,
    IntroMundusDataCollectorComponent,
    DecisionMakingInTheFieldComponent,
    FromFieldToDecisionComponent,
    RealOperationsCapabilitiesComponent,
    ApplicationForRemoteRealityComponent,
    MundusDataCollectorApplicationsComponent,
    ArborixPresentationComponent,
    FieldExperienceComponent,
    MundusDataCollectorContactComponent
  ]
})
export class MundusDataCollectorComponent {
  private readonly pageService = inject(CustomPageService);
  private readonly seo = inject(SeoService);

  readonly pageResource = this.pageService.getPage('mundus-data-collector');

  ngOnInit(): void {
    this.seo.updateSeo(
      'mundus data collector | Coleta Inteligente de Dados em Campo | Coleta inteligente de dados em campo com foco em ' + 
      'rastreabilidade, auditoria e qualidade da informação para operações corporativas e ambientais.',
      'https://www.videmundus.com/pages/vide-mundus-home'
    );
  }

  readonly pageConfig = computed(() =>
    this.pageResource.hasValue() ? this.pageResource.value() : undefined
  );


  // =========================================================================
  // CONTROLES EM MEMÓRIA POR TYPE ÚNICO (1:1 COM O BANCO DE DADOS)
  // =========================================================================

  // Bloco 01: HERO
  readonly heroContent = computed(() => {
    const block = this.pageConfig()?.blocks.find((b) => b.type === 'hero-split');
    return block?.type === 'hero-split' ? block.content : undefined;
  });

  // Bloco 02: Dados nascem em campo + Imagem Full Width P&B
  readonly originStoryContent = computed(() => {
    const block = this.pageConfig()?.blocks.find((b) => b.type === 'string-items');
    return block?.type === 'string-items' ? block.content : undefined;
  });

  // Bloco 03: Do campo para a decisão (Animação estilo Linear)
  readonly animatedFlowContent = computed(() => {
    const block = this.pageConfig()?.blocks.find((b) => b.type === 'animated-flow');
    return block?.type === 'animated-flow' ? block.content : undefined;
  });

  // Bloco 04: Construído para operações reais (6 pilares)
  readonly featuresGridContent = computed(() => {
    const block = this.pageConfig()?.blocks.find((b) => b.type === 'features-grid');
    return block?.type === 'features-grid' ? block.content : undefined;
  });

  // Bloco 05: Ambientes remotos não são exceção
  readonly remoteRealityContent = computed(() => {
    const block = this.pageConfig()?.blocks.find((b) => b.type === 'pain-points');
    return block?.type === 'pain-points' ? block.content : undefined;
  });

  // Bloco 06: Aplicações
  readonly applicationsContent = computed(() => {
    const block = this.pageConfig()?.blocks.find((b) => b.type === 'link-features-grid');
    return block?.type === 'link-features-grid' ? block.content : undefined;
  });

  // Bloco 07: arborix (Easter Egg editorial sem CTA)
  readonly arborixEasterEggContent = computed(() => {
    const block = this.pageConfig()?.blocks.find((b) => b.type === 'lets-talk');
    return block?.type === 'lets-talk' ? block.content : undefined;
  });

  // Bloco 08: Experiência construída em campo
  readonly fieldExperienceContent = computed(() => {
    const block = this.pageConfig()?.blocks.find((b) => b.type === 'applied-experience');
    return block?.type === 'applied-experience' ? block.content : undefined;
  });

  // Bloco 09: Contato
  readonly contactContent = computed(() => {
    const block = this.pageConfig()?.blocks.find((b) => b.type === 'contact-vide-mundus');
    return block?.type === 'contact-vide-mundus' ? block.content : undefined;
  });
}