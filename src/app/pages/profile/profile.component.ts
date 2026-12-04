import { DOCUMENT } from '@angular/common';
import { Component, ElementRef, Inject, NgZone, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { DataPassingService } from 'src/app/services/data-passing.service';
import { LocalService } from 'src/app/services/local.service';
import { MainService } from 'src/app/services/main.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {


  loggedInUser: any;
  viewMode: any;
  restaurantData: any = {}
  reviewsList = [];
  orderList: any = [];
  addressList: any = [];
  defaultAddress: any;
  homebtn: boolean = true;
  workbtn: boolean = false;
  otherbtn: boolean = false;
  address_type: any = "Home";
  addressDetail: any = {};
  countryName: any = "";
  stateName: any = "";
  cityName: any = "";
  zipcode: any = "";
  locationName: any = "";
  address: string;
  latitude: any;
  longitude: any;
  zoom: number;
  profileData: any = {};
  contentLoad: boolean = false;
  edit: boolean = false;
  fileData: File = null;
  previewUrl: any = null;
  @ViewChild('search')
  public searchElementRef: ElementRef
  uploadFormImage: FormGroup;
  dataChange: Boolean = false;
  qrCodeFlag: Boolean = false;
  store: any;
  storeDetailData: any = {}
  cartLength: any;
  pos_header_message_color: any;
  loaded: Boolean = false;
  langFlag: boolean = false;
  user_token:any;
  currentYear: number = new Date().getFullYear();
  
  constructor(public localService: LocalService,
    private formBuilder: FormBuilder, public mainService: MainService, public dataService: DataPassingService,
    public router: Router,  @Inject(DOCUMENT) private document: Document,  public translate: TranslateService,
    private zone: NgZone,
    private elementRef: ElementRef,) {
    this.user_token = localStorage.getItem('user_token')
    this.store = localStorage.getItem('store_id');
    var s21 = document.createElement("script");
    s21.type = "text/javascript";
    s21.src = "assets/js/osahan.js";
    this.elementRef.nativeElement.appendChild(s21);
    this.storeDetail();
    this.qrCodeFlag = true;
    var data = JSON.parse(localStorage.getItem('userData'))
    this.profileData = data
    this.loaded = true;
    this.pos_header_message_color = localStorage.getItem('pos_header_message_color')
    var extra = this.localService.getJsonValue('extra_params')
    if (extra) {
      if (extra.utm_source == 'qrcode') {
        this.qrCodeFlag = true;
      }
    }
    this.restaurantData = localService.getJsonValue('restaurantData');
    if (JSON.parse(localStorage.getItem('user_token'))) {
    }
  }

  ngOnInit(): void {
    this.uploadFormImage = this.formBuilder.group({
      image: ['']
    })
  }

  storeDetail() {
    this.storeDetailData = JSON.parse(localStorage.getItem('store_detail'))
    // var data = new FormData();
    // data.append('store_id', localStorage.getItem('store_id'));
    // data.append('profile_type', ' 2');
    // data.append('app_type', ' 0');
    // this.mainService.storeDetail(data)
    //   .subscribe(
    //     res => {
    //       if (res.status == 1) {
    //         this.storeDetailData = res.data;
    //         localStorage.setItem('storeLogo', this.storeDetailData.logo)
    //       }
    //     },
    //     err => {
    //     })
  }

  logout() {
    let data = {
      id: '1'
    }
    this.mainService.logout(data)
      .subscribe(
        res => {
          if (res.status == 1) {
            this.router.navigate(['/restaurant'])
            this.localService.clearParticularKey('user_token');
            this.localService.clearParticularKey('userData');
            localStorage.removeItem('user_token');
            localStorage.removeItem('userData');
            localStorage.removeItem('device_token');
            localStorage.removeItem('phone');
            localStorage.removeItem('store_name');
            localStorage.removeItem('store_address');
            localStorage.removeItem('table_id');
            localStorage.removeItem('table_name');
            localStorage.removeItem('plumenuItem');
            localStorage.removeItem('currency_symbol');
            localStorage.removeItem('country_code');
            localStorage.removeItem('business_id');
            localStorage.removeItem('order_no');
            localStorage.removeItem('storeLogo');
            localStorage.removeItem('store_order_id')
            localStorage.removeItem('language')
            localStorage.removeItem('fcm_token')
            this.cartLength = 0
          }
        },
        err => {
          console.log(err)
        })
  }

  goToMyAccount() {
    var token = localStorage.getItem('user_token')
    if (token) {
      this.zone.run(() => {
        this.router.navigate(['/my-account'])
      })
    }
     else {
      this.zone.run(() => {
        this.router.navigate(['/login'])
      })
    }
  }

  // homeClick() {
  //   this.homebtn = !this.homebtn;
  //   this.workbtn = false;
  //   this.otherbtn = false;
  //   if (this.homebtn == true) {
  //     this.address_type = "0"
  //   }
  // }

  // workClick() {
  //   this.workbtn = !this.workbtn;
  //   this.homebtn = false;
  //   this.otherbtn = false;
  //   if (this.workbtn == true) {
  //     this.address_type = "1"
  //   }
  // }

  // otherClick() {
  //   this.otherbtn = !this.otherbtn;
  //   this.homebtn = false;
  //   this.workbtn = false;
  //   if (this.otherbtn == true) {
  //     this.address_type = "2"
  //   }
  // }

  // onFileSelect(event, param) {
  //   if (event.target.files.length > 0) {
  //     const file = event.target.files[0];
  //     this.uploadFormImage.get('image').setValue(file);
  //     this.fileData = file;
  //   }
  //   if (event.target.files.length > 0) {
  //     const file = event.target.files[0];
  //     this.fileData = <File>event.target.files[0]
  //     var mimeType = this.fileData.type;
  //     if (mimeType.match(/image\/*/) == null) {
  //       return;
  //     }
  //     var reader = new FileReader();
  //     reader.readAsDataURL(this.fileData);
  //     reader.onload = (_event) => {
  //       this.previewUrl = reader.result;
  //     }
  //   }
  // }


  // updateProfile() {

  //   var data = {
  //     store_id: localStorage.getItem('store_id'),
  //     name: this.profileData.name,
  //     lname: this.profileData.lname,
  //     phone: this.profileData.phone,
  //     email: this.profileData.email,
  //   }
  //   this.mainService.updateProfileForCustomer(data)
  //     .subscribe(
  //       res => {
  //         if (res.status == 1) {
  //           this.toastr.success(res.message);
  //           this.profileData = res.data;
  //           localStorage.setItem('userData', JSON.stringify(this.profileData))
  //           this.dataChange = true;

  //         } else {
  //           this.toastr.success(res.message);
  //         }
  //       },
  //       err => {
  //         console.log(err)
  //       })
  // }

}
