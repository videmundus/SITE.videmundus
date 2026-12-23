import { Injectable, signal } from '@angular/core';
import { LetsTalkContent } from '@core/models/custom-page-blocks.model';

@Injectable({ providedIn: 'root' })
export class LetsTalkOverlayService {
  private readonly defaultContent: LetsTalkContent = {
    title: 'FALE COM UM ESPECIALISTA',
    subtitle: 'Vamos estruturar a solução ideal para a sua operação.',
    contactEmail: 'contato@videmundus.com',
  };

  readonly isOpen = signal(false);
  readonly content = signal<LetsTalkContent>(this.defaultContent);

  open(customContent?: Partial<LetsTalkContent>): void {
    this.content.set({ ...this.defaultContent, ...customContent });
    this.isOpen.set(true);
  }

  close(): void {
    this.isOpen.set(false);
  }
}
