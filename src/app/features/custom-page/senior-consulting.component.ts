import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '@core/services/seo-service';
import { FullscreenMenuComponent } from '@shared/components/menu/fullscreen-menu.component';

@Component({
  selector: 'app-senior-consulting',
  standalone: true,
  imports: [RouterLink, FullscreenMenuComponent],
  template: `
    <app-fullscreen-menu />

    <div class="consulting-page">
      <section class="hero-dark">
        <div class="container">
          <span class="eyebrow">CONSULTORIA SÊNIOR</span>
          <h1>Arquitetura de Software, Performance e Decisão Quantitativa</h1>
          <p class="lead">
            Apoio técnico especializado para empresas que precisam estruturar plataformas escaláveis em nuvem, reduzir gargalos de banco de dados e transformar problemas operacionais complexos em sistemas confiáveis.
          </p>
          <div class="hero-actions">
            <a routerLink="/pages/vide-mundus-home" fragment="contato" class="btn-light">
              Agendar conversa técnica
            </a>
            <a routerLink="/documentacao" class="btn-outline">
              Ver estudos e arquitetura
            </a>
          </div>
        </div>
      </section>

      <section class="pillars-light">
        <div class="container">
          <span class="section-badge">FRENTES DE ATUAÇÃO</span>
          <h2>Como apoiamos sua operação</h2>

          <div class="cards-grid">
            <article class="service-card">
              <span class="tag">01 · ARQUITETURA &amp; CLOUD</span>
              <h3>Sistemas Distribuídos &amp; Azure</h3>
              <p>
                Desenho de soluções desacopladas em .NET e Angular, estratégias de cache em múltiplas camadas, governança de custos em nuvem e mitigação de cold start.
              </p>
            </article>

            <article class="service-card">
              <span class="tag">02 · SEGURANÇA &amp; IDENTIDADE</span>
              <h3>Controle de Acesso Corporativo</h3>
              <p>
                Estruturação de autenticação centralizada, segregação multi-tenant, auditoria de logs e proteção de APIs satélites com padrões modernos de segurança.
              </p>
            </article>

            <article class="service-card">
              <span class="tag">03 · PESQUISA OPERACIONAL</span>
              <h3>Otimização &amp; Apoio à Decisão</h3>
              <p>
                Modelagem matemática e simulação de cenários para planejamento produtivo, logístico e financeiro quando planilhas já não sustentam a complexidade do negócio.
              </p>
            </article>
          </div>
        </div>
      </section>
    </div>
  `,
  styles: [`
    .consulting-page {
      font-family: 'Inter', sans-serif;
      min-height: 100vh;
    }

    .container {
      max-width: 1040px;
      margin: 0 auto;
      padding: 0 24px;
    }

    .hero-dark {
      background: #080808;
      color: #ffffff;
      padding: 128px 0 88px;
    }

    .eyebrow {
      display: block;
      font-size: 0.75rem;
      letter-spacing: 0.18em;
      text-transform: uppercase;
      color: #a3a3a3;
      margin-bottom: 16px;
    }

    .hero-dark h1 {
      font-size: clamp(2rem, 4.5vw, 3.25rem);
      font-weight: 400;
      line-height: 1.12;
      letter-spacing: -0.03em;
      max-width: 820px;
      margin: 0 0 20px;
    }

    .lead {
      font-size: 1.05rem;
      font-weight: 300;
      line-height: 1.65;
      color: #b5b5b5;
      max-width: 680px;
      margin: 0 0 36px;
    }

    .hero-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 16px;
    }

    .btn-light,
    .btn-outline {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-height: 46px;
      padding: 12px 24px;
      border-radius: 4px;
      font-size: 0.92rem;
      text-decoration: none;
      transition: all 0.2s ease;
    }

    .btn-light {
      background: #ffffff;
      color: #080808;
      border: 1px solid #ffffff;
    }

    .btn-light:hover {
      background: #e5e5e5;
    }

    .btn-outline {
      background: transparent;
      color: #ffffff;
      border: 1px solid #737373;
    }

    .btn-outline:hover {
      border-color: #ffffff;
      background: rgba(255, 255, 255, 0.06);
    }

    .pillars-light {
      background: #fafafa;
      color: #111111;
      padding: 80px 0 112px;
    }

    .section-badge {
      display: block;
      font-size: 0.72rem;
      font-weight: 600;
      letter-spacing: 0.16em;
      color: #737373;
      margin-bottom: 10px;
    }

    .pillars-light h2 {
      font-size: 1.85rem;
      font-weight: 300;
      margin: 0 0 40px;
      color: #050505;
    }

    .cards-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 24px;
    }

    .service-card {
      background: #ffffff;
      border: 1px solid #e5e5e5;
      border-radius: 12px;
      padding: 28px;
    }

    .tag {
      display: inline-block;
      font-size: 0.68rem;
      font-weight: 600;
      letter-spacing: 0.1em;
      color: #52525b;
      background: #f4f4f5;
      padding: 4px 8px;
      border-radius: 4px;
      margin-bottom: 16px;
    }

    .service-card h3 {
      font-size: 1.1rem;
      font-weight: 500;
      margin: 0 0 12px;
      color: #09090b;
    }

    .service-card p {
      font-size: 0.9rem;
      font-weight: 300;
      line-height: 1.6;
      color: #555555;
      margin: 0;
    }

    @media (max-width: 860px) {
      .cards-grid {
        grid-template-columns: 1fr;
      }
    }
  `],
})
export class SeniorConsultingComponent implements OnInit {
  private readonly seo = inject(SeoService);

  ngOnInit(): void {
    this.seo.updateSeo(
      'Consultoria Sênior | vide mundus — Arquitetura, Performance e Governança',
      'https://videmundus.com',
    );
  }
}
