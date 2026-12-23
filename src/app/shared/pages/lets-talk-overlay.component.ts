import { Component, HostListener, inject, input, output, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { LetsTalkContent } from '@core/models/custom-page-blocks.model';
import { LetsTalkApiService, MessageLetsTalkDTO } from '@shared/services/lets-talk-api.service';

type SenderMessageFormState = 'editing' | 'submitting' | 'success' | 'error';

@Component({
  selector: 'app-lets-talk-overlay',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './lets-talk-overlay.component.html',
  styleUrl: './lets-talk-overlay.component.css',
})
export class LetsTalkOverlayComponent {
  readonly isOpen = input.required<boolean>();
  readonly content = input.required<LetsTalkContent>();
  readonly closed = output<void>();

  private readonly fb = inject(FormBuilder);
  private readonly apiService = inject(LetsTalkApiService);

  readonly senderMessageFormState = signal<SenderMessageFormState>('editing');

  readonly contactForm: FormGroup = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(64)]],
    emailToContact: ['', [Validators.required, Validators.email]],
    message: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(256)]],
  });

  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    if (this.isOpen()) {
      this.close();
    }
  }

  close(): void {
    this.closed.emit();
    // Reseta o estado visual após fechar para permitir novo envio futuro
    setTimeout(() => {
      if (this.senderMessageFormState() === 'success') {
        this.contactForm.reset();
        this.senderMessageFormState.set('editing');
      }
    }, 250);
  }

  onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.close();
    }
  }

  onSubmitForm(): void {
    if (this.contactForm.invalid || this.senderMessageFormState() === 'submitting') {
      return;
    }

    this.senderMessageFormState.set('submitting');
    const payload: MessageLetsTalkDTO = this.contactForm.value;

    this.apiService.sendMessage(payload).subscribe({
      next: () => {
        this.senderMessageFormState.set('success');
      },
      error: (err: unknown) => {
        console.error('[LETS_TALK_SUBMIT_ERROR]', err);
        this.senderMessageFormState.set('error');
      },
    });
  }

  resetError(): void {
    this.senderMessageFormState.set('editing');
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.contactForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }
}
