import { Component, computed, input } from '@angular/core';
import { TreeviewContent } from '@core/models/custom-page-blocks.model';

interface ConstraintChain {
  code: string;
  rootName: string;
  steps: string[];
  chartVariant: 'budget' | 'water' | 'inputs';
  equationLabel: string;
}

@Component({
  selector: 'app-constraint-impact-analytics',
  templateUrl: './constraint-impact-analytics.component.html',
  styleUrls: ['./analytics-blocks.css', './constraint-impact-analytics.component.css'],
})
export class ConstraintImpactAnalyticsComponent {
  readonly content = input.required<TreeviewContent>();

  readonly chains = computed<ConstraintChain[]>(() => {
    const nodes = this.content().nodes ?? [];
    const roots = nodes.filter((n) => n.level === 1);

    const variants: Array<{
      variant: 'budget' | 'water' | 'inputs';
      eq: string;
    }> = [
      { variant: 'budget', eq: '∑ cᵢxᵢ ≤ B′  (B′ < B₀)' },
      { variant: 'water', eq: '∑ wᵢxᵢ ≤ H′  (H′ < H₀)' },
      { variant: 'inputs', eq: '∑ aᵢxᵢ ≤ S′  (S′ < S₀)' },
    ];

    return roots.map((root, idx) => {
      const descendants: string[] = [];
      let currentParentCode: string | null | undefined = root.code;

      while (currentParentCode) {
        const child = nodes.find((n) => n.parent === currentParentCode);
        if (!child) break;
        descendants.push(child.name);
        currentParentCode = child.code;
      }

      const meta = variants[idx % variants.length];
      return {
        code: root.code,
        rootName: root.name,
        steps: descendants,
        chartVariant: meta.variant,
        equationLabel: meta.eq,
      };
    });
  });
}
