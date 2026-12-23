import { Component, OnInit, computed, inject, signal } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CustomPageService } from '@core/services';
import { AuthService } from '@features/auth';

const passwordsMatchValidator: ValidatorFn = (
  control: AbstractControl,
): ValidationErrors | null => {
  const newPassword = control.get('newPassword')?.value;
  const confirmPassword = control.get('confirmPassword')?.value;

  if (!newPassword || !confirmPassword) {
    return null;
  }

  return newPassword === confirmPassword ? null : { passwordMismatch: true };
};

@Component({
  selector: 'app-reset-password',
  standalone: true,
  imports: [
    ReactiveFormsModule, 
    RouterLink
  ],
  templateUrl: './reset-password.html',
  styleUrl: './reset-password.css',
})
export class ResetPasswordComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly authService = inject(AuthService);
  private readonly pageService = inject(CustomPageService);

  // --- BLOCOS DINÂMICOS DO CMS (1 POR TIPO) ---
  readonly pageResource = this.pageService.getPage('reset-password');
  readonly pageConfig = computed(() =>
    this.pageResource.hasValue() ? this.pageResource.value() : undefined,
  );

  readonly heroBlock = computed(() =>
    this.pageConfig()?.blocks.find((b) => b.type === 'hero-split')?.content,
  );

  readonly rulesBlock = computed(() =>
    this.pageConfig()?.blocks.find((b) => b.type === 'string-items')?.content,
  );

  readonly contactBlock = computed(() =>
    this.pageConfig()?.blocks.find((b) => b.type === 'contact-vide-mundus')?.content,
  );

  // Fallback para as regras padrão do ASP.NET Core Identity caso o CMS ainda não tenha sido populado
  readonly passwordRules = computed<string[]>(() => {
    const cmsItems = this.rulesBlock()?.items;
    if (cmsItems && cmsItems.length > 0) {
      return cmsItems;
    }
    return [
      'Mínimo de 8 caracteres de comprimento.',
      'Pelo menos uma letra maiúscula (A-Z).',
      'Pelo menos uma letra minúscula (a-z).',
      'Pelo menos um número (0-9).',
      'Pelo menos um caractere especial (ex.: @, #, $, %, !, *).',
    ];
  });

  // --- PARÂMETROS DA URL ---
  readonly emailParam = signal<string>('');
  readonly tokenParam = signal<string>('');
  readonly returnUrl = signal<string>('/user-support/dashboard');
  readonly hasValidLinkParams = computed(
    () => this.emailParam().trim().length > 0 && this.tokenParam().trim().length > 0,
  );

  // --- ESTADOS DE INTERFACE ---
  readonly isSubmitting = signal(false);
  readonly resetSucceeded = signal(false);
  readonly successMessage = signal<string | null>(null);
  readonly errorMessage = signal<string | null>(null);
  readonly showNewPassword = signal(false);
  readonly showConfirmPassword = signal(false);

  // --- ESTADO DO LOGIN DIRETO PÓS-REDEFINIÇÃO ---
  readonly isLoggingIn = signal(false);
  readonly loginErrorMessage = signal<string | null>(null);

  readonly form = this.fb.nonNullable.group(
    {
      newPassword: ['', [Validators.required]],
      confirmPassword: ['', [Validators.required]],
    },
    { validators: [passwordsMatchValidator] },
  );

  readonly quickLoginForm = this.fb.nonNullable.group({
    password: ['', [Validators.required]],
  });


  ngOnInit(): void {
    const queryMap = this.route.snapshot.queryParamMap;

    // Lê exatamente como veio na URL, sem decodificar nem alterar o Base64Url
    const email = queryMap.get('email') ?? '';
    const token = queryMap.get('token') ?? '';
    const queryReturnUrl = queryMap.get('returnUrl');

    this.emailParam.set(email);
    this.tokenParam.set(token);

    if (queryReturnUrl && queryReturnUrl.startsWith('/')) {
      this.returnUrl.set(queryReturnUrl);
    }
  }


  onSubmitReset(): void {
    if (!this.hasValidLinkParams() || this.form.invalid || this.isSubmitting()) {
      this.form.markAllAsTouched();
      return;
    }

    this.isSubmitting.set(true);
    this.errorMessage.set(null);

    const { newPassword } = this.form.getRawValue();

    this.authService
      .resetPassword({
        Email: this.emailParam().trim(),
        Token: this.tokenParam(),
        NewPassword: newPassword,
      })
      .subscribe({
        next: (message) => {
          this.isSubmitting.set(false);
          this.successMessage.set(message);
          this.resetSucceeded.set(true);
          this.quickLoginForm.patchValue({ password: newPassword });
        },
        error: (err: Error) => {
          this.isSubmitting.set(false);
          this.errorMessage.set(
            err.message || 'Não foi possível redefinir sua senha. Verifique o link ou tente novamente.',
          );
        },
      });
  }

  
  onQuickLogin(): void {
    if (this.quickLoginForm.invalid || this.isLoggingIn()) {
      this.quickLoginForm.markAllAsTouched();
      return;
    }

    this.isLoggingIn.set(true);
    this.loginErrorMessage.set(null);

    const { password } = this.quickLoginForm.getRawValue();

    this.authService
      .login({
        Email: this.emailParam().trim(),
        Password: password,
      })
      .subscribe({
        next: () => {
          this.isLoggingIn.set(false);
          this.router.navigateByUrl(this.returnUrl());
        },
        error: (err: Error) => {
          this.isLoggingIn.set(false);
          this.loginErrorMessage.set(
            err.message || 'Não foi possível iniciar a sessão automaticamente.',
          );
        },
      });
  }
}