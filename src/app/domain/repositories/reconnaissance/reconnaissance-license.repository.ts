import { InjectionToken } from '@angular/core';
import { Observable } from 'rxjs';
import type {
  ReconnaissanceApplication,
  ReconnaissanceApplicationDraft,
} from '@domain/entities/reconnaissance/reconnaissance-license.model';

export interface ReconnaissanceLicenseRepository {
  submit(draft: ReconnaissanceApplicationDraft): Observable<ReconnaissanceApplication>;
  listPending(): Observable<ReconnaissanceApplication[]>;
  approve(id: string, note?: string): Observable<ReconnaissanceApplication>;
  reject(id: string, note: string): Observable<ReconnaissanceApplication>;
}

export const RECONNAISSANCE_LICENSE_REPOSITORY =
  new InjectionToken<ReconnaissanceLicenseRepository>('ReconnaissanceLicenseRepository');
