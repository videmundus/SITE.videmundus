import { TestBed } from '@angular/core/testing';
import { ComplexProblemsContent, TrajectoryContent } from '@core/models/custom-page-blocks.model';
import { TrajectoryComponent } from './trajectory.component';
import { ComplexProblemsComponent } from './complex-problems.component';

describe('TrajectoryComponent', () => {
  it('renders partners and their details from the content', () => {
    const fixture = TestBed.createComponent(TrajectoryComponent);
    const content: TrajectoryContent = {
      title: 'Trajetória',
      subtitle: 'Parceiros',
      description: 'Nossa história',
      partners: [
        { name: 'Empresa', description: 'Projeto', image: 'logo.FUNDECC.jpg', backgroundColor: '#f5e1c0', color: '#123456', link: 'https://example.com' },
        { name: 'Outra empresa', description: null, image: 'outra.png' },
      ],
    };
    fixture.componentRef.setInput('content', content);
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('.trajectory-subtitle')?.textContent).toContain('Parceiros');
    expect(element.querySelector('.trajectory-footer')?.textContent).toContain('Nossa história');
    const partners = element.querySelectorAll('.partner-card');
    expect(partners.length).toBe(2);
    expect(partners[0].textContent).not.toContain('Empresa');
    expect(partners[0].querySelector('img')?.getAttribute('alt')).toBe('Empresa');
    expect(partners[1].textContent).not.toContain('Outra empresa');
    expect(partners[1].querySelector('img')?.getAttribute('alt')).toBe('Outra empresa');
    expect(partners[0].querySelector('.partner-desc')?.textContent).toContain('Projeto');
    expect(partners[0].querySelector('img')?.getAttribute('src')).toBe('/images/logo.FUNDECC.jpg');
    expect(partners[1].querySelector('img')?.getAttribute('src')).toBe('/images/outra.png');
    expect(partners[0].querySelector('a')).toBeNull();
    expect((partners[0] as HTMLElement).style.backgroundColor).toBe('rgb(245, 225, 192)');
    expect((partners[1] as HTMLElement).style.backgroundColor).toBe('');
    expect((partners[0] as HTMLElement).style.getPropertyValue('--partner-text-color')).toBe('#123456');
    expect((partners[1] as HTMLElement).style.getPropertyValue('--partner-text-color')).toBe('');
    expect(partners[1].querySelector('.partner-desc')).toBeNull();
    expect(partners[1].querySelector('a')).toBeNull();
  });

  it('updates and removes partner colors when content changes', () => {
    const fixture = TestBed.createComponent(TrajectoryComponent);
    const content: TrajectoryContent = {
      title: 'Trajetória',
      subtitle: null,
      description: null,
      partners: [{ name: 'Empresa', description: null, image: 'logo.FUNDECC.jpg', backgroundColor: '#abc', color: '#123' }],
    };
    fixture.componentRef.setInput('content', content);
    fixture.detectChanges();

    const card = (fixture.nativeElement as HTMLElement).querySelector<HTMLElement>('.partner-card');
    expect(card?.style.backgroundColor).toBe('rgb(170, 187, 204)');
    expect(card?.style.getPropertyValue('--partner-text-color')).toBe('#123');

    fixture.componentRef.setInput('content', {
      ...content,
      partners: [{ ...content.partners[0], backgroundColor: '#123456', color: '#ffffff' }],
    } satisfies TrajectoryContent);
    fixture.detectChanges();
    expect(card?.style.backgroundColor).toBe('rgb(18, 52, 86)');
    expect(card?.style.getPropertyValue('--partner-text-color')).toBe('#ffffff');

    fixture.componentRef.setInput('content', {
      ...content,
      partners: [{ ...content.partners[0], backgroundColor: null, color: null }],
    } satisfies TrajectoryContent);
    fixture.detectChanges();
    expect(card?.style.backgroundColor).toBe('');
    expect(card?.style.getPropertyValue('--partner-text-color')).toBe('');
  });

  it('separates the proverb sentences and citation, and updates when content changes', () => {
    const fixture = TestBed.createComponent(TrajectoryComponent);
    const content: TrajectoryContent = {
      title: 'Trajetória',
      subtitle: null,
      description: 'Olhe sempre para a frente, mantenha o olhar fixo no que está diante de você - Provérbios 4:25',
      partners: [],
    };
    fixture.componentRef.setInput('content', content);
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('.proverb-text')?.textContent).toBe('“Olhe sempre para a frente. Mantenha o olhar fixo no que está diante de você.” Provérbios 4:25');
    expect(element.querySelector('.proverb-continuation')?.textContent).toBe(' Mantenha o olhar fixo no que está diante de você.”');
    expect(element.querySelector('.proverb-citation')?.textContent).toBe(' Provérbios 4:25');

    fixture.componentRef.setInput('content', { ...content, description: 'Uma frase. PROVÉRBIOS 16:3' });
    fixture.detectChanges();
    expect(element.querySelector('.proverb-text')?.textContent).toBe('“Uma frase.” PROVÉRBIOS 16:3');
    expect(element.querySelector('.proverb-continuation')).toBeNull();
    expect(element.querySelector('.proverb-citation')?.textContent).toBe(' PROVÉRBIOS 16:3');

    fixture.componentRef.setInput('content', { ...content, description: 'Outra frase.' });
    fixture.detectChanges();
    expect(element.querySelector('.proverb-text')?.textContent).toBe('“Outra frase.”');
    expect(element.querySelector('.proverb-continuation')).toBeNull();
    expect(element.querySelector('.proverb-citation')).toBeNull();
  });

  it('omits a null description for a complex-problem step', () => {
    const fixture = TestBed.createComponent(ComplexProblemsComponent);
    const content: ComplexProblemsContent = {
      title: 'Problemas',
      subtitle: null,
      description: null,
      steps: [{ id: '1', name: 'Etapa', description: null }],
    };
    fixture.componentRef.setInput('content', content);
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('.node-name')?.textContent).toContain('Etapa');
    expect(element.querySelector('.node-desc')).toBeNull();
  });

  it('handles null and empty optional text and an empty partner list', () => {
    const fixture = TestBed.createComponent(TrajectoryComponent);
    const element = fixture.nativeElement as HTMLElement;

    for (const text of [null, '']) {
      const content: TrajectoryContent = {
        title: 'Trajetória',
        subtitle: text,
        description: text,
        partners: [],
      };
      fixture.componentRef.setInput('content', content);
      fixture.detectChanges();
      expect(element.querySelector('.trajectory-subtitle')).toBeNull();
      expect(element.querySelector('.trajectory-footer')).toBeNull();
      expect(element.querySelectorAll('.partner-card').length).toBe(0);
    }
  });
});
