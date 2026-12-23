import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withInMemoryScrolling } from '@angular/router';
import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';

import { routes } from './app.routes';
import { provideClientHydration } from '@angular/platform-browser';
import { ScrollToAnchorService } from '@core/services/scroll-to-anchor.service';
import { authInterceptor } from '@core/interceptors/auth.interceptor';


export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes, 
      withInMemoryScrolling({ 
        scrollPositionRestoration: 'top', anchorScrolling: 'disabled' 
      })),
    provideHttpClient(
      withFetch(),
      withInterceptors([authInterceptor])
    ),
    provideClientHydration(),
    provideBrowserGlobalErrorListeners(),
    ScrollToAnchorService,
  ]
};
