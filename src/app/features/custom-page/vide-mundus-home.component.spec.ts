import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, provideRouter } from '@angular/router';
import { of, Subject } from 'rxjs';
import { routes } from '../../app.routes';
import { environment } from '../../../environments/environment';
import { VideMundusHomeComponent } from './vide-mundus-home.component';
import { CustomPageConfig } from '@core/models/custom-page-blocks.model';

describe('VideMundusHomeComponent page code', () => {
  afterEach(() => {
    TestBed.inject(HttpTestingController).verify();
  });

  it('redirects the home route to the website page', () => {
    expect(routes.find(route => route.path === '')?.redirectTo).toBe('pages/vide-mundus-home');
    expect(routes.find(route => route.path === 'pages/vide-mundus-website')?.redirectTo)
      .toBe('pages/vide-mundus-home');
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
  });

  for (const [slug, expectedCode] of [
    [undefined, 'vide-mundus-home'],
    ['another-page', 'another-page'],
  ] as const) {
    it(`requests ${expectedCode} for the route slug ${slug}`, async () => {
      TestBed.configureTestingModule({
        imports: [VideMundusHomeComponent],
        providers: [
          provideRouter([]),
          provideHttpClient(),
          provideHttpClientTesting(),
          { provide: ActivatedRoute, useValue: { params: of(slug === undefined ? {} : { slug }) } },
        ],
      });

      const fixture = TestBed.createComponent(VideMundusHomeComponent);
      fixture.detectChanges();
      const request = TestBed.inject(HttpTestingController).expectOne(`${environment.apiUrl}/pages/${expectedCode}`);
      expect(request.request.method).toBe('GET');
      request.flush({ code: expectedCode, status: 'active', meta: { title: '', description: '' }, blocks: [] });
      await fixture.whenStable();
      expect(fixture.componentInstance.pageConfig()?.code).toBe(expectedCode);
    });
  }

  it('uses the home code before route parameters emit', () => {
    TestBed.configureTestingModule({
      imports: [VideMundusHomeComponent],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: ActivatedRoute, useValue: { params: new Subject() } },
      ],
    });

    const fixture = TestBed.createComponent(VideMundusHomeComponent);
    fixture.detectChanges();
    const request = TestBed.inject(HttpTestingController).expectOne(`${environment.apiUrl}/pages/vide-mundus-home`);
    request.flush({ code: 'vide-mundus-home', status: 'active', meta: { title: '', description: '' }, blocks: [] });
  });

  it('renders the mundus ecosystem block', async () => {
    TestBed.configureTestingModule({
      imports: [VideMundusHomeComponent],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: ActivatedRoute, useValue: { params: of({ slug: 'vide-mundus-home' }) } },
      ],
    });

    const fixture = TestBed.createComponent(VideMundusHomeComponent);
    fixture.detectChanges();
    const config: CustomPageConfig = {
      code: 'vide-mundus-home',
      status: 'active',
      meta: { title: 'Página', description: null },
      blocks: [{
        type: 'link-features-grid',
        content: {
          title: 'Ecossistema atualizado',
          features: [{ title: 'Produto', text: 'Descrição', link: '/features/custom-page/mundus-security-product' }],
        },
      }],
    };
    TestBed.inject(HttpTestingController).expectOne(`${environment.apiUrl}/pages/vide-mundus-home`).flush(config);
    await fixture.whenStable();
    fixture.detectChanges();

    expect((fixture.nativeElement as HTMLElement).querySelector('.ecosystem-title')?.textContent)
      .toContain('Ecossistema atualizado');
    expect((fixture.nativeElement as HTMLElement).querySelector('.ecosystem-card')?.textContent)
      .toContain('Produto');
  });

  it('renders trajectory partners returned by the API with nullable descriptions', async () => {
    TestBed.configureTestingModule({
      imports: [VideMundusHomeComponent],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: ActivatedRoute, useValue: { params: of({ slug: 'vide-mundus-home' }) } },
      ],
    });

    const fixture = TestBed.createComponent(VideMundusHomeComponent);
    fixture.detectChanges();
    const config: CustomPageConfig = {
      code: 'vide-mundus-home',
      status: 'active',
      meta: { title: 'Página', description: null },
      blocks: [
        {
          type: 'trajectory',
          content: {
            title: 'Trajetória',
            subtitle: null,
            description: null,
            partners: [{ name: 'Parceiro da API', description: null, image: 'parceiro.png', backgroundColor: '#faf0e0', color: '#123456' }],
          },
        },
        {
          type: 'lets-talk',
          content: { title: 'Contato', subtitle: null, description: null, contactEmail: 'contato@example.com' },
        },
      ],
    };
    TestBed.inject(HttpTestingController).expectOne(`${environment.apiUrl}/pages/vide-mundus-home`).flush(config);
    await fixture.whenStable();
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('.partner-card')?.textContent).not.toContain('Parceiro da API');
    expect(element.querySelector('.partner-logo')?.getAttribute('alt')).toBe('Parceiro da API');
    expect(element.querySelector<HTMLElement>('.partner-card')?.style.backgroundColor).toBe('rgb(250, 240, 224)');
    expect(element.querySelector<HTMLElement>('.partner-card')?.style.getPropertyValue('--partner-text-color')).toBe('#123456');
    expect(element.querySelector('.partner-desc')).toBeNull();
    expect(element.querySelector('.trajectory-subtitle')).toBeNull();
    expect(element.querySelector('.trajectory-footer')).toBeNull();
    expect(element.querySelector('.talk-subtitle')).toBeNull();
    expect(element.querySelector('.talk-title')?.textContent).toContain('Contato');
  });
});
