import { InjectionToken } from '@angular/core';
import { Observable } from 'rxjs';

/** Contract for app-level metadata. Domain defines ports; infrastructure implements adapters. */
export interface AppInfoRepository {
  getTitle(): Observable<string>;
}

export const APP_INFO_REPOSITORY = new InjectionToken<AppInfoRepository>('AppInfoRepository');
