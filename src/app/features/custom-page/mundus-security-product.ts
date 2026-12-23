import { Component, computed, inject } from '@angular/core';
import { CustomPageService } from '@core/services';
import { SeoService } from '@core/services/seo-service';
import { FullscreenMenuComponent } from '@shared/components/menu/fullscreen-menu.component';
import { IntroMundusSecurityComponent } from '@features/custom-page-block/mundus-security-product/intro-mundus-security.component';
import { PurposeMundusSecurityComponent } from '@features/custom-page-block/mundus-security-product/purpose-mundus-security.component';
import { BeyondTheLoginComponent } from '@features/custom-page-block/mundus-security-product/beyond-the-login.component';
import { PermissionsCarlosComponent } from '@features/custom-page-block/mundus-security-product/permissions-carlos.component';
import { GornanceMundusSecurityComponent } from '@features/custom-page-block/mundus-security-product/gornance-mundus-security.component';
import { AuditoryMundusSecurityComponent } from '@features/custom-page-block/mundus-security-product/auditory-mundus-security.component';
import { ScenarioOfRealWorldProblemsComponent } from '@features/custom-page-block/mundus-security-product/scenario-of-real-world-problems.component';
import { ArchitectureMundusSecurityComponent } from '@features/custom-page-block/mundus-security-product/architecture-mundus-security.component';
import { ContactMundusSecurityComponent } from '@features/custom-page-block/mundus-security-product/contact-mundus-security.component';

@Component({
  selector: 'app-mundus-security-product',
  templateUrl: './mundus-security-product.html',
  styleUrl: './mundus-security-product.css',
  imports: [
    FullscreenMenuComponent,
    IntroMundusSecurityComponent,
    PurposeMundusSecurityComponent,
    BeyondTheLoginComponent,
    PermissionsCarlosComponent,
    GornanceMundusSecurityComponent,
    AuditoryMundusSecurityComponent,
    ScenarioOfRealWorldProblemsComponent,
    ArchitectureMundusSecurityComponent,
    ContactMundusSecurityComponent
  ],
})
export class MundusSecurityProductComponent {
  private readonly pageService = inject(CustomPageService);
  private readonly seo = inject(SeoService);

  readonly pageResource = this.pageService.getPage('mundus-security-product');
  readonly pageConfig = computed(() => this.pageResource.hasValue() ? this.pageResource.value() : undefined);

  readonly intro = computed(() => 
    this.pageConfig()?.blocks.find(block => block.type === 'hero-split')?.content);

  readonly purpose = computed(() => 
    this.pageConfig()?.blocks.find(block => block.type === 'string-items')?.content);

  readonly beyondLogin = computed(() => 
    this.pageConfig()?.blocks.find(block => block.type === 'features-grid')?.content);

  readonly permissions = computed(() => 
    this.pageConfig()?.blocks.find(block => block.type === 'treeview')?.content);

  readonly governance = computed(() => 
    this.pageConfig()?.blocks.find(block => block.type === 'pain-points')?.content);

  readonly auditory = computed(() => 
    this.pageConfig()?.blocks.find(block => block.type === 'complex-problems')?.content);

  readonly scenarios = computed(() => 
    this.pageConfig()?.blocks.find(block => block.type === 'link-features-grid')?.content);

  readonly architecture = computed(() => 
    this.pageConfig()?.blocks.find(block => block.type === 'double-block')?.content);
  
  readonly contact = computed(() => 
    this.pageConfig()?.blocks.find(block => block.type === 'contact-vide-mundus')?.content);


  ngOnInit(): void {
    this.seo.updateSeo(
      'mundus security | Identidade, Governança e Controle Multi-Tenant',
      'Plataforma de segurança, identidade corporativa e governança tridimensional multi-tenant para ecossistemas modernos de software com auditoria e conformidade LGPD.',
      'https://www.videmundus.com/features/custom-page/mundus-security-product'
    );
  }
}