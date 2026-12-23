import { Component, input } from '@angular/core';
import { StringItemsContent } from '@core/models/custom-page-blocks.model';

@Component({
  selector: 'app-purpose-mundus-security',
  templateUrl: './purpose-mundus-security.component.html',
  styleUrls: ['./security-blocks.css', './purpose-mundus-security.component.css'],
})
export class PurposeMundusSecurityComponent {
  readonly content = input.required<StringItemsContent>();
}
