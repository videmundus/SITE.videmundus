import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthService } from '@features/auth';

@Component({
  selector: 'app-confirm-email',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './confirm-email.html',
  styleUrl: './confirm-email.css',
})
export class ConfirmEmailComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly isConfirming = signal(false);
  readonly isResending = signal(false);
  readonly confirmed = signal(false);
  readonly statusMessage = signal<string | null>(null);
  readonly errorMessage = signal<string | null>(null);
  readonly returnUrl = signal('/user-support/dashboard');

  readonly form = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    code: ['', [Validators.required, Validators.pattern(/^\d{6}$/)]],
  });

  ngOnInit(): void {
    const queryMap = this.route.snapshot.queryParamMap;
    const prefillEmail = queryMap.get('email');
    const queryReturnUrl = queryMap.get('returnUrl');

    if (prefillEmail) {
      this.form.patchValue({ email: prefillEmail });
    }

    if (queryReturnUrl && queryReturnUrl.startsWith('/')) {
      this.returnUrl.set(queryReturnUrl);
    }
  }

  onCodeInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    const digitsOnly = input.value.replace(/\D/g, '').slice(0, 6);
    this.form.controls.code.setValue(digitsOnly, { emitEvent: false });
  }

  onConfirm(): void {
    if (this.form.invalid || this.isConfirming()) {
      this.form.markAllAsTouched();
      return;
    }

    this.isConfirming.set(true);
    this.errorMessage.set(null);
    this.statusMessage.set(null);

    const { email, code } = this.form.getRawValue();

    this.authService.confirmEmail(email, code).subscribe({
      next: (message) => {
        this.isConfirming.set(false);
        this.statusMessage.set(message);
        this.confirmed.set(true);
      },
      error: (err: Error) => {
        this.isConfirming.set(false);
        this.errorMessage.set(err.message || 'Código inválido ou expirado.');
      },
    });
  }

  onResendCode(): void {
    const emailControl = this.form.controls.email;
    if (emailControl.invalid || this.isResending()) {
      emailControl.markAsTouched();
      return;
    }

    this.isResending.set(true);
    this.errorMessage.set(null);
    this.statusMessage.set(null);

    this.authService.resendVerificationCode(emailControl.value).subscribe({
      next: (message) => {
        this.isResending.set(false);
        this.statusMessage.set(message);
        this.form.controls.code.reset('');
      },
      error: (err: Error) => {
        this.isResending.set(false);
        this.errorMessage.set(err.message || 'Não foi possível reenviar o código.');
      },
    });
  }

  goToLogin(): void {
    this.router.navigate(['/login'], {
      queryParams: {
        email: this.form.controls.email.value.trim() || null,
        returnUrl: this.returnUrl(),
      },
    });
  }
}
