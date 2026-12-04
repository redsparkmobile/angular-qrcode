import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LanguageRoutingModule } from './language-routing.module';
import { LanguageComponent } from './language.component';
import { LayoutModule } from 'src/app/layout/layout.module';
import { NgxSkeletonLoaderModule } from 'ngx-skeleton-loader';
import { HttpClient } from '@angular/common/http';
import { TranslateModule, TranslateLoader, TranslateService, TranslateStore } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { CapitalizeFirstLetterPipe } from './capitalize-first-letter.pipe';
export function createTranslateLoader(http: HttpClient) {
  return new TranslateHttpLoader(http, './assets/i18n/', '.json');
}

@NgModule({
  declarations: [
    LanguageComponent,
    CapitalizeFirstLetterPipe
  ],
  imports: [
    CommonModule,
    LanguageRoutingModule,
    FormsModule,
    LayoutModule,
    NgxSkeletonLoaderModule,
    TranslateModule.forChild({
      loader: {
                provide: TranslateLoader,
                useFactory: (createTranslateLoader),
                deps: [HttpClient]
              }

  }),
  ],
  schemas: [
    CUSTOM_ELEMENTS_SCHEMA
  ],
})
export class LanguageModule { }
