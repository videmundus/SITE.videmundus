import { NgOptimizedImage } from '@angular/common';
import { Component, input } from '@angular/core';
import { ComplexProblemsContent } from '@core/models/custom-page-blocks.model';

@Component({
  selector: 'app-complex-problems',
  standalone: true,
  imports: [NgOptimizedImage],
  templateUrl: './complex-problems.component.html',
  styleUrls: ['./complex-problems.component.css']
})
export class ComplexProblemsComponent {
  readonly content = input.required<ComplexProblemsContent>();
}
