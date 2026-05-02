import { Component, inject, signal } from '@angular/core';
import { RouterOutlet, RouterLinkWithHref, RouterLink, RouterLinkActive } from '@angular/router';
import { BreadcrumbsService } from './breadcrumbs.service';
import { LocalStorageService } from './local-storage.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  workoutIdChanged(event: Event) {
    this.localStorage.workoutId.set((event.target as HTMLInputElement).value ?? "")
  }
  protected readonly title = signal('workoutList');
  public breadcrumbService = inject(BreadcrumbsService);
  public localStorage = inject(LocalStorageService);
}
