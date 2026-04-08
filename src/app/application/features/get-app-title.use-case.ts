import { Inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import {
  APP_INFO_REPOSITORY,
  AppInfoRepository,
} from '@domain/repositories/app-info.repository';

/** Application service: orchestrates domain ports for a single user goal. */
@Injectable({ providedIn: 'root' })
export class GetAppTitleUseCase {
  constructor(
    @Inject(APP_INFO_REPOSITORY) private readonly appInfo: AppInfoRepository
  ) {}

  execute(): Observable<string> {
    return this.appInfo.getTitle();
  }
}
