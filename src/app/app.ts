import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ScrollToAnchorService } from '@core/services/scroll-to-anchor.service';
import { LetsTalkOverlayComponent } from '@shared/pages/lets-talk-overlay.component';
import { LetsTalkOverlayService } from '@shared/services/lets-talk-overlay.service';


@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    LetsTalkOverlayComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  readonly letsTalkOverlay = inject(LetsTalkOverlayService);

  constructor() {
    inject(ScrollToAnchorService);
  }
}
