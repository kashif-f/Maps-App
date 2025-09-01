import { SharedModule } from './../../../shared/shared.module';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SignInComponent } from './sign-in/sign-in.component';
import { authSignInRoutes } from './auth-sign-in.routes';
import { RouterModule } from '@angular/router';



@NgModule({
  declarations: [
    SignInComponent
  ],
  imports: [
    RouterModule.forChild(authSignInRoutes),
    CommonModule,
    SharedModule
  ]
})
export class AuthSignInModule { }
