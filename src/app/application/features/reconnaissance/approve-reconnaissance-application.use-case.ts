import { Inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import type { ReconnaissanceApplication } from '@domain/entities/reconnaissance/reconnaissance-license.model';
import {
  RECONNAISSANCE_LICENSE_REPOSITORY,
  type ReconnaissanceLicenseRepository,
} from '@domain/repositories/reconnaissance/reconnaissance-license.repository';

@Injectable({ providedIn: 'root' })
export class ApproveReconnaissanceApplicationUseCase {
  constructor(
    @Inject(RECONNAISSANCE_LICENSE_REPOSITORY)
    private readonly repo: ReconnaissanceLicenseRepository
  ) {}

  execute(id: string, note?: string): Observable<ReconnaissanceApplication> {
    return this.repo.approve(id, note);
  }
}
