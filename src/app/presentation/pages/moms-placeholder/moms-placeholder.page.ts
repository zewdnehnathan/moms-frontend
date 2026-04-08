import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { getMomsMenuItemBySlug } from '@presentation/config/moms-menu.registry';

@Component({
  selector: 'app-moms-placeholder-page',
  imports: [RouterLink],
  templateUrl: './moms-placeholder.page.html',
  styleUrl: './moms-placeholder.page.scss',
})
export class MomsPlaceholderPage {
  private readonly route = inject(ActivatedRoute);
  private readonly slug = toSignal(this.route.paramMap.pipe(map((p) => p.get('refSlug'))), {
    initialValue: null,
  });

  readonly entry = computed(() => getMomsMenuItemBySlug(this.slug()));
}
