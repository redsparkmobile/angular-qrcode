import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';

import { RestaurantRoutingModule } from './restaurant-routing.module';
import { RestaurantComponent } from './restaurant.component';
import { LayoutModule } from 'src/app/layout/layout.module';
import { CartComponent } from 'src/app/component/cart/cart.component';
import { ComponentModule } from 'src/app/component/component.module';
import { NgxSkeletonLoaderModule } from 'ngx-skeleton-loader';
import { NgxSpinnerModule } from 'ngx-spinner';
import { SlickCarouselModule } from 'ngx-slick-carousel';
import { Ng2SearchPipeModule } from 'ng2-search-filter';
import { SearchFilterPipe } from './search-filter.pipe';
import { ModalModule } from 'ngx-bootstrap/modal';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
// import { NgxCollapseModule } from 'ngx-collapse';
import { CollapseModule } from 'ngx-bootstrap/collapse';
import { HttpClient } from '@angular/common/http';
import { TranslateModule, TranslateLoader, TranslateService, TranslateStore } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { NgSelectModule } from '@ng-select/ng-select';

export function createTranslateLoader(http: HttpClient) {
  return new TranslateHttpLoader(http, './assets/i18n/', '.json');
}
// import { SpecialistFilterPipe } from './restaurant';

@NgModule({
  declarations: [
    RestaurantComponent,
    SearchFilterPipe,
    
    // CartComponent
    // SpecialistFilterPipe
  ],
  imports: [
    CommonModule,
    RestaurantRoutingModule,
    LayoutModule,
    ComponentModule,
    NgxSkeletonLoaderModule,
    NgxSpinnerModule,
    SlickCarouselModule,
    Ng2SearchPipeModule,
    ModalModule.forRoot(),
    FormsModule, ReactiveFormsModule,
    NgSelectModule,
    CollapseModule.forRoot(),
    TranslateModule.forChild({
      loader: {
                provide: TranslateLoader,
                useFactory: (createTranslateLoader),
                deps: [HttpClient]
              }

  }),
    // NgxCollapseModule
  ],
  schemas: [
    NO_ERRORS_SCHEMA
  ]
})
export class RestaurantModule { }
