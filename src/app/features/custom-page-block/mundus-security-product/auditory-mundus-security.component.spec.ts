import { TestBed } from '@angular/core/testing';
import { AuditoryMundusSecurityComponent } from './auditory-mundus-security.component';

describe('AuditoryMundusSecurityComponent', () => {
  it('uses the subtitle styling for the description and matches icons by step id', () => {
    const fixture = TestBed.createComponent(AuditoryMundusSecurityComponent);
    fixture.componentRef.setInput('content', {
      title: 'Auditoria',
      subtitle: 'Subtítulo',
      description: 'Descrição',
      steps: [
        { id: 'CONF_OP', name: 'Conformidade', description: 'Descrição' },
        { id: 'LGPD', name: 'LGPD', description: null },
        { id: 'CTRL', name: 'Controles', description: null },
        { id: 'AUDIT', name: 'Auditorias', description: null },
        { id: 'toString', name: 'Outro', description: null },
      ],
    });
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    expect(Array.from(element.querySelectorAll('p.lead'), paragraph => paragraph.textContent))
      .toEqual(['Subtítulo', 'Descrição']);

    const cards = element.querySelectorAll('.steps li');
    expect(Array.from(cards, card => card.querySelector('img')?.getAttribute('src'))).toEqual([
      'icons/icon.CONFORMITY.png',
      'icons/icon.LGPD.png',
      'icons/icon.INTERNAL-CONTROL.png',
      'icons/icon.AUDIT.png',
      undefined,
    ]);
    expect(cards[0].firstElementChild?.tagName).toBe('IMG');
    expect(cards[0].querySelector('img')?.getAttribute('alt')).toBe('');
    expect(cards[0].querySelector('strong')?.textContent).toBe('Conformidade');
    expect(cards[0].querySelector('span')?.textContent).toBe('Descrição');
    expect(cards[1].querySelector('span')).toBeNull();
  });
});
