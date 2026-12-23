import { TestBed } from '@angular/core/testing';
import { LetsTalkComponent } from './lets-talk.component';

describe('LetsTalkComponent', () => {
  it('keeps the footer after the form and the submission message', () => {
    const fixture = TestBed.createComponent(LetsTalkComponent);
    fixture.componentRef.setInput('content', {
      title: 'Contato',
      subtitle: null,
      contactEmail: 'contato@example.com',
    });
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    const container = element.querySelector('.talk-container');
    const footer = container?.querySelector('.talk-meta-footer');
    expect(container?.lastElementChild).toBe(footer);
    expect(footer?.textContent?.trim()).toBe('@2026 vide mundus - Uberlândia • MG • Brasil');
    expect(container?.querySelector('form')).not.toBeNull();

    fixture.componentInstance.senderMessageFormState.set('success');
    fixture.detectChanges();
    expect(container?.querySelector('.success-form-message')).not.toBeNull();
    expect(container?.lastElementChild).toBe(footer);
  });
});
