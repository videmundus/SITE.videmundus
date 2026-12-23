import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '@features/auth';

/**
 * Este componente é o container pai da área logada do suporte ao usuário. Ele mantém a barra superior com o e-mail 
 * do usuário autenticado, a navegação lateral/superior entre os módulos futuros (Dashboard, Logs de Usuários, Meus 
 * Dados, Chamados, Configurações, etc) e o <router-outlet /> onde cada subpágina será renderizada.
 */
@Component({
  selector: 'app-user-support-shell',
  standalone: true,
  imports: [
    RouterOutlet, 
    RouterLink, 
    RouterLinkActive
  ],
  templateUrl: './user-support-shell.html',
  styleUrl: './user-support-shell.css',

})
export class UserSupportShellComponent {
  readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}

