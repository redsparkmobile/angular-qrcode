import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CheckoutRoutingModule } from './checkout-routing.module';
import { CheckoutComponent } from './checkout.component';
import { LayoutModule } from 'src/app/layout/layout.module';
import { ComponentModule } from 'src/app/component/component.module';
import { FormsModule } from '@angular/forms';
import { AgmDirectionModule } from 'agm-direction';
import { AgmCoreModule } from '@agm/core';
import { NgxSkeletonLoaderModule } from 'ngx-skeleton-loader';
import { NgxSpinnerModule } from 'ngx-spinner';
import { ToastrModule } from 'ngx-toastr';
import { GooglePlaceModule } from "ngx-google-places-autocomplete";
import { HttpClient } from '@angular/common/http';
import { TranslateModule, TranslateLoader, TranslateService, TranslateStore } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { NgSelectModule } from '@ng-select/ng-select';
export function createTranslateLoader(http: HttpClient) {
  return new TranslateHttpLoader(http, './assets/i18n/', '.json');
}


@NgModule({
  declarations: [
    CheckoutComponent
  ],
  imports: [
    CommonModule,
    CheckoutRoutingModule,
    LayoutModule,
    ComponentModule,
    FormsModule,
    AgmDirectionModule,
    NgxSkeletonLoaderModule,
    NgSelectModule,
    AgmCoreModule.forRoot({
      apiKey: 'AIzaSyDIv72t_bUdlm2YKTY-C47HJ166HVKk5dU',
      libraries: ['places']
    }),
    NgxSpinnerModule,
    ToastrModule.forRoot(),
    GooglePlaceModule,
    TranslateModule.forChild({
      loader: {
                provide: TranslateLoader,
                useFactory: (createTranslateLoader),
                deps: [HttpClient]
              }

  }),
  ]
})
export class CheckoutModule { }
