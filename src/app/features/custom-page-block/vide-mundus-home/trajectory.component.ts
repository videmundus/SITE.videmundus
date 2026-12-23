import { Component, computed, input } from '@angular/core';
import { TrajectoryContent } from '@core/models/custom-page-blocks.model';

@Component({
  selector: 'app-trajectory',
  standalone: true,
  templateUrl: './trajectory.component.html',
  styleUrls: ['./trajectory.component.css']
})
export class TrajectoryComponent {
  readonly content = input.required<TrajectoryContent>();

  readonly proverb = computed(() => {
    const description = this.content().description ?? '';
    const match = description.match(/^([\s\S]*?)(?:\s+[-–—]\s+|\s+)(prov[eé]rbios\b[\s\S]*)$/i);
    const text = match?.[1].replace(
      /^(olhe sempre para a frente),\s+mantenha o olhar fixo no que está diante de você\.?$/i,
      '$1. Mantenha o olhar fixo no que está diante de você.',
    );
    const sentences = text?.match(/^([\s\S]*?\.)\s+([\s\S]+)$/);

    return match
      ? { text: sentences?.[1] ?? text, continuation: sentences?.[2] ?? null, citation: match[2] }
      : { text: description, continuation: null, citation: null };
  });
}
