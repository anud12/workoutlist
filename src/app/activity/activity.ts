import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BreadcrumbsService } from '../breadcrumbs.service';

@Component({
  selector: 'app-activity',
  imports: [RouterOutlet],
  templateUrl: './activity.html',
  styleUrl: './activity.css',
})
export class Activity {

  public breadcrumbService = inject(BreadcrumbsService);


  ngOnInit() {
    this.breadcrumbService.breadcrumbs.update(prev => [...prev, {
      name: "Activity",
      path: "/activity"
    }])
  }

  ngOnDestroy() {
    this.breadcrumbService.breadcrumbs.update(prev => prev.filter(e => e.name !== "Activity"))
  }
}
