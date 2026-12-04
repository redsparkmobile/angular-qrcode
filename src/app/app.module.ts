import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { BrowserModule, TransferState } from '@angular/platform-browser';
import { ToastrModule } from 'ngx-toastr';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { CartcalculationService } from './services/cartcalculation.service';
import { LocalService } from './services/local.service';
import { MainService } from './services/main.service';
import { MessagingService } from './services/messaging.service';
import { StorageService } from './services/storage.services';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClient, HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { environment } from '../environments/environment';
import { NgxSkeletonLoaderModule } from 'ngx-skeleton-loader';
import { LoadingBarRouterModule } from '@ngx-loading-bar/router';
import { LoadingBarHttpClientModule } from '@ngx-loading-bar/http-client';
import { NgOtpInputModule } from 'ng-otp-input';
import { NgxPaginationModule } from 'ngx-pagination';
import { NgSelectModule } from '@ng-select/ng-select';
import { NgxSpinnerModule } from "ngx-spinner";
import { AngularFireModule } from '@angular/fire';
import { AngularFireMessagingModule } from '@angular/fire/messaging';
import { AngularFireDatabaseModule } from '@angular/fire/database';
import { AngularFireAuthModule } from '@angular/fire/auth';
import { WindowRefService } from './services/window-ref.service';
import { AgmCoreModule } from '@agm/core';
import { AgmDirectionModule } from 'agm-direction';
import { StoreFilterPipe } from './pages/search/datafilterpipe';
import { CommonModule, LocationStrategy, PathLocationStrategy,DatePipe, DecimalPipe } from '@angular/common';
import { AuthGuard } from './guards';
// import {ConnectionServiceModule} from 'ngx-connection-service';
import { SlickCarouselModule } from 'ngx-slick-carousel';
import { Ng2SearchPipeModule } from 'ng2-search-filter';
import { TranslateModule, TranslateLoader, TranslateService, TranslateStore } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
export function createTranslateLoader(http: HttpClient) {
  return new TranslateHttpLoader(http, './assets/i18n/', '.json');
}


@NgModule({
  declarations: [
    AppComponent,
    
  ],
  imports: [
    BrowserModule,
    CommonModule,
    AppRoutingModule,
    ToastrModule.forRoot({
      positionClass: 'toast-top-center',
    }),
    FormsModule,
    ReactiveFormsModule,
    NgxSkeletonLoaderModule,
    LoadingBarHttpClientModule,
    LoadingBarRouterModule,
    BrowserAnimationsModule,
    HttpClientModule,
    NgOtpInputModule,
    NgxPaginationModule,
    NgSelectModule,
    NgxSpinnerModule,
    AngularFireDatabaseModule,
    AngularFireAuthModule,
    AngularFireMessagingModule,
    AngularFireModule.initializeApp(environment.firebase),
    AgmCoreModule.forRoot({
      apiKey: 'AIzaSyDIv72t_bUdlm2YKTY-C47HJ166HVKk5dU',
      // apiKey: 'AIzaSyDK_8fPB07DLQhW7ttLAuOffsQ0DO3yqs8',
      libraries: ['places']
    }),
    AgmDirectionModule,
    SlickCarouselModule,
    Ng2SearchPipeModule,
    TranslateModule.forChild({
      loader: {
        provide: TranslateLoader,
        useFactory: (createTranslateLoader),
        deps: [HttpClient]
      }

    }),
    // ConnectionServiceModule
  ],
  providers: [
    AuthGuard,
    MainService,
    MessagingService,
    TransferState,
    StorageService,
    LocalService,
    CartcalculationService,
    WindowRefService,
    TranslateService,
    TranslateStore,
    DatePipe,
    DecimalPipe,
    Location, {
      provide: LocationStrategy,
      useClass: PathLocationStrategy
    },
  ],
  bootstrap: [AppComponent]
})

export class AppModule { }
