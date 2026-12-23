import { TestBed } from '@angular/core/testing';
import {
  PainPointsComponent,
  type PainPointsContent,
} from './index';

describe('shared page blocks', () => {
  it('renders the pain points block from the shared barrel', () => {
    const fixture = TestBed.createComponent(PainPointsComponent);
    const content: PainPointsContent = { title: 'Challenges', subtitle: null, points: ['First challenge'] };
    fixture.componentRef.setInput('content', content);
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('h2')?.textContent).toContain('Challenges');
    expect(element.querySelector('.card-text')?.textContent).toContain('First challenge');
  });
});
