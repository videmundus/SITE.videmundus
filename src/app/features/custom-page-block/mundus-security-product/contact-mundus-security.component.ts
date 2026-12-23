import { Component, input } from '@angular/core';
import { ContactVideMundusContent } from '@core/models/custom-page-blocks.model';

@Component({
  selector: 'app-contact-mundus-security',
  templateUrl: './contact-mundus-security.component.html',
  styleUrls: ['./security-blocks.css', './contact-mundus-security.component.css'],
})
export class ContactMundusSecurityComponent {
  readonly content = input.required<ContactVideMundusContent>();
}
