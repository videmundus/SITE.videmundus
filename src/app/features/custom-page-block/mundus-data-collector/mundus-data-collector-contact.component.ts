import { Component, input } from '@angular/core';
import { ContactVideMundusContent } from '@core/models/custom-page-blocks.model';

@Component({
  selector: 'app-mundus-data-collector-contact',
  imports: [],
  templateUrl: './mundus-data-collector-contact.component.html',
  styleUrls: ['./mundus-data-collector-contact.component.css']
})
export class MundusDataCollectorContactComponent {
  readonly content = input.required<ContactVideMundusContent>();
}
