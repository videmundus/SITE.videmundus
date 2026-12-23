import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HeroSplitContent } from '@core/models/custom-page-blocks.model';

@Component({
  selector: 'app-intro-mundus-security',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './intro-mundus-security.component.html',
  styleUrl: './intro-mundus-security.component.css',
})
export class IntroMundusSecurityComponent {
  readonly content = input.required<HeroSplitContent>();
}
