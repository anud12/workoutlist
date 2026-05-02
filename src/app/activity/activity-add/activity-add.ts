import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { LocalStorageService } from '../../local-storage.service';
import {v4 as uuidv4} from "uuid";
import { Router } from '@angular/router';
import { BreadcrumbsService } from '../../breadcrumbs.service';

export type ActivityAddForm = {
  name: string
}

@Component({
  selector: 'app-activity-add',
  imports: [ReactiveFormsModule],
  templateUrl: './activity-add.html',
  styleUrl: './activity-add.css',
})
export class ActivityAdd {

  service = inject(LocalStorageService)
  router = inject(Router)

  breadcrumbsService = inject(BreadcrumbsService)

  form = new FormGroup({
    name: new FormControl<string | undefined>(undefined)
  })


  submit() {
    this.service.activityList.update(prev => [
      ...prev,
      {
        id: uuidv4(),
        name: this.form.value.name ?? "not set"
      }
    ])
    this.router.navigate(["/activity/list"])
  }

  ngOnInit() {
    this.breadcrumbsService.breadcrumbs.update(prev => [...prev, {
      name:"Add",
      path: "/activity/add"
    }])
  }

  ngOnDestroy() {
    this.breadcrumbsService.breadcrumbs.update(prev => prev.filter(e => e.path !== "/activity/add"))
  }
}
