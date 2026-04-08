import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { delay, map } from 'rxjs/operators';
import type {
  ReconnaissanceApplication,
  ReconnaissanceApplicationDraft,
} from '@domain/entities/reconnaissance/reconnaissance-license.model';
import type { ReconnaissanceLicenseRepository } from '@domain/repositories/reconnaissance/reconnaissance-license.repository';

/**
 * In-memory stand-in for a real HTTP API. Swap for an implementation that uses
 * `HttpClient` against your backend while keeping the same `ReconnaissanceLicenseRepository` port.
 */
@Injectable()
export class DummyReconnaissanceLicenseRepository implements ReconnaissanceLicenseRepository {
  private applications: ReconnaissanceApplication[] = [
    {
      id: 'rec-seed-1',
      applicantName: 'Tigist Haile',
      companyName: 'Rift Valley Geoservices',
      email: 'ops@riftvalley.et',
      targetRegion: 'Afar — Zone 3',
      proposedAreaHectares: 85,
      mineralInterest: 'Industrial minerals',
      status: 'submitted',
      submittedAt: new Date(Date.now() - 86400000).toISOString(),
      reviewedAt: null,
      reviewerNote: null,
    },
  ];

  private readonly latencyMs = 350;

  submit(draft: ReconnaissanceApplicationDraft): Observable<ReconnaissanceApplication> {
    const row: ReconnaissanceApplication = {
      id: `rec-${crypto.randomUUID()}`,
      ...draft,
      status: 'submitted',
      submittedAt: new Date().toISOString(),
      reviewedAt: null,
      reviewerNote: null,
    };
    this.applications = [row, ...this.applications];
    return of(row).pipe(delay(this.latencyMs));
  }

  listPending(): Observable<ReconnaissanceApplication[]> {
    return of(this.applications).pipe(
      map((rows) =>
        rows.filter((r) => r.status === 'submitted' || r.status === 'under_review')
      ),
      delay(this.latencyMs)
    );
  }

  approve(id: string, note?: string): Observable<ReconnaissanceApplication> {
    return this.mutate(id, 'approved', note ?? null);
  }

  reject(id: string, note: string): Observable<ReconnaissanceApplication> {
    if (!note.trim()) {
      return throwError(() => new Error('Rejection requires a note.'));
    }
    return this.mutate(id, 'rejected', note);
  }

  private mutate(
    id: string,
    status: 'approved' | 'rejected',
    reviewerNote: string | null
  ): Observable<ReconnaissanceApplication> {
    const idx = this.applications.findIndex((r) => r.id === id);
    if (idx === -1) {
      return throwError(() => new Error('Application not found.'));
    }
    const current = this.applications[idx];
    if (current.status !== 'submitted' && current.status !== 'under_review') {
      return throwError(() => new Error('Application is not awaiting decision.'));
    }
    const updated: ReconnaissanceApplication = {
      ...current,
      status,
      reviewedAt: new Date().toISOString(),
      reviewerNote,
    };
    this.applications = [...this.applications.slice(0, idx), updated, ...this.applications.slice(idx + 1)];
    return of(updated).pipe(delay(this.latencyMs));
  }
}
