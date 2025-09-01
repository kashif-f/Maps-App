import { SharedModule } from './../../../shared/shared.module';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SignOutComponent } from './sign-out/sign-out.component';
import { authSignOutRoutes } from './auth-sign-out.routes';
import { RouterModule } from '@angular/router';



@NgModule({
  declarations: [
    SignOutComponent
  ],
  imports: [
    RouterModule.forChild(authSignOutRoutes),
    CommonModule,
    SharedModule
  ]
})
export class AuthSignOutModule { }
