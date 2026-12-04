import { MapsAPILoader } from '@agm/core';
import { HttpClient } from '@angular/common/http';
import { Component, ElementRef, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { appConfig } from 'src/app/app-config';
import { DataPassingService } from 'src/app/services/data-passing.service';
import { LocalService } from 'src/app/services/local.service';
import { MainService } from 'src/app/services/main.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {

  config = {
    backdrop: true,
    ignoreBackdropClick: true
  };
  selectedStore: any;
  merchant_id: any;
  reviewObj: any = {};
  appConfig = appConfig
  rest_info: any = {};
  restData: any = {};
  serviceList: any = {};
  categoryList = [];
  isCollapsed: boolean = true;
  productList: any = [];
  openings: any = [];
  pricesData: any = [];
  ratingData: any = {}
  singleProductData: any = {};
  cartData: any = [];
  rating: any;
  reviewsList: any = [];
  currency_symbol: any;
  subTotal: any;
  public mycarts = [];
  mapUrl: any;
  contentLoad: boolean = false;
  nearRestaurantList: any = []
  qrCodeFlag: boolean = false;
  paramsObj: any;
  addOnItems: any = []
  selectedAddOnItems: any = [];
  popUpDataToCart: any = {};
  loggedInUser: any = {};
  productDetails: any = {};
  storeData = [];
  pluCategoryData: any = [];
  pluMenuData = [];
  store;
  pluMenuList;
  store_id: any;
  isShown: boolean = false;
  countryName: any = "";
  stateName: any = "";
  cityName: any = "";
  pincode: any = "";
  addressDetail: any = {}
  category_name = []
  store_name;
  // zoom: number;
  // address: string;
  // private geoCoder;
  // latitude: any;
  // longitude: any;
  public searchElementRef: ElementRef;
  storeDetailData: any = {}
  public storeCategoryData = [];
  tokenFlag: boolean = false;
  userData: any;
  token: any;
  filterStore: any;
  storeDataLive: any = {}

  constructor(public dataService: DataPassingService,
    public localService: LocalService, public mainService: MainService, public route: ActivatedRoute, public http: HttpClient,
    public router: Router, private mapsAPILoader: MapsAPILoader,) {
    this.token = localService.getJsonValue('user_token');
    JSON.parse(localStorage.getItem('user_token'))
    if (this.token) {
      this.tokenFlag = false;
      this.store_name = localStorage.getItem('store_name');
      this.userData = localService.getJsonValue('userData');
    }
    else {
      this.tokenFlag = true;
      this.store_name = localStorage.getItem('store_name');
      this.userData = localService.getJsonValue('userData');
    }
  }

  ngOnInit(): void {
  }

  logout() {
    let data = {
      id: '1'
    }
    this.mainService.logout(data)
      .subscribe(
        res => {
          if (res.status == 1) {
            this.router.navigate(['/home'])
            this.tokenFlag = true;
            this.localService.clearParticularKey('user_token');
            this.localService.clearParticularKey('userData');
            localStorage.removeItem('user_token');
            localStorage.removeItem('userData');
            localStorage.removeItem('store_id');
            localStorage.removeItem('cartItems');
            localStorage.removeItem('device_token');
            localStorage.removeItem('phone');
            localStorage.removeItem('store_name');
            localStorage.removeItem('store_address');
          }
        },
        err => {
        })
  }

  updateUrl(event) {
    if (localStorage.getItem('storeLogo')) {
      event.target.src = localStorage.getItem('storeLogo')
    }
  }

  // private setCurrentLocation() {
  //   if ('geolocation' in navigator) {
  //     navigator.geolocation.getCurrentPosition((position) => {
  //       this.latitude = position.coords.latitude;
  //       this.longitude = position.coords.longitude;
  //       this.zoom = 8;
  //       this.getAddress(this.latitude, this.longitude);
  //     });
  //   }
  // }

  // getAddress(latitude, longitude) {
  //   this.geoCoder.geocode({ 'location': { lat: latitude, lng: longitude } }, (results, status) => {
  //     if (status === 'OK') {
  //       if (results[0]) {
  //         this.zoom = 12;
  //         this.address = results[0].formatted_address;
  //       } else {
  //         window.alert('No results found');
  //       }
  //     } else {
  //       window.alert('Geocoder failed due to: ' + status);
  //     }

  //   });
  // }

  // selectStore(event) {
  //   this.store = event;
  //   this.mapsAPILoader.load().then(() => {
  //     this.setCurrentLocation();
  //     this.geoCoder = new google.maps.Geocoder;
  //   });
  //   localStorage.setItem('store_id', localStorage.getItem('store_id'));
  //   this.dataService.updateDataStore(this.store)
  //   this.router.navigate(['/restaurant'])
  // }

  // getstore() {
  //   var data = new FormData();
  //   data.append('store_id', localStorage.getItem('store_id'));
  //   data.append('profile_type', ' 2');
  //   data.append('app_type', ' 0');
  //   this.mainService.storeDetail(data)
  //     .subscribe(
  //       res => {
  //         if (res.status == 1) {
  //           this.storeDataLive = res.data;
  //           console.log(this.storeDataLive)
  //           localStorage.setItem('storeLogo', this.storeDataLive.logo)
  //           localStorage.setItem('currency_symbol', this.storeDataLive.currency_symbol)
  //         }
  //       },
  //       err => {
  //       })
  // }

  // getstoreList() {
  //   var data = new FormData();
  //   data.append('business_id', localStorage.getItem('business_id'));
  //   data.append('latitude', this.latitude);
  //   data.append('longitude', this.longitude);
  //   this.mainService.getstoreList(data)
  //     .subscribe(
  //       res => {
  //         if (res.status == 1) {
  //           this.storeData = res.data;
  //         }
  //       },
  //       err => {
  //       })
  // }
}
