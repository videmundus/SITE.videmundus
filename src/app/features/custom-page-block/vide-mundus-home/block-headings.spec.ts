import { Type } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import {
  AppliedExperienceContent,
  ComplexProblemsContent,
  LinkFeaturesGridContent,
} from '@core/models/custom-page-blocks.model';
import { AppliedExperienceComponent } from './applied-experience.component';
import { ComplexProblemsComponent } from './complex-problems.component';
import { MundusEcosystemComponent } from './mundus-ecosystem.component';

function testBlockHeadings<T>(
  component: Type<T>,
  content: object,
  selectors: { title: string; subtitle: string; description: string; item: string },
) {
  describe(component.name, () => {
    beforeEach(async () => {
      await TestBed.configureTestingModule({ imports: [component], providers: [provideRouter([])] }).compileComponents();
    });

    it('renders and updates the title, subtitle and description independently', () => {
      const fixture = TestBed.createComponent(component);
      fixture.componentRef.setInput('content', {
        ...content,
        title: 'Título',
        subtitle: 'Subtítulo',
        description: 'Descrição',
      });
      fixture.detectChanges();

      const element = fixture.nativeElement as HTMLElement;
      expect(element.querySelector(selectors.title)?.textContent).toContain('Título');
      expect(element.querySelector(selectors.subtitle)?.textContent).toContain('Subtítulo');
      expect(element.querySelector(selectors.description)?.textContent).toContain('Descrição');
      expect(element.querySelector(selectors.item)).not.toBeNull();

      fixture.componentRef.setInput('content', {
        ...content,
        title: 'Novo título',
        subtitle: 'Novo subtítulo',
        description: 'Nova descrição',
      });
      fixture.detectChanges();
      expect(element.querySelector(selectors.title)?.textContent).toContain('Novo título');
      expect(element.querySelector(selectors.subtitle)?.textContent).toContain('Novo subtítulo');
      expect(element.querySelector(selectors.description)?.textContent).toContain('Nova descrição');
    });

    it('renders either optional field without the other', () => {
      const fixture = TestBed.createComponent(component);
      const element = fixture.nativeElement as HTMLElement;

      fixture.componentRef.setInput('content', { ...content, subtitle: null, description: 'Descrição' });
      fixture.detectChanges();
      expect(element.querySelector(selectors.description)?.textContent).toContain('Descrição');

      fixture.componentRef.setInput('content', { ...content, subtitle: 'Subtítulo', description: null });
      fixture.detectChanges();
      expect(element.querySelector(selectors.subtitle)?.textContent).toContain('Subtítulo');
      expect(element.querySelector(selectors.description)).toBeNull();
    });

    it('omits empty, null and missing optional text', () => {
      const fixture = TestBed.createComponent(component);
      const element = fixture.nativeElement as HTMLElement;

      for (const optionalText of [
        { subtitle: null, description: null },
        { subtitle: '', description: '' },
        {},
      ]) {
        fixture.componentRef.setInput('content', { ...content, ...optionalText });
        fixture.detectChanges();
        expect(element.querySelector(selectors.subtitle)).toBeNull();
        expect(element.querySelector(selectors.description)).toBeNull();
      }
    });
  });
}

testBlockHeadings(
  MundusEcosystemComponent,
  { title: 'Título', features: [{ title: 'Produto', text: 'Texto', link: '/produto' }] } satisfies LinkFeaturesGridContent,
  {
    title: '.ecosystem-title',
    subtitle: '.ecosystem-header > .ecosystem-subtitle',
    description: '.ecosystem-header-description',
    item: '.ecosystem-card',
  },
);

testBlockHeadings(
  AppliedExperienceComponent,
  {
    title: 'Título',
    specialties: [{ title: 'Especialidade', text: 'Texto' }],
    metrics: [{ label: 'Métrica', percentage: 80 }],
  } satisfies AppliedExperienceContent,
  {
    title: '.experience-title',
    subtitle: '.experience-subtitle',
    description: '.experience-header-description',
    item: '.specialty-card',
  },
);

testBlockHeadings(
  ComplexProblemsComponent,
  {
    title: 'Título',
    steps: [{ id: '1', name: 'Etapa', description: 'Texto' }],
  } satisfies ComplexProblemsContent,
  {
    title: '.problems-title',
    subtitle: '.problems-subtitle',
    description: '.problems-header-description',
    item: '.flow-node',
  },
);
