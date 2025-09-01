import { SharedModule } from './../../shared/shared.module';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HomeComponent } from './home/home.component';
import { publicRoutes } from './public.routing';
import { RouterModule } from '@angular/router';
import { AboutComponent } from './about/about.component';
import { BlogComponent } from './blog/blog.component';
import { ContactComponent } from './contact/contact.component';
import { FaqComponent } from './faq/faq.component';
import { InteractiveMapComponent } from './interactive-map/interactive-map.component';

@NgModule({
  declarations: [
    HomeComponent,
    AboutComponent,
    BlogComponent,
    ContactComponent,
    FaqComponent,
    InteractiveMapComponent
  ],
  imports: [
    RouterModule.forChild(publicRoutes),
    CommonModule,
    SharedModule
  ]
})
export class PublicModule { }
