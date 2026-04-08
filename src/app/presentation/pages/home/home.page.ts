import { AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { GetAppTitleUseCase } from '@application/features/get-app-title.use-case';

@Component({
  selector: 'app-home-page',
  imports: [AsyncPipe],
  templateUrl: './home.page.html',
  styleUrl: './home.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomePageComponent {
  private readonly getAppTitle = inject(GetAppTitleUseCase);
  readonly title$ = this.getAppTitle.execute();
}
