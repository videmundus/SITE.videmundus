import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { NavigationEnd, provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { filter, firstValueFrom } from 'rxjs';
import { routes } from '../../app.routes';
import { environment } from '../../../environments/environment';
import { CustomPageConfig } from '@core/models/custom-page-blocks.model';

describe('ecosystem product navigation', () => {
  const products = [
    { code: 'mundus-security-product', title: 'Mundus Security Product' },
    { code: 'mundus-data-collector', title: 'Mundus Data Collector' },
    { code: 'mundus-crop-planning', title: 'Mundus Crop Planning' },
  ];

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter(routes), provideHttpClient(), provideHttpClientTesting()],
    });
  });

  afterEach(() => {
    TestBed.inject(HttpTestingController).verify();
  });

  for (const product of products) {
    it(`navigates to ${product.code} and requests its page`, async () => {
      const harness = await RouterTestingHarness.create('/pages/vide-mundus-home');
      const http = TestBed.inject(HttpTestingController);
      const home: CustomPageConfig = {
        code: 'vide-mundus-home',
        status: 'active',
        meta: { title: 'Home', description: null },
        blocks: [{
          type: 'link-features-grid',
          content: {
            title: 'Ecossistema',
            features: products.map(({ code, title }) => ({
              title,
              text: 'Descrição',
              link: `/features/custom-page/${code}`,
            })),
          },
        }],
      };
      http.expectOne(`${environment.apiUrl}/pages/vide-mundus-home`).flush(home);
      await harness.fixture.whenStable();
      harness.detectChanges();

      const path = `/features/custom-page/${product.code}`;
      const link = harness.routeNativeElement?.querySelector<HTMLAnchorElement>(`.ecosystem-link[href="${path}"]`);
      expect(link).not.toBeNull();
      const router = TestBed.inject(Router);
      const card = link?.closest<HTMLElement>('.ecosystem-card');
      expect(card?.tagName).toBe('ARTICLE');
      card?.click();
      await harness.fixture.whenStable();
      expect(router.url).toBe('/pages/vide-mundus-home');
      http.expectNone(`${environment.apiUrl}/pages/${product.code}`);
      const navigation = firstValueFrom(router.events.pipe(filter((event) => event instanceof NavigationEnd)));
      link!.click();
      await navigation;
      harness.detectChanges();

      const request = http.expectOne(`${environment.apiUrl}/pages/${product.code}`);
      expect(request.request.method).toBe('GET');
      const blocks: CustomPageConfig['blocks'] = product.code === 'mundus-security-product'
        ? [{ type: 'hero-split', content: { badge: 'Mundus Security', headline: product.title, subheadline: '', primaryCta: 'Contato', secondaryCta: 'Documentação' } }]
        : [];
      request.flush({ code: product.code, status: 'active', meta: { title: product.title, description: null }, blocks });
      await harness.fixture.whenStable();
      harness.detectChanges();
      expect(router.url).toBe(path);
      expect(harness.routeNativeElement?.querySelector('h1')?.textContent).toBe(product.title);
    });
  }
});
