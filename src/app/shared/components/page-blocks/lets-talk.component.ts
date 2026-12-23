import { Component, inject, input } from '@angular/core';
import { LetsTalkContent } from '@core/models/custom-page-blocks.model';
import { LetsTalkOverlayService } from '@shared/services/lets-talk-overlay.service';

@Component({
  selector: 'app-lets-talk',
  standalone: true,
  templateUrl: './lets-talk.component.html',
  styleUrls: ['./lets-talk.component.css'],
})
export class LetsTalkComponent {
  readonly content = input.required<LetsTalkContent>();
  readonly letsTalkOverlay = inject(LetsTalkOverlayService);

  openConversation(): void {
    this.letsTalkOverlay.open({
      title: this.content().title || 'FALE COM UM ESPECIALISTA',
      subtitle:
        this.content().subtitle ||
        'Compartilhe o contexto da sua operação para estruturarmos uma conversa técnica.',
      contactEmail: this.content().contactEmail || 'contato@videmundus.com',
    });
  }
}
