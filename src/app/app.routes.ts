import { Routes } from '@angular/router';
import { authGuard } from '@core/guards/auth.guard';
import { WEBSITE_PAGE_CODE } from '@core/models/website-page-code';

export const routes: Routes = [
  {
    path: '',
    redirectTo: `pages/${WEBSITE_PAGE_CODE}`,
    pathMatch: 'full',
  },
  {
    path: 'pages/:slug',
    loadComponent: () =>
      import('@features/custom-page/vide-mundus-home.component').then(
        (m) => m.VideMundusHomeComponent,
      ),
  },
  {
    path: 'pages/vide-mundus-website',
    redirectTo: `pages/${WEBSITE_PAGE_CODE}`,
    pathMatch: 'full',
  },

  {
    path: 'features/custom-page/mundus-security-product',
    loadComponent: () =>
      import('@features/custom-page/mundus-security-product').then(
        (m) => m.MundusSecurityProductComponent,
      ),
  },
  {
    path: 'features/custom-page/mundus-security-product-docs',
    loadComponent: () =>
      import('@features/custom-page/mundus-security-product-docs').then(
        (m) => m.MundusSecurityDocsComponent
      ),
  },

  {
    path: 'features/custom-page/mundus-data-collector',
    loadComponent: () =>
      import('@features/custom-page/mundus-data-collector').then(
        (m) => m.MundusDataCollectorComponent,
      ),
  },
  {
    path: 'features/custom-page/mundus-analytics',
    loadComponent: () =>
      import('@features/custom-page/mundus-analytics').then(
        (m) => m.MundusAnalyticsProductComponent,
      ),
  },
  {
    path: 'features/custom-page/mundus-analytics-case-study',
    loadComponent: () =>
      import('@features/custom-page/mundus-analytics-case-study').then(
        (m) => m.MundusAnalyticsCaseStudyComponent,
      ),
  },


  // --- AUTENTICAÇÃO (PÚBLICAS) ---
  {
    path: 'login',
    loadComponent: () =>
      import('@features/auth/login/login').then((m) => m.LoginComponent),
  },
  {
    path: 'forgot-password',
    loadComponent: () =>
      import('@features/auth/forgot-password/forgot-password').then(
        (m) => m.ForgotPasswordComponent,
      ),
  },
  {
    path: 'reset-password',
    loadComponent: () =>
      import('@features/auth/reset-password/reset-password').then(
        (m) => m.ResetPasswordComponent,
      ),
  },
  {
    path: 'confirm-email',
    loadComponent: () =>
      import('@features/auth/confirm-email/confirm-email').then(
        (m) => m.ConfirmEmailComponent,
      ),
  },

  
  // --- PORTAL DE SUPORTE AO USUÁRIO (ÁREA PROTEGIDA) ---
  {
    path: 'user-support',
    canActivate: [authGuard],
    loadChildren: () =>
      import('@features/user-support/user-support.routes').then(
        (m) => m.USER_SUPPORT_ROUTES,
      ),
  },


  // --- PÁGINAS INSTITUCIONAIS E DOCUMENTAÇÃO (PÚBLICAS) ---
  {
    path: 'consultoria-senior',
    loadComponent: () =>
      import('@features/custom-page/senior-consulting.component').then(
        (m) => m.SeniorConsultingComponent,
      ),
  },
  {
    path: 'documentacao',
    loadComponent: () =>
      import('@features/custom-page/docs-hub.component').then(
        (m) => m.DocsHubComponent,
      ),
  },

  // --- BACKOFFICE ADMINISTRATIVO (PROTEGIDA) ---
  {
    path: 'backoffice',
    redirectTo: 'back-office',
    pathMatch: 'full',
  },
  {
    path: 'back-office',
    canActivate: [authGuard],
    loadComponent: () =>
      import('@features/backoffice/backoffice-home.component').then(
        (m) => m.BackofficeHomeComponent,
      ),
  },
];
