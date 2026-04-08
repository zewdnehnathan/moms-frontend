import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./presentation/layout/main-layout/main-layout.component').then(
        (m) => m.MainLayoutComponent
      ),
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./presentation/pages/home/home.page').then((m) => m.HomePageComponent),
      },
      {
        path: 'reconnaissance/application',
        loadComponent: () =>
          import('./presentation/pages/reconnaissance/reconnaissance-application.page').then(
            (m) => m.ReconnaissanceApplicationPage
          ),
      },
      {
        path: 'reconnaissance/approval',
        loadComponent: () =>
          import('./presentation/pages/reconnaissance/reconnaissance-approval.page').then(
            (m) => m.ReconnaissanceApprovalPage
          ),
      },
      {
        path: 'ops/:refSlug',
        loadComponent: () =>
          import('./presentation/pages/moms-placeholder/moms-placeholder.page').then(
            (m) => m.MomsPlaceholderPage
          ),
      },
    ],
  },
];
