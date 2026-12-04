import { HttpClient } from '@angular/common/http';
import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { appConfig } from 'src/app/app-config';
import { CartcalculationService } from 'src/app/services/cartcalculation.service';
import { DataPassingService } from 'src/app/services/data-passing.service';
import { LocalService } from 'src/app/services/local.service';
import { MainService } from 'src/app/services/main.service';
interface OTPCredentialRequestOptions extends CredentialRequestOptions {
  otp?: {
    transport: string[];
  };
}

@Component({
  selector: 'app-verification',
  templateUrl: './verification.component.html',
  styleUrls: ['./verification.component.css']
})
export class VerificationComponent implements OnInit {

  cartData: any = [];
  cartItem: any = [];
  appConfig = appConfig;
  counter = 0;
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
    },
    //  inputClass: 'otp-input'
  };
  store: any;
  pos_header_message_color: any;
  phone: any;
  country_code: any;
  otpValue: string = '';

  constructor(public cartService: CartcalculationService, public dataService: DataPassingService, public toastr: ToastrService,
    public localService: LocalService, public mainService: MainService, public route: ActivatedRoute, public http: HttpClient,
    private spinner: NgxSpinnerService,
    public router: Router, private elementRef: ElementRef) {
    this.phone = localStorage.getItem('phone');
    this.country_code = localStorage.getItem('country_code')

    var s21 = document.createElement("script");
    s21.type = "text/javascript";
    s21.src = "assets/js/osahan.js";
    this.pos_header_message_color = localStorage.getItem('pos_header_message_color');
    this.elementRef.nativeElement.appendChild(s21);

  }

  ngOnInit(): void {
  }

  onOtpChange(otp) {
    this.user.otp = otp;
  }

  verifyOTP() {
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
    data.append('phone', localStorage.getItem('phone'));
    data.append('otp', this.user.otp)
    data.append('store_id', localStorage.getItem('store_id'))
    data.append('device_type', device_type)
    data.append('country_code', localStorage.getItem('country_code'))
    data.append('device_token', JSON.parse(localStorage.getItem('fcm_token')));
    this.mainService.verifyOTPForCustomer(data)
      .subscribe(
        res => {
          if (res.status == 1) {
            this.toastr.success(res.message);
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
            this.router.navigate(['/restaurant'])
          }
          else {
            this.toastr.error(res.message);
          }
        },
        err => {
          console.log(err)
        })
  }

  // ngAfterViewInit() {
  //   if ('OTPCredential' in window) {
  //     const ac = new AbortController();
  //     const options: OTPCredentialRequestOptions = {
  //       otp: { transport: ['sms'] },
  //       signal: ac.signal
  //     };
  //     navigator.credentials.get(options)
  //       .then((otp: any) => {
  //         if (otp && otp.code) {
  //           this.autoFillOtp(otp.code);
  //         }
  //       })
  //       .catch(err => {
  //         console.error('OTP Error:', err);
  //       });
  //   }
  // }

  // autoFillOtp(otp: string) {
  //   const otpInputElements = document.querySelectorAll('.otp-input');
  //   otp.split('').forEach((char, index) => {
  //     if (otpInputElements[index]) {
  //       (otpInputElements[index] as HTMLInputElement).value = char;
  //     }
  //   });
  // }
  
}
