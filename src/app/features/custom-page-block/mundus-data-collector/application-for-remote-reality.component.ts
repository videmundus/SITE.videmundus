import { Component, input } from '@angular/core';
import { PainPointsContent } from '@core/models/custom-page-blocks.model';

@Component({
  selector: 'app-application-for-remote-reality',
  imports: [],
  templateUrl: './application-for-remote-reality.component.html',
  styleUrls: ['./application-for-remote-reality.component.css']
})
export class ApplicationForRemoteRealityComponent {
  readonly content = input.required<PainPointsContent>();
}
