import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { CustomPageService } from '@core/services';
import { routes } from './app.routes';
import { MundusSecurityDocsComponent } from './features/custom-page/mundus-security-product-docs';
import { MundusSecurityProductComponent } from './features/custom-page/mundus-security-product';

describe('Mundus Security documentation navigation', () => {
  it('opens the documentation from the product page', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter(routes),
        {
          provide: CustomPageService,
          useValue: {
            getPage: (slug: string) => ({
              hasValue: () => true,
              isLoading: () => false,
              error: () => undefined,
              value: () => ({
                code: slug,
                status: 'active',
                meta: { title: 'Security', description: null },
                blocks: slug === 'mundus-security-product' ? [{
                  type: 'hero-split',
                  content: { badge: 'Security', headline: 'Security', subheadline: '', primaryCta: 'Contato', secondaryCta: 'Documentação' },
                }] : [],
              }),
            }),
          },
        },
      ],
    });

    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/features/custom-page/mundus-security-product', MundusSecurityProductComponent);
    harness.detectChanges();

    const link = harness.routeNativeElement?.querySelector<HTMLAnchorElement>('.actions a:nth-child(2)');
    expect(link?.getAttribute('href')).toBe('/features/custom-page/mundus-security-product-docs');
    link!.click();
    await harness.fixture.whenStable();
    harness.detectChanges();

    expect(TestBed.inject(Router).url).toBe('/features/custom-page/mundus-security-product-docs');
    expect(harness.routeDebugElement?.componentInstance).toBeInstanceOf(MundusSecurityDocsComponent);
  });
});
