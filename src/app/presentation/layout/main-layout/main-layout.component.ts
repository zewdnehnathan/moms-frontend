import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import {
  MOMS_MENU_GROUPS,
  menuSlugForRouterPath,
  type MomsMenuGroup,
} from '@presentation/config/moms-menu.registry';

@Component({
  selector: 'app-main-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './main-layout.component.html',
  styleUrl: './main-layout.component.scss',
})
export class MainLayoutComponent {
  private readonly router = inject(Router);
  readonly menuGroups = MOMS_MENU_GROUPS;

  groupIsActive(group: MomsMenuGroup): boolean {
    const slug = menuSlugForRouterPath(this.router.url);
    return slug !== null && group.items.some((i) => i.slug === slug);
  }
}
