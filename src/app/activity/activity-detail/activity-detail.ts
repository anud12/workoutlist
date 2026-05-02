import { NgTemplateOutlet } from '@angular/common';
import { Component, inject, signal, TemplateRef, viewChild } from '@angular/core';
import { ActivatedRoute, ɵEmptyOutletComponent } from '@angular/router';
import { BreadcrumbsService } from '../../breadcrumbs.service';


@Component({
  selector: 'app-activity-detail',
  templateUrl: './activity-detail.html',
  imports: [NgTemplateOutlet],
  styleUrl: './activity-detail.css',
})
export class ActivityDetail {

  public route = inject(ActivatedRoute)
  public showChild = signal(false)
  document: any;

  public breadcrumbsService = inject(BreadcrumbsService)

  public template = viewChild('myFragment')

  public createActivity() {
    
    this.showChild.update(prev => !prev);
  }

  public ngOnInit() {
    this.breadcrumbsService.breadcrumbs.update((prev) => [...prev, {
      name:`Details: ${this.route.snapshot.params['id'] ?? ''}`,
      path: `/activity/${this.route.snapshot.params['id'] ?? ''}`
    }])
  }

  public ngOnDestroy() {
    this.breadcrumbsService.breadcrumbs.update((prev) => prev.filter(e => e.path !== `/activity/${this.route.snapshot.params['id'] ?? ''}`))
  }
}
