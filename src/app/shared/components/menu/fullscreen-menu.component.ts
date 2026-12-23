import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LetsTalkOverlayService } from '@shared/services/lets-talk-overlay.service';

@Component({
  selector: 'app-fullscreen-menu',
  imports: [RouterLink],
  templateUrl: './fullscreen-menu.component.html',
  styleUrls: ['./fullscreen-menu.component.css']
})
export class FullscreenMenuComponent {
  // Signal atômico para controlar a abertura do menu
  readonly isMenuOpen = signal<boolean>(false);
  readonly letsTalkOverlay = inject(LetsTalkOverlayService);

  toggleMenu(): void {
    this.isMenuOpen.update(state => !state);
  }

  closeMenu(): void {
    this.isMenuOpen.set(false);
  }
  
  openContactOverlay(event: Event): void {
    event.preventDefault();
    this.isMenuOpen.set(false);
    this.letsTalkOverlay.open();
  }
}
