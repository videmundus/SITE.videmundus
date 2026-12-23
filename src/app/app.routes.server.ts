import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  {
    path: 'pages/:slug',
    renderMode: RenderMode.Server,
  },
  {
    path: 'features/custom-page/mundus-security-product',
    renderMode: RenderMode.Server,
  },
  {
    path: 'features/custom-page/mundus-security-product-docs',
    renderMode: RenderMode.Server,
  },
  {
    path: 'features/custom-page/mundus-data-collector',
    renderMode: RenderMode.Server,
  },
  {
    path: 'features/custom-page/mundus-crop-planning',
    renderMode: RenderMode.Server,
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender,
  },
];
