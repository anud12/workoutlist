import { Injectable, signal } from '@angular/core';


export type Breadcrumb = {
  name:string,
  path:string,
}

@Injectable({
  providedIn: 'root',
})
export class BreadcrumbsService {
  public breadcrumbs = signal<Breadcrumb[]>([])
}
