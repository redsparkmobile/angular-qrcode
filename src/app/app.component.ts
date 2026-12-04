import { Component, Inject } from '@angular/core';
import { SeoService } from './services/seo.service';
import { MainService } from './services/main.service';
import { TranslateService } from '@ngx-translate/core';
import { DOCUMENT } from '@angular/common';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {

  langFlag: boolean = false;
  private isProcessing: boolean = false;
  private queue: (() => Promise<any>)[] = [];

  constructor(
    private _seoService: SeoService,
    public mainService: MainService,
    public translate: TranslateService,
    private spinner: NgxSpinnerService,
    @Inject(DOCUMENT) private document: Document,
  ) {
    //this._seoService.set_mea();
    this.detectPlatform()
  }

  ngOnInit() {
    // this.detectBrowser()
    this.listenForMessages()
    let browserLang = localStorage.getItem('language');
    let htmlTag = this.document.getElementsByTagName('html')[0] as HTMLHtmlElement;
      this.translate.use(browserLang);
      if (browserLang == "arabic") {
        htmlTag.dir = 'rtl';
      } else {
        htmlTag.dir = 'ltr';
      }
  }

  // detectBrowser() {
  //   let userAgent = navigator.userAgent;
  //   let browserName;

  //   if (userAgent.match(/chrome|chromium|crios/i)) {
  //     browserName = "web";
  //     localStorage.setItem('platform', "web")
  //   } else if (userAgent.match(/firefox|fxios/i)) {
  //     browserName = "web";
  //     localStorage.setItem('platform', "web")
  //   } else if (userAgent.match(/safari/i)) {
  //     browserName = "web";
  //     localStorage.setItem('platform', "web")
  //   } else if (userAgent.match(/opr\//i)) {
  //     browserName = "web";
  //     localStorage.setItem('platform', "web")
  //   } else if (userAgent.match(/edg/i)) {
  //     browserName = "web";
  //     localStorage.setItem('platform', "web")
  //   } else if (userAgent.match(/android/i)) {
  //     browserName = "android";
  //     localStorage.setItem('platform', "android")
  //   } else if (userAgent.match(/iphone/i)) {
  //     browserName = "ios";
  //     localStorage.setItem('platform', "ios")
  //   } else {
  //     browserName = "Unknown";
  //   }


  // }

  detectPlatform() {
    const userAgent = window.navigator.userAgent;
    // Check for keywords in the User Agent string to identify the platform
    if (userAgent.match(/Android/i)) {
      localStorage.setItem('platform', "android")
    } else if (userAgent.match(/iPhone|iPad|iPod/i)) {
      localStorage.setItem('platform', "ios")
    } else if (userAgent.match(/Windows|Mac|Linux/i)) {
      localStorage.setItem('platform', "web")
    } else {
      // 'Unknown';
    }
  }

  listenForMessages() {
    if ('serviceWorker' in navigator && 'PushManager' in window) {
      navigator.serviceWorker.addEventListener('message', async (event) => {
        var notificationData = event.data
        await this.enqueue(async () => {
          await this.notificationget(notificationData);
        });
      })
    }
  }

  async notificationget(notificationData) {
    console.log('notificationData',notificationData);
  }

  async enqueue(fn: () => Promise<any>) {
    this.queue.push(fn);
    if (!this.isProcessing) {
      await this.processQueue();
    }
  }

  private async processQueue() {
    this.isProcessing = true;
    while (this.queue.length > 0) {
      const fn = this.queue[0];
      try {
        const result = await fn();
      } catch (error) {
        console.error(error); // Handle the error as needed
      }
      this.queue.shift();
    }
    this.isProcessing = false;
  }

}
