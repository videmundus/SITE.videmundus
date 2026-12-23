import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { map } from 'rxjs';
import { CustomPageService } from '@core/services';
import { SeoService } from '@core/services/seo-service';
import { WEBSITE_PAGE_CODE } from '@core/models/website-page-code';
import { FullscreenMenuComponent } from '@shared/components/menu/fullscreen-menu.component';
import { MundusEcosystemComponent } from '@features/custom-page-block/vide-mundus-home/mundus-ecosystem.component';
import { AppliedExperienceComponent } from '@features/custom-page-block/vide-mundus-home/applied-experience.component';
import { ComplexProblemsComponent } from '@features/custom-page-block/vide-mundus-home/complex-problems.component';
import { TrajectoryComponent } from '@features/custom-page-block/vide-mundus-home/trajectory.component';
import { LetsTalkComponent } from '@shared/components/page-blocks/lets-talk.component';


@Component({
  selector: 'app-vide-mundus-home',
  templateUrl: './vide-mundus-home.component.html',
  styleUrls: ['./vide-mundus-home.component.css'],
  imports: [
    FullscreenMenuComponent, 
    MundusEcosystemComponent,
    AppliedExperienceComponent,
    ComplexProblemsComponent,
    TrajectoryComponent,
    LetsTalkComponent,
  ]
})
export class VideMundusHomeComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly pageService = inject(CustomPageService);
  private readonly seo = inject(SeoService);

  ngOnInit(): void {
    this.seo.updateSeo(
      'vide mundus | Consultoria, Arquitetura de Software e Produtos',
      'Consultoria e desenvolvimento de soluções corporativas sob medida, além de produtos próprios: mundus security, mundus data collector e mundus crop planning.',
      'https://videmundus.com'
    );
  }

  readonly pageSlug = toSignal(
    this.route.params.pipe(map((params) => params['slug'] ?? WEBSITE_PAGE_CODE)),
    { initialValue: WEBSITE_PAGE_CODE }
  );

  readonly pageResource = this.pageService.getPage(this.pageSlug());
  
  readonly pageConfig = computed(() =>
    this.pageResource.hasValue() 
      ? this.pageResource.value() 
      : undefined
  );

  //////////////////// 🎯 CONTROLES EM MEMÓRIA: //////////////////// 

  readonly ecosystemBlock = computed(() => {
    const config = this.pageConfig();
    const block = config?.blocks.find(b => b.type === 'link-features-grid');
    return block?.content;
  });

  readonly appliedExperienceContent = computed(() => {
    const config = this.pageConfig();
    const block = config?.blocks.find(b => b.type === 'applied-experience');
    return block?.content;
  });

  readonly complexProblemsContent = computed(() => {
    const config = this.pageConfig();
    const block = config?.blocks.find(b => b.type === 'complex-problems');
    return block?.content;
  });

  readonly trajectoryContent = computed(() => {
    const config = this.pageConfig();
    const block = config?.blocks.find(b => b.type === 'trajectory');
    return block?.content;
  });

  readonly letsTalkContent = computed(() => {
    const config = this.pageConfig();
    const block = config?.blocks.find(b => b.type === 'lets-talk');
    return block?.content;
  });
}