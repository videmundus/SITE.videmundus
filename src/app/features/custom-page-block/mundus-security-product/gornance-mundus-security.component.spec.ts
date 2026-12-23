import { TestBed } from '@angular/core/testing';
import { GornanceMundusSecurityComponent } from './gornance-mundus-security.component';

describe('GornanceMundusSecurityComponent', () => {
  it('renders the responsive images and gives the points the subtitle styling', () => {
    const fixture = TestBed.createComponent(GornanceMundusSecurityComponent);
    fixture.componentRef.setInput('content', {
      title: 'Governança',
      subtitle: 'Subtítulo',
      points: ['Primeiro', 'Segundo'],
    });
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    const layout = element.querySelector('.layout')!;
    const desktopImage = layout.querySelector('.desktop-image img')!;
    const mobileImage = layout.querySelector('.mobile-image')!;
    const title = layout.querySelector('h2')!;
    const subtitle = layout.querySelector('p.lead')!;
    const points = layout.querySelector('ul.lead')!;

    expect(layout.firstElementChild).toBe(desktopImage.parentElement);
    expect(desktopImage.getAttribute('src')).toBe('images/icon.GOVERNANCE.png');
    expect(title.nextElementSibling).toBe(mobileImage);
    expect(mobileImage.nextElementSibling).toBe(subtitle);
    expect(mobileImage.getAttribute('src')).toBe('images/icon.GOVERNANCE.SMALL.png');
    expect(Array.from(points.querySelectorAll('li'), point => point.textContent)).toEqual(['Primeiro', 'Segundo']);
  });

  it('renders strong markup in points while sanitizing unsafe HTML', () => {
    const fixture = TestBed.createComponent(GornanceMundusSecurityComponent);
    fixture.componentRef.setInput('content', {
      title: 'Governança',
      points: [
        'Controle <strong>seguro</strong> e <strong>rastreável</strong>.',
        'Texto simples.',
        '<strong>Protegido</strong><script>alert(1)</script><img src="x" onerror="alert(1)">',
      ],
    });
    fixture.detectChanges();

    const points = (fixture.nativeElement as HTMLElement).querySelectorAll('li');
    expect(points[0].textContent).toBe('Controle seguro e rastreável.');
    expect(Array.from(points[0].querySelectorAll('strong'), strong => strong.textContent))
      .toEqual(['seguro', 'rastreável']);
    expect(points[1].textContent).toBe('Texto simples.');
    expect(points[2].querySelector('strong')?.textContent).toBe('Protegido');
    expect(points[2].querySelector('script')).toBeNull();
    expect(points[2].querySelector('img')?.hasAttribute('onerror')).toBe(false);
  });

  it('sizes the image column from the text height and ignores zero-height observations', async () => {
    let callback: ResizeObserverCallback | undefined;
    const disconnect = vi.fn();
    const observer: ResizeObserver = { observe: vi.fn(), unobserve: vi.fn(), disconnect };
    vi.stubGlobal('ResizeObserver', class {
      constructor(resizeCallback: ResizeObserverCallback) {
        callback = resizeCallback;
        return observer;
      }
    });
    vi.spyOn(window, 'requestAnimationFrame').mockImplementation(fn => {
      fn(0);
      return 1;
    });

    try {
      const fixture = TestBed.createComponent(GornanceMundusSecurityComponent);
      fixture.componentRef.setInput('content', { title: 'Governança', points: ['Primeiro'] });
      fixture.detectChanges();
      await fixture.whenStable();

      const image = fixture.nativeElement.querySelector('.desktop-image img') as HTMLImageElement;
      const content = fixture.nativeElement.querySelector('.content') as HTMLElement;
      const entry: ResizeObserverEntry = {
        target: content,
        contentRect: new DOMRectReadOnly(0, 0, 500, 180),
        borderBoxSize: [],
        contentBoxSize: [],
        devicePixelContentBoxSize: [],
      };
      expect(observer.observe).toHaveBeenCalledWith(content);
      callback!([entry], observer);
      fixture.changeDetectorRef.detectChanges();
      expect(image.parentElement?.style.width).toBe('104px');
      callback!([{ ...entry, contentRect: new DOMRectReadOnly() }], observer);
      fixture.changeDetectorRef.detectChanges();
      expect(image.parentElement?.style.width).toBe('104px');
      callback!([{ ...entry, contentRect: new DOMRectReadOnly(0, 0, 500, 720) }], observer);
      fixture.changeDetectorRef.detectChanges();
      expect(image.parentElement?.style.width).toBe('208px');

      fixture.destroy();
      expect(disconnect).toHaveBeenCalled();
    } finally {
      vi.restoreAllMocks();
      vi.unstubAllGlobals();
    }
  });
});
