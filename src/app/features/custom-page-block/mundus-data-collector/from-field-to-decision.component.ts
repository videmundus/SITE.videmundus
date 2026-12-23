import { Component, computed, input } from '@angular/core';
import { AnimatedFlowContent } from '@core/models/custom-page-blocks.model';

export type FlowIconKey = 'field' | 'device' | 'sync' | 'platform' | 'decision' | 'default';

export interface NormalizedFlowNode {
  label: string;
  iconKey: FlowIconKey;
  customImage?: string;
}

@Component({
  selector: 'app-from-field-to-decision',
  standalone: true,
  templateUrl: './from-field-to-decision.component.html',
  styleUrls: ['./from-field-to-decision.component.css']
})
export class FromFieldToDecisionComponent {
  readonly content = input.required<AnimatedFlowContent>();

  readonly normalizedNodes = computed<NormalizedFlowNode[]>(() => {
    const rawNodes = this.content()?.nodes ?? [];

    return rawNodes.map((node) => {
      if (typeof node === 'string') {
        return {
          label: node,
          iconKey: this.resolveIconKey(node)
        };
      }

      return {
        label: node.label,
        iconKey: this.resolveIconKey(node.icon || node.label),
        customImage: node.icon?.includes('/') || node.icon?.includes('.') ? node.icon : undefined
      };
    });
  });

  private resolveIconKey(value: string): FlowIconKey {
    const normalized = value
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');

    if (normalized.includes('campo') || normalized.includes('field')) return 'field';
    if (normalized.includes('dispositivo') || normalized.includes('device')) return 'device';
    if (normalized.includes('sincroniza') || normalized.includes('sync')) return 'sync';
    if (normalized.includes('plataforma') || normalized.includes('platform')) return 'platform';
    if (normalized.includes('decisao') || normalized.includes('decision')) return 'decision';

    return 'default';
  }
}
