import { DashboardComponent } from './dashboard/dashboard.component';
import { Route } from "@angular/router";

export const adminRoutes: Route[] = [
  {
      path     : '',
      component: DashboardComponent
  }
];
