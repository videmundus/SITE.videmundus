import { HttpClient } from '@angular/common/http';
import { Injectable, type ResourceRef, inject } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { catchError, throwError, timeout } from 'rxjs';
import { CustomPageConfig } from '@core/models/custom-page-blocks.model';
import { environment } from '../../../environments/environment';

const REQUEST_TIMEOUT_MS = 20000;

@Injectable({ providedIn: 'root' })
export class CustomPageService {
  private readonly http = inject(HttpClient);

  getPage(slug: string): ResourceRef<CustomPageConfig | undefined> {
    return rxResource({
      params: () => slug,
      stream: ({ params: pageSlug }) =>
        this.http.get<CustomPageConfig>(`${environment.apiUrl}/pages/${pageSlug}`, {
          withCredentials: true // 🎯 OBRIGATÓRIO: Sincroniza com o .AllowCredentials() do seu NuGet
        }).pipe(
          timeout(REQUEST_TIMEOUT_MS),
          catchError((err: unknown) => {
            console.error('[CUSTOM_PAGE_API_ERROR]', err);
            return throwError(() => err);
          }),
        ),
    });
  }
}
