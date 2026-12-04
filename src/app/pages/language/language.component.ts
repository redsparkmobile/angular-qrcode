import { Component, Inject, OnInit, HostBinding } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { MainService } from 'src/app/services/main.service';
import { DOCUMENT } from '@angular/common';
import { NgxSpinnerService } from 'ngx-spinner';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-language',
  templateUrl: './language.component.html',
  styleUrls: ['./language.component.css']
})
export class LanguageComponent implements OnInit {

  pos_header_message_color: any;
  langFlag: boolean = false;
  languagedata: any = {};
  @HostBinding("style.--my-color") color: string = '';
  store_details: any = {};

  constructor(
    public mainService: MainService,
    private toastr: ToastrService,
    private spinner: NgxSpinnerService,
    public translate: TranslateService,
    @Inject(DOCUMENT) private document: Document
  ) {
    this.pos_header_message_color = localStorage.getItem('pos_header_message_color')
    this.store_details = JSON.parse(localStorage.getItem('store_detail'))
  }

  ngOnInit(): void {
    this.languagedata.type = localStorage.getItem('languageType')
  }

  switchLang(lang) {
    if(lang == 0) {
      localStorage.setItem('language', this.store_details.primary_language_name)
      localStorage.setItem('languageType', '0')
      this.translate.use(this.store_details.primary_language_name);
      let htmlTagPrimary = this.document.getElementsByTagName('html')[0] as HTMLHtmlElement;
      if (this.store_details.primary_language_direction == 0) {
        htmlTagPrimary.dir = 'ltr';
      } else {
        htmlTagPrimary.dir = 'rtl';
      }
    }else {
      localStorage.setItem('language', this.store_details.secondary_language_name)
      localStorage.setItem('languageType', '1')
      this.translate.use(this.store_details.secondary_language_name);
      let htmlTagPrimary = this.document.getElementsByTagName('html')[0] as HTMLHtmlElement;
      if (this.store_details.secondary_language_direction == 0) {
        htmlTagPrimary.dir = 'ltr';
      } else {
        htmlTagPrimary.dir = 'rtl';
      }
    }
  }

}
