import { Provider } from '@angular/core';
import { APP_INFO_REPOSITORY } from '@domain/repositories/app-info.repository';
import { RECONNAISSANCE_LICENSE_REPOSITORY } from '@domain/repositories/reconnaissance/reconnaissance-license.repository';
import { DummyReconnaissanceLicenseRepository } from '@infrastructure/repositories/reconnaissance/dummy-reconnaissance-license.repository';
import { StaticAppInfoRepository } from '@infrastructure/repositories/static-app-info.repository';

/** Bind domain ports to concrete infrastructure implementations. */
export const infrastructureProviders: Provider[] = [
  { provide: APP_INFO_REPOSITORY, useClass: StaticAppInfoRepository },
  {
    provide: RECONNAISSANCE_LICENSE_REPOSITORY,
    useClass: DummyReconnaissanceLicenseRepository,
  },
];
