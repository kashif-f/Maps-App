import { SharedModule } from './../../shared/shared.module';
import { adminRoutes } from './admin.routing';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardComponent } from './dashboard/dashboard.component';
import { RouterModule } from '@angular/router';



@NgModule({
  declarations: [
    DashboardComponent
  ],
  imports: [
    RouterModule.forChild(adminRoutes),
    CommonModule,
    SharedModule
  ]
})
export class AdminModule { }
