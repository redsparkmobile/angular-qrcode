import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { FailedRoutingModule } from './failed-routing.module';
import { FailedComponent } from './failed.component';
import { LayoutModule } from 'src/app/layout/layout.module';
import { HttpClient } from '@angular/common/http';
import { TranslateModule, TranslateLoader, TranslateService, TranslateStore } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
export function createTranslateLoader(http: HttpClient) {
  return new TranslateHttpLoader(http, './assets/i18n/', '.json');
}

@NgModule({
  declarations: [
    FailedComponent
  ],
  imports: [
    CommonModule,
    FailedRoutingModule,
    LayoutModule,
    TranslateModule.forChild({
      loader: {
                provide: TranslateLoader,
                useFactory: (createTranslateLoader),
                deps: [HttpClient]
              }

  }),
  ]
})
export class FailedModule { }
