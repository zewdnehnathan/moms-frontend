import { DatePipe } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ApproveReconnaissanceApplicationUseCase } from '@application/features/reconnaissance/approve-reconnaissance-application.use-case';
import { ListPendingReconnaissanceApplicationsUseCase } from '@application/features/reconnaissance/list-pending-reconnaissance-applications.use-case';
import { RejectReconnaissanceApplicationUseCase } from '@application/features/reconnaissance/reject-reconnaissance-application.use-case';
import type { ReconnaissanceApplication } from '@domain/entities/reconnaissance/reconnaissance-license.model';

@Component({
  selector: 'app-reconnaissance-approval-page',
  imports: [DatePipe, FormsModule],
  templateUrl: './reconnaissance-approval.page.html',
  styleUrl: './reconnaissance-approval.page.scss',
})
export class ReconnaissanceApprovalPage implements OnInit {
  private readonly listPending = inject(ListPendingReconnaissanceApplicationsUseCase);
  private readonly approveApplication = inject(ApproveReconnaissanceApplicationUseCase);
  private readonly rejectApplication = inject(RejectReconnaissanceApplicationUseCase);

  readonly rows = signal<ReconnaissanceApplication[]>([]);
  readonly loading = signal(false);
  readonly listError = signal<string | null>(null);
  readonly actionError = signal<string | null>(null);
  readonly actingId = signal<string | null>(null);

  /** Row for which reject note is being edited */
  readonly rejectForId = signal<string | null>(null);
  readonly rejectNote = signal('');

  ngOnInit(): void {
    this.refresh();
  }

  refresh(): void {
    this.listError.set(null);
    this.loading.set(true);
    this.listPending.execute().subscribe({
      next: (list) => {
        this.rows.set(list);
        this.loading.set(false);
      },
      error: (err: Error) => {
        this.loading.set(false);
        this.listError.set(err.message ?? 'Could not load applications.');
      },
    });
  }

  approve(row: ReconnaissanceApplication): void {
    this.actionError.set(null);
    this.actingId.set(row.id);
    this.approveApplication.execute(row.id).subscribe({
      next: () => {
        this.actingId.set(null);
        this.refresh();
      },
      error: (err: Error) => {
        this.actingId.set(null);
        this.actionError.set(err.message ?? 'Approval failed.');
      },
    });
  }

  openReject(row: ReconnaissanceApplication): void {
    this.actionError.set(null);
    this.rejectForId.set(row.id);
    this.rejectNote.set('');
  }

  cancelReject(): void {
    this.rejectForId.set(null);
    this.rejectNote.set('');
  }

  confirmReject(): void {
    const id = this.rejectForId();
    const note = this.rejectNote().trim();
    if (!id || !note) {
      this.actionError.set('A rejection reason is required.');
      return;
    }
    this.actionError.set(null);
    this.actingId.set(id);
    this.rejectApplication.execute(id, note).subscribe({
      next: () => {
        this.actingId.set(null);
        this.rejectForId.set(null);
        this.rejectNote.set('');
        this.refresh();
      },
      error: (err: Error) => {
        this.actingId.set(null);
        this.actionError.set(err.message ?? 'Rejection failed.');
      },
    });
  }
}
