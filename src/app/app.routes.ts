import { Routes } from '@angular/router';
import { Home } from './home/home';
import { ActivityDetail } from './activity/activity-detail/activity-detail';
import { ActivityAdd } from './activity/activity-add/activity-add';
import { Activity } from './activity/activity';
import { NotFound } from './not-found/not-found';
import { ActivityList } from './activity/activity-list/activity-list';

export const routes: Routes = [
    {
        path: "",
        component: Home
    },
    {
        path: "activity",
        component: Activity,
        children: [
            {
                path: "",
                component: ActivityList,
            },
            {
                path: "add",
                component: ActivityAdd,
            },
            {
                path: ":id",
                component: ActivityDetail
            }
        ]
    },
    {
        path: "*",
        component: NotFound
    }


];
