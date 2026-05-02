import { Component, inject, Signal } from '@angular/core';
import { ActivityList } from '../activity/activity-list/activity-list';
import { RouterOutlet, RouterLink, Router, RouterLinkActive, isActive } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

  router = inject(Router)



  isRoot(): Signal<boolean> {
    return isActive("/", this.router, {
      paths: "exact"
    })
  }
}
