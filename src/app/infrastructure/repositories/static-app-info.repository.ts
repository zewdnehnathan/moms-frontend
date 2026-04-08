import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { AppInfoRepository } from '@domain/repositories/app-info.repository';

/** Adapter: replace with HTTP-backed implementation when APIs exist. */
@Injectable()
export class StaticAppInfoRepository implements AppInfoRepository {
  getTitle(): Observable<string> {
    return of('Moms Frontend');
  }
}
