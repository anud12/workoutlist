import { Component, inject } from '@angular/core';
import { LocalStorageService } from '../../local-storage.service';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-activity-list',
  imports: [RouterLink],
  templateUrl: './activity-list.html',
  styleUrl: './activity-list.css',
})
export class ActivityList {

  public activityService = inject(LocalStorageService)
  
}
