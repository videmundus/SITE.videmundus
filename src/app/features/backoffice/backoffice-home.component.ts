import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '@features/auth';

@Component({
  selector: 'app-backoffice-home',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="bo-layout">
      <header class="bo-topbar">
        <div class="brand">
          <a routerLink="/pages/vide-mundus-home" class="brand-link">vide mundus</a>
          <span class="badge">BackOffice · Governança</span>
        </div>

        <div class="user-actions">
          @if (authService.userEmail(); as email) {
            <span class="user-email">{{ email }}</span>
          }
          <button type="button" class="btn-logout" (click)="logout()">Sair</button>
        </div>
      </header>

      <main class="bo-content">
        <span class="eyebrow">ADMINISTRAÇÃO INTERNA</span>
        <h1>Painel de Governança e Conteúdo</h1>
        <p class="lead">
          Ambiente restrito para gestão de páginas dinâmicas do CMS, parâmetros globais e operação do ecossistema vide mundus.
        </p>

        <div class="bo-grid">
          <div class="bo-card">
            <span class="card-tag">CMS &amp; CACHE</span>
            <h2>Páginas e Blocos Dinâmicos</h2>
            <p>
              Gerenciamento de metadados, blocos de conteúdo e sincronização do snapshot JSON em memória.
            </p>
          </div>

          <div class="bo-card">
            <span class="card-tag">PARÂMETROS</span>
            <h2>Configurações da Aplicação</h2>
            <p>
              Manutenção das chaves institucionais (e-mails de suporte, políticas de sessão e flags operacionais).
            </p>
          </div>

          <div class="bo-card">
            <span class="card-tag">PORTAL DO CLIENTE</span>
            <h2>Suporte ao Usuário</h2>
            <p>
              Acesso rápido ao módulo de atendimento, logs de auditoria e relatórios de usuários.
            </p>
            <a routerLink="/user-support/dashboard" class="card-link">
              Abrir Plataforma de Serviços &rarr;
            </a>
          </div>
        </div>
      </main>
    </div>
  `,
  styles: [`
    .bo-layout {
      min-height: 100vh;
      background: #080808;
      color: #ffffff;
      font-family: 'Inter', sans-serif;
    }

    .bo-topbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 16px 24px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.12);
      background: #050505;
    }

    .brand {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .brand-link {
      color: #ffffff;
      text-decoration: none;
      font-size: 1.1rem;
    }

    .badge {
      font-size: 0.75rem;
      color: #a3a3a3;
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: 4px;
      padding: 2px 8px;
    }

    .user-actions {
      display: flex;
      align-items: center;
      gap: 16px;
    }

    .user-email {
      font-size: 0.875rem;
      color: #a3a3a3;
    }

    .btn-logout {
      background: transparent;
      color: #ffffff;
      border: 1px solid #aaa;
      border-radius: 4px;
      padding: 6px 14px;
      font-size: 0.85rem;
      cursor: pointer;
    }

    .btn-logout:hover {
      background: #ffffff;
      color: #111111;
    }

    .bo-content {
      max-width: 1080px;
      margin: 0 auto;
      padding: 56px 24px;
    }

    .eyebrow {
      display: block;
      font-size: 0.75rem;
      letter-spacing: 0.18em;
      color: #a3a3a3;
      margin-bottom: 10px;
    }

    h1 {
      font-size: 2rem;
      font-weight: 400;
      margin: 0 0 12px;
    }

    .lead {
      color: #a3a3a3;
      font-weight: 300;
      max-width: 640px;
      margin: 0 0 40px;
      line-height: 1.6;
    }

    .bo-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 20px;
    }

    .bo-card {
      background: #121212;
      border: 1px solid rgba(255, 255, 255, 0.14);
      border-radius: 8px;
      padding: 24px;
      display: flex;
      flex-direction: column;
    }

    .card-tag {
      font-size: 0.68rem;
      letter-spacing: 0.12em;
      color: #a3a3a3;
      margin-bottom: 12px;
    }

    .bo-card h2 {
      font-size: 1.1rem;
      font-weight: 500;
      margin: 0 0 10px;
    }

    .bo-card p {
      font-size: 0.88rem;
      font-weight: 300;
      color: #a3a3a3;
      line-height: 1.55;
      margin: 0 0 20px;
      flex-grow: 1;
    }

    .card-link {
      color: #ffffff;
      font-size: 0.85rem;
      text-decoration: none;
      border-bottom: 1px solid rgba(255, 255, 255, 0.25);
      padding-bottom: 3px;
      width: fit-content;
    }

    @media (max-width: 820px) {
      .bo-grid {
        grid-template-columns: 1fr;
      }
    }
  `],
})
export class BackofficeHomeComponent {
  readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
