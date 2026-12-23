import { TestBed } from '@angular/core/testing';
import { BeyondTheLoginComponent } from './beyond-the-login.component';

describe('BeyondTheLoginComponent', () => {
  it('renders the tag before the icon and keeps optional content optional', () => {
    const fixture = TestBed.createComponent(BeyondTheLoginComponent);
    fixture.componentRef.setInput('content', {
      title: 'Mundus Security',
      description: 'Primeiro./nSegundo.',
      features: [
        { title: 'Identidade', text: 'Validação', tag: 'Core', image: 'icons/identity_card.png' },
        { title: 'Auditoria', text: 'Rastreabilidade' },
      ],
    });
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    const cards = element.querySelectorAll('.card');
    expect(cards[0].querySelector('.tag')?.textContent).toBe('Core');
    expect(Array.from(cards[0].children).map(child => child.tagName)).toEqual(['SPAN', 'IMG', 'H3', 'P']);
    expect(cards[0].querySelector('img')?.getAttribute('src')).toBe('icons/identity_card.png');
    expect(cards[1].querySelector('.tag, img')).toBeNull();
    expect(element.querySelector('.description')?.textContent).toBe('Primeiro.\nSegundo.');
  });
});
