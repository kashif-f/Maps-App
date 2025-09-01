import { Route } from "@angular/router";
import { SignOutComponent } from "./sign-out/sign-out.component";

export const authSignOutRoutes: Route[] = [
  {
      path     : '',
      component: SignOutComponent
  }
];
