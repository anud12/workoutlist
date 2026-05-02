import { effect, Injectable, signal, WritableSignal } from '@angular/core';
import { v4 } from 'uuid';



export type ActivityDto = {
  id: string,
  name: string,
}


@Injectable({
  providedIn: 'root',
})
export class LocalStorageService {
  public activityList = signal<ActivityDto[]>(JSON.parse(localStorage.getItem("activityList") ?? "[]"));

  public workoutId = signal<string>(JSON.parse(localStorage.getItem("workoutId") ?? `"${v4()}"`))

  constructor() {


    effect(() => {
      const list = this.activityList();
      console.log("list changed to", list);
      localStorage.setItem("activityList", JSON.stringify(list))
    })

    effect(() => {

      const workoutId = this.workoutId();
      console.log("workoutId changed to", workoutId);
      localStorage.setItem("workoutId", JSON.stringify(workoutId))
    })

  }
}
