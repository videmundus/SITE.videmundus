import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { routes } from '../../../app.routes';
import { FullscreenMenuComponent } from './fullscreen-menu.component';

describe('FullscreenMenuComponent', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [FullscreenMenuComponent],
      providers: [provideRouter([
        routes[0],
        { path: 'pages/vide-mundus-home', children: [] },
        { path: 'features/custom-page/mundus-security-product', children: [] },
      ])],
    });
  });

  it('displays the home link above the ecosystem', () => {
    const fixture = TestBed.createComponent(FullscreenMenuComponent);
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    const sections = element.querySelectorAll('.menu-section');
    expect(sections[0].querySelector('.menu-label')?.textContent).toBe('Página');
    expect(sections[1].querySelector('.menu-label')?.textContent).toBe('Ecossistema Mundus');

    const link = sections[0].querySelector<HTMLAnchorElement>('a.menu-card-link');
    expect(link?.getAttribute('href')).toBe('/');
    expect(link?.querySelector('.link-title')?.textContent).toBe('Início');
    expect(link?.querySelector('.link-description')?.textContent).toBe('Página Inicial');
  });

  it.each(['/features/custom-page/mundus-security-product', '/pages/vide-mundus-home'])(
    'navigates home and closes the menu from %s',
    async (startingUrl) => {
      const router = TestBed.inject(Router);
      await router.navigateByUrl(startingUrl);
      const fixture = TestBed.createComponent(FullscreenMenuComponent);
      fixture.componentInstance.isMenuOpen.set(true);
      fixture.detectChanges();

      const link = (fixture.nativeElement as HTMLElement).querySelector<HTMLAnchorElement>('.menu-section a');
      expect(link).not.toBeNull();
      link?.click();
      await fixture.whenStable();
      fixture.detectChanges();

      expect(router.url).toBe('/pages/vide-mundus-home');
      expect(fixture.componentInstance.isMenuOpen()).toBe(false);
    },
  );

  it.each(['/pages/vide-mundus-home', '/features/custom-page/mundus-security-product'])(
    'navigates to Mundus Security and closes the menu from %s',
    async (startingUrl) => {
      const router = TestBed.inject(Router);
      await router.navigateByUrl(startingUrl);
      const fixture = TestBed.createComponent(FullscreenMenuComponent);
      fixture.componentInstance.isMenuOpen.set(true);
      fixture.detectChanges();

      const link = (fixture.nativeElement as HTMLElement)
        .querySelector<HTMLAnchorElement>('.menu-section:nth-child(2) a.menu-card-link');
      expect(link?.querySelector('.link-title')?.textContent).toBe('Mundus Security');
      expect(link?.getAttribute('href')).toBe('/features/custom-page/mundus-security-product');
      link?.click();
      await fixture.whenStable();
      fixture.detectChanges();

      expect(router.url).toBe('/features/custom-page/mundus-security-product');
      expect(fixture.componentInstance.isMenuOpen()).toBe(false);
    },
  );
});
