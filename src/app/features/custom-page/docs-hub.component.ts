import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '@core/services/seo-service';
import { FullscreenMenuComponent } from '@shared/components/menu/fullscreen-menu.component';

interface DocPortalItem {
  category: string;
  version: string;
  title: string;
  description: string;
  route: string;
  highlights: string[];
}

@Component({
  selector: 'app-docs-hub',
  standalone: true,
  imports: [RouterLink, FullscreenMenuComponent],
  template: `
    <app-fullscreen-menu />

    <div class="hub-page">
      <div class="hub-container">
        <header class="hub-header">
          <span class="hub-badge">DOCUMENTAÇÃO TÉCNICA &amp; PESQUISA</span>
          <h1 class="hub-h1">Guias, APIs e Materiais Técnicos</h1>
          <p class="hub-lead">
            Explore a arquitetura de integração, contratos de segurança e estudos de modelagem matemática aplicada do ecossistema vide mundus.
          </p>
        </header>

        <section class="docs-grid" aria-label="Catálogo de Documentação">
          @for (doc of documents; track doc.route) {
            <article class="doc-card">
              <div class="card-top">
                <span class="doc-tag">{{ doc.category }}</span>
                <span class="doc-version">{{ doc.version }}</span>
              </div>

              <h2>{{ doc.title }}</h2>
              <p class="doc-desc">{{ doc.description }}</p>

              <ul class="highlights-list">
                @for (item of doc.highlights; track item) {
                  <li>{{ item }}</li>
                }
              </ul>

              <a [routerLink]="doc.route" class="doc-cta">
                Acessar documentação &rarr;
              </a>
            </article>
          }
        </section>
      </div>
    </div>
  `,
  styles: [`
    .hub-page {
      min-height: 100vh;
      background: #fafafa;
      color: #171717;
      font-family: 'Inter', sans-serif;
      padding: 112px 24px 96px;
    }

    .hub-container {
      max-width: 960px;
      margin: 0 auto;
    }

    .hub-header {
      margin-bottom: 56px;
      padding-bottom: 36px;
      border-bottom: 1px solid #e5e5e5;
    }

    .hub-badge {
      display: block;
      font-size: 0.72rem;
      font-weight: 600;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      color: #737373;
      margin-bottom: 12px;
    }

    .hub-h1 {
      font-size: clamp(2rem, 4vw, 2.75rem);
      font-weight: 400;
      letter-spacing: -0.02em;
      color: #050505;
      margin: 0 0 16px;
    }

    .hub-lead {
      font-size: 1rem;
      font-weight: 300;
      line-height: 1.65;
      color: #555555;
      max-width: 680px;
      margin: 0;
    }

    .docs-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 24px;
    }

    .doc-card {
      background: #ffffff;
      border: 1px solid #e5e5e5;
      border-radius: 12px;
      padding: 28px;
      display: flex;
      flex-direction: column;
      transition: border-color 0.2s ease, box-shadow 0.2s ease;
    }

    .doc-card:hover {
      border-color: #111111;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.04);
    }

    .card-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      margin-bottom: 18px;
    }

    .doc-tag {
      font-size: 0.68rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      color: #52525b;
      background: #f4f4f5;
      padding: 4px 10px;
      border-radius: 4px;
    }

    .doc-version {
      font-size: 0.72rem;
      color: #666666;
      background: #f3f3f3;
      padding: 2px 10px;
      border-radius: 999px;
      border: 1px solid #e5e5e5;
    }

    .doc-card h2 {
      font-size: 1.25rem;
      font-weight: 500;
      color: #09090b;
      margin: 0 0 12px;
    }

    .doc-desc {
      font-size: 0.9rem;
      font-weight: 300;
      line-height: 1.6;
      color: #555555;
      margin: 0 0 20px;
    }

    .highlights-list {
      margin: 0 0 28px;
      padding-left: 18px;
      display: flex;
      flex-direction: column;
      gap: 8px;
      font-size: 0.85rem;
      color: #3f3f46;
      flex-grow: 1;
    }

    .doc-cta {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-height: 44px;
      padding: 10px 18px;
      background: #050505;
      color: #ffffff;
      text-decoration: none;
      border-radius: 6px;
      font-size: 0.875rem;
      font-weight: 400;
      transition: background 0.2s ease;
    }

    .doc-cta:hover {
      background: #27272a;
    }

    @media (max-width: 768px) {
      .docs-grid {
        grid-template-columns: 1fr;
      }
    }
  `],
})
export class DocsHubComponent implements OnInit {
  private readonly seo = inject(SeoService);

  readonly documents: DocPortalItem[] = [
    {
      category: 'SEGURANÇA & IDENTIDADE',
      version: 'v1.0',
      title: 'mundus security — Documentação Técnica',
      description:
        'Guia completo de integração do SDK .NET, fluxo de validação JWT M2M, controle de permissões multi-tenant e arquitetura de proteção de APIs satélites.',
      route: '/features/custom-page/mundus-security-product-docs',
      highlights: [
        'Integração via NuGet e configuração de headers de máquina',
        'Pipeline de validação em tempo de execução (RAM + M2M)',
        'Matriz de responsabilidades e políticas de senha',
      ],
    },
    {
      category: 'PESQUISA OPERACIONAL',
      version: 'Estudo de Caso',
      title: 'mundus analytics — Modelagem e Otimização',
      description:
        'Estudo aplicado de apoio à tomada de decisão quantitativa em cenários complexos, com análise de restrições, benchmarks e matrizes de simulação.',
      route: '/features/custom-page/mundus-analytics-case-study',
      highlights: [
        'Formulação matemática e impacto de restrições operacionais',
        'Comparativo de cenários e análise de sensibilidade',
        'Nota metodológica e fundamentos científicos',
      ],
    },
  ];

  ngOnInit(): void {
    this.seo.updateSeo(
      'Documentação Técnica | vide mundus — Guias, APIs e Estudos de Caso',
      'https://videmundus.com',
    );
  }
}
