import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SearchRoutingModule } from './search-routing.module';
import { SearchComponent } from './search.component';
import { StoreFilterPipe } from './datafilterpipe';
import { LayoutModule } from 'src/app/layout/layout.module';
import { FormsModule } from '@angular/forms';
import { NgxSkeletonLoaderModule } from 'ngx-skeleton-loader';


@NgModule({
  declarations: [
    SearchComponent,
    StoreFilterPipe
  ],
  imports: [
    CommonModule,
    SearchRoutingModule,
    LayoutModule,
    FormsModule,
    NgxSkeletonLoaderModule
  ]
})
export class SearchModule { }
