import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { CustomPageConfig } from '@core/models/custom-page-blocks.model';
import { environment } from '../../../environments/environment';
import { MundusSecurityProductComponent } from './mundus-security-product';

describe('MundusSecurityProductComponent', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [MundusSecurityProductComponent],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    });
  });

  afterEach(() => TestBed.inject(HttpTestingController).verify());

  it('renders all nine API blocks in the prescribed order', async () => {
    const fixture = TestBed.createComponent(MundusSecurityProductComponent);
    fixture.detectChanges();
    const config: CustomPageConfig = {
      code: 'mundus-security-product',
      status: 'active',
      meta: { title: 'Security', description: null },
      blocks: [
        { type: 'contact-vide-mundus', content: { title: 'Contato', subtitle: 'Converse', emailToContact: 'contato@example.com', cityStateCountry: 'Brasil' } },
        { type: 'double-block', content: { title: 'Arquitetura', leftSubtitle: 'Recursos', rightSubtitle: 'Tecnologias', leftList: [{ title: 'Multi-Tenant', text: 'https://example.com/tenant' }], rightList: [{ title: '.NET', text: 'https://example.com/dotnet' }] } },
        { type: 'link-features-grid', content: { title: 'Cenários', features: [{ title: 'Crescimento', text: 'Descrição cenário', link: '/' }] } },
        { type: 'complex-problems', content: { title: 'Auditoria', subtitle: 'Rastreio', description: 'Conformidade', steps: [{ id: 'LGPD', name: 'LGPD', description: 'Privacidade' }] } },
        { type: 'pain-points', content: { title: 'Governança', subtitle: 'Controle', points: ['Responsabilidades'] } },
        { type: 'treeview', content: { title: 'Permissões', nodes: [{ code: 'COMPANY', name: 'Empresa', level: 0, parent: '' }, { code: 'USER', name: 'Carlos', level: 1, parent: 'COMPANY' }] } },
        { type: 'features-grid', content: { title: 'Security', subtitle: 'Além do login', description: 'Primeiro./nSegundo.', features: [{ title: 'Identidade', text: 'Validação' }] } },
        { type: 'string-items', content: { title: 'Propósito', items: ['Gerencie <strong>permissões</strong>.'] } },
        { type: 'hero-split', content: { badge: 'MUNDUS SECURITY', headline: 'Identidade e controle', subheadline: '', primaryCta: 'Contato', secondaryCta: 'Documentação' } },
      ],
    };
    const request = TestBed.inject(HttpTestingController).expectOne(`${environment.apiUrl}/pages/mundus-security-product`);
    expect(request.request.method).toBe('GET');
    request.flush(config);
    await fixture.whenStable();
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    const blocks = Array.from(element.querySelector('main')!.children).map(child => child.tagName.toLowerCase());
    expect(blocks).toEqual([
      'app-intro-mundus-security', 'app-purpose-mundus-security', 'app-beyond-the-login',
      'app-permissions-carlos', 'app-gornance-mundus-security', 'app-auditory-mundus-security',
      'app-scenario-of-real-world-problems', 'app-architecture-mundus-security', 'app-contact-mundus-security',
    ]);
    expect(element.querySelector('h1')?.textContent).toBe('Identidade e controle');
    const contactLink = element.querySelector<HTMLAnchorElement>('app-intro-mundus-security .actions a');
    const contactSection = element.querySelector('app-contact-mundus-security section');
    expect(contactLink?.getAttribute('href')).toBe('/features/custom-page/mundus-security-product#security-contact');
    expect(contactSection?.id).toBe('security-contact');
    expect(element.querySelector('app-purpose-mundus-security strong')?.textContent).toBe('permissões');
    expect(element.querySelector('app-beyond-the-login .description')?.textContent).toContain('Primeiro.\nSegundo.');
    expect(element.querySelector('app-permissions-carlos')?.textContent).toContain('Vinculado a Empresa');
    expect(element.querySelector('app-auditory-mundus-security')?.textContent).toContain('Privacidade');
    expect(element.querySelector('app-scenario-of-real-world-problems a')?.getAttribute('href')).toBe('/');
    expect(element.querySelector('app-architecture-mundus-security a')?.getAttribute('href')).toBe('https://example.com/tenant');
    expect(element.querySelector('app-contact-mundus-security a')?.getAttribute('href')).toBe('mailto:contato@example.com');
  });

  it('shows an error when the API request fails', async () => {
    const fixture = TestBed.createComponent(MundusSecurityProductComponent);
    fixture.detectChanges();
    TestBed.inject(HttpTestingController).expectOne(`${environment.apiUrl}/pages/mundus-security-product`)
      .flush('Erro', { status: 500, statusText: 'Server Error' });
    await fixture.whenStable();
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).querySelector('[role="alert"]')?.textContent)
      .toContain('Não foi possível carregar');
  });
});
