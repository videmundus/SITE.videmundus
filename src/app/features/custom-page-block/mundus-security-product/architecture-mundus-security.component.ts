import { Component, input } from '@angular/core';
import { DoubleBlockContent } from '@core/models/custom-page-blocks.model';

@Component({
  selector: 'app-architecture-mundus-security',
  templateUrl: './architecture-mundus-security.component.html',
  styleUrls: ['./security-blocks.css', './architecture-mundus-security.component.css'],
})
export class ArchitectureMundusSecurityComponent {
  readonly content = input.required<DoubleBlockContent>();

  openLink(url: string): void {
    window.open(url, '_blank');
  }
}
