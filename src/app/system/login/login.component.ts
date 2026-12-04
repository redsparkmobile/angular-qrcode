import { HttpClient } from '@angular/common/http';
import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { AngularFireMessaging } from '@angular/fire/messaging';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { appConfig } from 'src/app/app-config';
import { CartcalculationService } from 'src/app/services/cartcalculation.service';
import { DataPassingService } from 'src/app/services/data-passing.service';
import { LocalService } from 'src/app/services/local.service';
import { MainService } from 'src/app/services/main.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {

  cartData: any = [];
  cartItem: any = [];
  appConfig = appConfig;
  counter = 0;
  storelogo: any;
  localCartItem: any = [];
  currency_symbol: any;
  subTotal: any;
  token: any;
  tokenFlag: boolean = false;
  userData: any;
  user: any = {}
  loginDesign: boolean = false;
  otpdesign: boolean = false;
  qrCodeFlag: boolean = false;
  profileData: any = {};
  restLogo: any;
  restName: any;
  restPhone: any;
  restdataObj: any = {}
  miniappFlag: boolean = false;
  @ViewChild('loginModal') public prizeModal: ElementRef;
  clientId = 'merchant-redspark-uat';
  storeDetailData: any = {}
  pos_header_message_color: any;
  countryLogo: any;
  selectedCityName = 'Vilnius';
  mId = 'MiniAp56300661423610';
  ajax_url = 'https://limerr.co/paytmlibrary/paytm_token.php'
  config = {
    allowNumbersOnly: true,
    length: 6,
    isPasswordInput: false,
    disableAutoFocus: false,
    placeholder: '',
    inputStyles: {
      'width': '40px',
      'height': '40px'
    }
  };
  store: any;
  country_code: any;
  countryList: any = [];
  countryData: any = [];
  decodeData: any = {};
  fcmtoken:any;
  
  constructor(
    public cartService: CartcalculationService,
    public dataService: DataPassingService,
    public toastr: ToastrService,
    public localService: LocalService,
    public mainService: MainService,
    public route: ActivatedRoute,
    public http: HttpClient,
    private spinner: NgxSpinnerService,
    public router: Router,
    private elementRef: ElementRef,
    private angularFireMessaging: AngularFireMessaging
  ) {
    var s21 = document.createElement("script");
    s21.type = "text/javascript";
    s21.src = "assets/js/osahan.js";
    this.storeDetailData = JSON.parse(localStorage.getItem('store_detail'))
    var decodeData = JSON.parse(localStorage.getItem('decodeStoreData'))
    if (decodeData.type == 2) {
      this.storelogo = localStorage.getItem('businessLogo')
    } else {
      this.storelogo = localStorage.getItem('storeLogo')
    }
    this.elementRef.nativeElement.appendChild(s21);
    this.country_code = localStorage.getItem('country_code');
    this.pos_header_message_color = localStorage.getItem('pos_header_message_color');
    if (this.storeDetailData) {
      this.user.country_code = this.storeDetailData.code
    }
    this.getCountryList();
  }

  ngOnInit(): void {
    this.requestPermission()
  }

  updateUrl(event) {
    if (localStorage.getItem('storeLogo')) {
      event.target.src = localStorage.getItem('storeLogo')
    }
  }

  checkOtpSend() {
    if (this.storeDetailData.is_otp_enabled == 0) {
      this.login();
    } else {
      this.sendOTP();
    }
  }

  login() {
    this.spinner.show()
    var device_type = "0";
    var tempData = localStorage.getItem('platform')
    if (tempData == 'web') {
      device_type = "0";
    } else if (tempData == 'android') {
      device_type = "2";
    } else {
      device_type = "1";
    }
    var data = new FormData();
    data.append('phone', this.user.phone);
    data.append('store_id', localStorage.getItem('store_id'))
    data.append('device_type', device_type)
    data.append('country_code', this.user.country_code)
    data.append('device_token', JSON.parse(localStorage.getItem('fcm_token')) ?? '');
    localStorage.setItem('country_code', this.user.country_code)
    localStorage.setItem('phone', this.user.phone)
    this.mainService.verifyOTPForCustomer(data)
      .subscribe(
        res => {
          if (res.status == 1) {
            this.spinner.hide()
            var userdata = res.data;
            var token = userdata.user_token;
            localStorage.setItem('user_token', JSON.stringify(token));
            this.localService.setJsonValue('user_token', token);
            this.localService.setJsonValue('userData', userdata);
            localStorage.setItem('userData', JSON.stringify(userdata));
            this.userData = this.localService.getJsonValue('userData');
            this.dataService.updateData(this.userData)
            this.tokenFlag = false;
            this.miniappFlag = false;
            this.toastr.success(res.message);
            this.router.navigate(['/restaurant'])
          }
          else {
            this.spinner.hide()
            this.toastr.error(res.message);
          }
        },
        err => {
          this.spinner.hide()
          console.log(err)
        })
  }

  sendOTP() {
    this.spinner.show()
    var device_type = "0";
    var tempData = localStorage.getItem('platform')
    if (tempData == 'web') {
      device_type = "0";
    } else if (tempData == 'android') {
      device_type = "2";
    } else {
      device_type = "1";
    }
    var data = new FormData();
    data.append('device_type', device_type)
    data.append('store_id', localStorage.getItem('store_id'))
    data.append('phone', this.user.phone)
    data.append('country_code', this.user.country_code)
    localStorage.setItem('phone', this.user.phone)
    localStorage.setItem('country_code', this.user.country_code)
    this.mainService.sendOTPForCustomer(data)
      .subscribe(
        res => {
          if (res.status == 1) {
            this.spinner.hide()
            this.otpdesign = true;
            this.router.navigate(['/verification'])
            this.toastr.success("OTP send to " + this.user.phone)
          } else {
            this.spinner.hide()
          }
        },
        err => {
          this.spinner.hide()
          console.log(err)
        })
  }

  getCountryList() {
    var countryList = JSON.parse(localStorage.getItem('countryList'))
    if (countryList) {
      this.countryList = JSON.parse(localStorage.getItem('countryList'))
      var ins = []
      for (var i = 0; i < this.countryList.length; i++) {
        var str = { label: this.countryList[i].country_code, value: this.countryList[i].id, image: this.countryList[i].image };
        ins.push(str);
      }
      this.countryData = ins;
    }
  }

  requestPermission() {
    this.angularFireMessaging.requestToken.subscribe(
      (token) => {
        localStorage.setItem('fcm_token', JSON.stringify(token));
        this.fcmtoken = token
        console.log('fcmtoken',this.fcmtoken);
      },
      (err) => {
        console.error('Unable to get permission to notify.', err);
      }
    );
  } 

}
