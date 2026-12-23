import { NgOptimizedImage } from '@angular/common';
import { Component, input } from '@angular/core';
import { ComplexProblemsContent } from '@core/models/custom-page-blocks.model';

@Component({
  selector: 'app-auditory-mundus-security',
  imports: [NgOptimizedImage],
  templateUrl: './auditory-mundus-security.component.html',
  styleUrls: ['./security-blocks.css', './auditory-mundus-security.component.css'],
})
export class AuditoryMundusSecurityComponent {
  readonly content = input.required<ComplexProblemsContent>();
  protected readonly icons = new Map([
    ['LGPD', 'icons/icon.LGPD.png'],
    ['AUDIT', 'icons/icon.AUDIT.png'],
    ['CTRL', 'icons/icon.INTERNAL-CONTROL.png'],
    ['CONF_OP', 'icons/icon.CONFORMITY.png'],
  ]);
}
