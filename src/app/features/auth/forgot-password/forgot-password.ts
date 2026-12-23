import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { AuthService } from '@features/auth';


@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './forgot-password.html',
  styleUrl: './forgot-password.css',
})
export class ForgotPasswordComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly route = inject(ActivatedRoute);

  readonly isLoading = signal(false);
  readonly emailSent = signal(false);
  readonly submittedEmail = signal('');
  readonly successMessage = signal<string | null>(null);
  readonly errorMessage = signal<string | null>(null);
  readonly returnUrl = signal('/user-support/dashboard');

  readonly form = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
  });


  ngOnInit(): void {
    const queryReturnUrl = this.route.snapshot.queryParamMap.get('returnUrl');
    if (queryReturnUrl && queryReturnUrl.startsWith('/')) {
      this.returnUrl.set(queryReturnUrl);
    }

    const prefillEmail = this.route.snapshot.queryParamMap.get('email');
    if (prefillEmail) {
      this.form.patchValue({ email: prefillEmail });
    }
  }


  onSubmit(): void {
    if (this.form.invalid || this.isLoading()) {
      this.form.markAllAsTouched();
      return;
    }

    this.isLoading.set(true);
    this.errorMessage.set(null);

    const email = this.form.getRawValue().email.trim();

    this.authService.forgotPassword(email).subscribe({
      next: (message) => {
        this.isLoading.set(false);
        this.submittedEmail.set(email);
        this.successMessage.set(message);
        this.emailSent.set(true);
      },
      error: (err: Error) => {
        this.isLoading.set(false);
        this.errorMessage.set(
          err.message || 'Não foi possível processar sua solicitação no momento.',
        );
      },
    });
  }

  
  resetFormState(): void {
    this.emailSent.set(false);
    this.successMessage.set(null);
    this.errorMessage.set(null);
  }
}
