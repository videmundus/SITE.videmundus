import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '@environments/environment';


export interface MessageLetsTalkDTO {
  emailToContact: string;
  name: string;
  message: string;
}


@Injectable({ providedIn: 'root' })
export class LetsTalkApiService {
  private readonly http = inject(HttpClient);

  sendMessage(payload: MessageLetsTalkDTO): Observable<{ message: string }> {
    return this.http.post<{ message: string }>(
      `${environment.apiUrl}/pages/send-message-lets-talk`,
      payload,
      { withCredentials: true } // Mantém a conformidade com as trancas do CORS
    );
  }
}
