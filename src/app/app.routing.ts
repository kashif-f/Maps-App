import { ModernComponent } from './layout/modern/modern.component';
import { ClassyComponent } from './layout/classy/classy.component';
import { EmptyComponent } from './layout/empty/empty.component';
import { Route } from '@angular/router';
import { AuthGuard } from './auth/auth.guard';

export const appRoutes: Route[] = [

  // Redirect empty path to '/example'
  { path: '', pathMatch: 'full', redirectTo: 'public' },

  // Redirect signed in user to the '/example'
  //
  // After the user signs in, the sign in page will redirect the user to the 'signed-in-redirect'
  // path. Below is another redirection for that path to redirect the user to the desired
  // location. This is a small convenience to keep all main routes together here on this file.
  { path: 'signed-in-redirect', pathMatch: 'full', redirectTo: 'admin' },

  // Auth routes for guests
  {
    path: '',
    component: EmptyComponent,
    children: [
      { path: 'sign-in', loadChildren: () => import('./modules/auth/auth-sign-in/auth-sign-in.module').then(m => m.AuthSignInModule) }
    ]
  },
  // Auth route for Public
  {
    path: '',
    component: ModernComponent,
    children: [
      { path: 'public', loadChildren: () => import('./modules/public/public.module').then(m => m.PublicModule) },
    ]
  },

  // Auth routes for authenticated users
  {
    path: '',
    canActivate: [AuthGuard],
    canActivateChild: [AuthGuard],
    component: EmptyComponent,
    children: [
      { path: 'sign-out', loadChildren: () => import('./modules/auth/auth-sign-out/auth-sign-out.module').then(m => m.AuthSignOutModule) }
    ]
  },

  // Admin routes
  {
    path: '',
    canActivate: [AuthGuard],
    canActivateChild: [AuthGuard],
    component: ClassyComponent,
    children: [
      { path: 'admin', loadChildren: () => import('./modules/admin/admin.module').then(m => m.AdminModule) },
    ]
  }
];
