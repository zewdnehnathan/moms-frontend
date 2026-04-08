import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { SubmitReconnaissanceApplicationUseCase } from '@application/features/reconnaissance/submit-reconnaissance-application.use-case';

@Component({
  selector: 'app-reconnaissance-application-page',
  imports: [ReactiveFormsModule],
  templateUrl: './reconnaissance-application.page.html',
  styleUrl: './reconnaissance-application.page.scss',
})
export class ReconnaissanceApplicationPage {
  private readonly fb = inject(FormBuilder);
  private readonly submitApplication = inject(SubmitReconnaissanceApplicationUseCase);

  readonly submitting = signal(false);
  readonly submitError = signal<string | null>(null);
  readonly submitSuccessId = signal<string | null>(null);

  readonly form = this.fb.group({
    applicantName: ['', [Validators.required, Validators.maxLength(200)]],
    companyName: ['', [Validators.required, Validators.maxLength(200)]],
    email: ['', [Validators.required, Validators.email]],
    targetRegion: ['', [Validators.required, Validators.maxLength(300)]],
    proposedAreaHectares: [null as number | null, [Validators.required, Validators.min(0.01)]],
    mineralInterest: ['', [Validators.required, Validators.maxLength(500)]],
  });

  onSubmit(): void {
    this.submitError.set(null);
    this.submitSuccessId.set(null);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const v = this.form.getRawValue();
    const ha = v.proposedAreaHectares;
    if (
      v.applicantName == null ||
      v.companyName == null ||
      v.email == null ||
      v.targetRegion == null ||
      v.mineralInterest == null ||
      ha == null
    ) {
      return;
    }
    this.submitting.set(true);
    this.submitApplication
      .execute({
        applicantName: v.applicantName,
        companyName: v.companyName,
        email: v.email,
        targetRegion: v.targetRegion,
        proposedAreaHectares: Number(ha),
        mineralInterest: v.mineralInterest,
      })
      .subscribe({
        next: (created) => {
          this.submitting.set(false);
          this.submitSuccessId.set(created.id);
          this.form.reset();
        },
        error: (err: Error) => {
          this.submitting.set(false);
          this.submitError.set(err.message ?? 'Submission failed.');
        },
      });
  }
}
