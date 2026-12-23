import { environment } from '@environments/environment';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Observable, catchError, map, tap, throwError, timeout } from 'rxjs';
import {
  ChangePasswordRequestDTO,
  ChangePasswordResponseDTO,
  ConfirmSecurityCodeRequestDTO,
  ForgotPasswordRequestDTO,
  ForgotPasswordResponseDTO,
  HttpDefaultApiResponse,
  LoginRequestDTO,
  LoginResponseDTO,
  ResendSecurityCodeRequestDTO,
  ResetPasswordRequestDTO,
  ResetPasswordResponseDTO,
} from '../models/account.models';
import { AuthFlowError } from '../exceptions/auth-flow-error';


const TOKEN_STORAGE_KEY = 'vm_auth_token';
const USER_EMAIL_STORAGE_KEY = 'vm_auth_email';
const REQUEST_TIMEOUT_MS = 20000;


@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly platformId = inject(PLATFORM_ID);

  private readonly _token = signal<string | null>(this.loadValidTokenFromStorage());
  private readonly _userEmail = signal<string | null>(
    this._token() ? this.readStorage(USER_EMAIL_STORAGE_KEY) : null,
  );

  readonly token = this._token.asReadonly();
  readonly userEmail = this._userEmail.asReadonly();


  // Verifica em tempo real se o token existe E ainda não expirou
  readonly isAuthenticated = computed(() => {
    const currentToken = this._token();
    if (!currentToken) {
      return false;
    }
    return !this.isTokenExpired(currentToken);
  });


  /**
   * Chamado pelo authGuard antes de liberar rotas protegidas.
   * Se o token expirou enquanto a aba estava aberta ou fechada, limpa o storage imediatamente.
  */
  hasValidSession(): boolean {
    const currentToken = this._token();
    if (!currentToken) {
      return false;
    }

    if (this.isTokenExpired(currentToken)) {
      this.logout();
      return false;
    }

    return true;
  }


  login(payload: LoginRequestDTO): Observable<{ token: string; email: string }> {
    return this.http
      .post<HttpDefaultApiResponse<LoginResponseDTO>>(
        `${environment.apiUrl}/account/login`,
        payload,
        { withCredentials: true },
      )
      .pipe(
        timeout(REQUEST_TIMEOUT_MS),
        map((res) => {
          const isSuccess = res.isSuccess ?? res.IsSuccess ?? false;
          const dto = res.dto ?? res.DTO ?? res.data ?? res.Data;
          const extractedToken =
            dto?.token ??
            dto?.Token ??
            res.token ??
            res.Token ??
            res.responseToken ??
            res.ResponseToken ??
            null;

          if (!isSuccess || !extractedToken || this.isTokenExpired(extractedToken)) {
            throw new AuthFlowError(
              this.extractErrorMessage(res, 'Não foi possível concluir a autenticação.'),
              Boolean(dto?.isEmailNotConfirmed ?? dto?.IsEmailNotConfirmed),
            );
          }

          const decoded = this.decodeJwtPayload(extractedToken);
          const resolvedEmail = decoded?.email ?? dto?.email ?? payload.Email;

          return {
            token: extractedToken,
            email: resolvedEmail,
          };
        }),

        tap(({ token, email }) => {
          this.persistSession(token, email);
        }),
        catchError((err) => this.handleHttpError(err, 'Falha ao realizar login.')),
      );
  }

  
  forgotPassword(email: string): Observable<string> {
    const redirectBaseUrl = isPlatformBrowser(this.platformId)
      ? `${window.location.origin}`
      : 'https://videmundus.com';

    const payload: ForgotPasswordRequestDTO = {
      Email: email.trim(),
      ApplicationCode: 'SITE_WEB',
      CompanyCode: 'VIDE_MUNDUS',
      RedirectBaseUrl: redirectBaseUrl,
    };

    return this.http
      .post<HttpDefaultApiResponse<ForgotPasswordResponseDTO>>(
        `${environment.apiUrl}/account/forgot-password`,
        payload,
        { withCredentials: true },
      )
      .pipe(
        timeout(REQUEST_TIMEOUT_MS),
        map((res) => {
          const isSuccess = res.isSuccess ?? res.IsSuccess ?? false;
          if (!isSuccess) {
            throw new Error(
              this.extractErrorMessage(res, 'Não foi possível enviar o e-mail de recuperação.'),
            );
          }

          const inner = res.dto ?? res.DTO ?? res.data ?? res.Data;
          return (
            inner?.message ??
            inner?.Message ??
            res.message ??
            res.Message ??
            'Enviamos as instruções de redefinição para o seu e-mail.'
          );
        }),
        catchError((err) =>
          this.handleHttpError(err, 'Erro ao solicitar a redefinição de senha.'),
        ),
      );
  }


  resetPassword(payload: ResetPasswordRequestDTO): Observable<string> {
    return this.http
      .post<HttpDefaultApiResponse<ResetPasswordResponseDTO>>(
        `${environment.apiUrl}/account/reset-password`,
        payload,
        { withCredentials: true },
      )
      .pipe(
        timeout(REQUEST_TIMEOUT_MS),
        map((res) => {
          const isSuccess = res.isSuccess ?? res.IsSuccess ?? false;
          if (!isSuccess) {
            throw new Error(
              this.extractErrorMessage(res, 'Não foi possível redefinir a senha.'),
            );
          }

          const inner = res.dto ?? res.DTO ?? res.data ?? res.Data;
          return (
            inner?.message ??
            inner?.Message ??
            res.message ??
            res.Message ??
            'Senha redefinida com sucesso.'
          );
        }),
        catchError((err) => this.handleHttpError(err, 'Erro ao redefinir a senha.')),
      );
  }


  logout(): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem(TOKEN_STORAGE_KEY);
      localStorage.removeItem(USER_EMAIL_STORAGE_KEY);
    }
    this._token.set(null);
    this._userEmail.set(null);
  }


  private loadValidTokenFromStorage(): string | null {
    const storedToken = this.readStorage(TOKEN_STORAGE_KEY);
    if (!storedToken) {
      return null;
    }

    if (this.isTokenExpired(storedToken)) {
      if (isPlatformBrowser(this.platformId)) {
        localStorage.removeItem(TOKEN_STORAGE_KEY);
        localStorage.removeItem(USER_EMAIL_STORAGE_KEY);
      }
      return null;
    }

    return storedToken;
  }


  private isTokenExpired(token: string): boolean {
    const payload = this.decodeJwtPayload(token);
    if (!payload || typeof payload.exp !== 'number') {
      return true;
    }

    // Margem de 10 segundos para evitar requisições com token prestes a vencer
    const expirationTimeMs = payload.exp * 1000;
    return Date.now() >= expirationTimeMs - 10_000;
  }


  private decodeJwtPayload(token: string): JwtPayload | null {
    try {
      const parts = token.split('.');
      if (parts.length !== 3) {
        return null;
      }

      // Converte Base64Url para Base64 padrão
      const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
      const padded = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), '=');

      if (!isPlatformBrowser(this.platformId)) {
        return JSON.parse(Buffer.from(padded, 'base64').toString('utf-8')) as JwtPayload;
      }

      const jsonPayload = decodeURIComponent(
        atob(padded)
          .split('')
          .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
          .join(''),
      );

      return JSON.parse(jsonPayload) as JwtPayload;
    } catch {
      return null;
    }
  }


  private persistSession(token: string, email: string): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem(TOKEN_STORAGE_KEY, token);
      localStorage.setItem(USER_EMAIL_STORAGE_KEY, email);
    }
    this._token.set(token);
    this._userEmail.set(email);
  }


  private readStorage(key: string): string | null {
    if (!isPlatformBrowser(this.platformId)) {
      return null;
    }
    return localStorage.getItem(key);
  }


  private extractErrorMessage(
    res: HttpDefaultApiResponse<unknown>,
    fallback: string,
  ): string {
    const inner = (res.dto ?? res.DTO ?? res.data ?? res.Data) as {
      errors?: string[];
      Errors?: string[];
      message?: string;
      Message?: string;
    } | null;

    const errors = inner?.errors ?? inner?.Errors;
    if (Array.isArray(errors) && errors.length > 0) {
      return errors.join(' ');
    }

    return (
      res.exception?.message ??
      res.exception?.Message ??
      res.Exception?.message ??
      res.Exception?.Message ??
      inner?.message ??
      inner?.Message ??
      res.message ??
      res.Message ??
      fallback
    );
  }


  private handleHttpError(err: unknown, fallback: string): Observable<never> {
    if (err instanceof HttpErrorResponse) {
      if (typeof err.error === 'string' && err.error.trim().length > 0) {
        return throwError(() => new Error(err.error));
      }
      if (err.error && typeof err.error === 'object') {
        const msg = this.extractErrorMessage(err.error as HttpDefaultApiResponse, fallback);
        return throwError(() => new Error(msg));
      }
      if (err.status === 429) {
        return throwError(
          () => new Error('Muitas tentativas em sequência. Aguarde alguns instantes.'),
        );
      }
    }

    if (err instanceof Error) {
      return throwError(() => err);
    }

    return throwError(() => new Error(fallback));
  }


  confirmEmail(email: string, code: string): Observable<string> {
    const payload: ConfirmSecurityCodeRequestDTO = {
      Email: email.trim(),
      Code: code.trim(),
      ApplicationCode: 'SITE_WEB',
    };

    return this.http
      .post<HttpDefaultApiResponse<unknown>>(
        `${environment.apiUrl}/account/confirm-security-code-for-the-email`,
        payload,
        { withCredentials: true },
      )
      .pipe(
        timeout(REQUEST_TIMEOUT_MS),
        map((res) => {
          const isSuccess = res.isSuccess ?? res.IsSuccess ?? false;
          if (!isSuccess) {
            throw new Error(
              this.extractErrorMessage(res, 'Código inválido ou expirado.'),
            );
          }

          return (
            res.message ??
            res.Message ??
            'E-mail confirmado com sucesso! Você já pode acessar sua conta.'
          );
        }),
        catchError((err) =>
          this.handleHttpError(err, 'Não foi possível validar o código informado.'),
        ),
      );
  }


  resendVerificationCode(email: string): Observable<string> {
    const payload: ResendSecurityCodeRequestDTO = {
      Email: email.trim(),
      ApplicationCode: 'SITE_WEB',
    };

    return this.http
      .post<HttpDefaultApiResponse<unknown>>(
        `${environment.apiUrl}/account/resend-verification-code`,
        payload,
        { withCredentials: true },
      )
      .pipe(
        timeout(REQUEST_TIMEOUT_MS),
        map((res) => {
          const isSuccess = res.isSuccess ?? res.IsSuccess ?? false;
          if (!isSuccess) {
            throw new Error(
              this.extractErrorMessage(res, 'Não foi possível reenviar o código.'),
            );
          }

          return (
            res.message ??
            res.Message ??
            'Um novo código de 6 dígitos foi enviado para o seu e-mail.'
          );
        }),
        catchError((err) =>
          this.handleHttpError(err, 'Erro ao solicitar novo código de verificação.'),
        ),
      );
  }

  
  changePassword(payload: ChangePasswordRequestDTO): Observable<string> {
    return this.http
      .post<HttpDefaultApiResponse<ChangePasswordResponseDTO>>(
        `${environment.apiUrl}/account/change-password`,
        payload,
        { withCredentials: true },
      )
      .pipe(
        timeout(REQUEST_TIMEOUT_MS),
        map((res) => {
          const isSuccess = res.isSuccess ?? res.IsSuccess ?? false;
          if (!isSuccess) {
            throw new Error(
              this.extractErrorMessage(res, 'Não foi possível alterar a senha.'),
            );
          }

          const inner = res.dto ?? res.DTO ?? res.data ?? res.Data;
          return (
            inner?.message ??
            inner?.Message ??
            res.message ??
            res.Message ??
            'Senha alterada com sucesso.'
          );
        }),
        catchError((err) =>
          this.handleHttpError(err, 'Erro ao atualizar sua senha.'),
        ),
      );
  }
}