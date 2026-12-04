import { Component, ElementRef, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { appConfig } from 'src/app/app-config';
import { DataPassingService } from 'src/app/services/data-passing.service';
import { MainService } from 'src/app/services/main.service';
import { MapsAPILoader } from '@agm/core';

@Component({
  selector: 'app-search',
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.css']
})
export class SearchComponent implements OnInit {

  config = {
    backdrop: true,
    ignoreBackdropClick: true
  };
  selectedStore: any;
  filterStore: any;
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
  zoom: number;
  address: string;
  private geoCoder;
  latitude: any;
  longitude: any;
  public searchElementRef: ElementRef;
  storeDetailData: any = {}
  public storeCategoryData = [];
  loaded: Boolean = false;

  constructor(
    public mainService: MainService,
    public router: Router,
    public dataPassService: DataPassingService,
    private mapsAPILoader: MapsAPILoader,
    private elementRef: ElementRef,) {
    var s21 = document.createElement("script");
    s21.type = "text/javascript";
    s21.src = "assets/js/osahan.js";
    this.elementRef.nativeElement.appendChild(s21);
  }

  ngOnInit() {
    this.mapsAPILoader.load().then(() => {
      this.setCurrentLocation();
      this.geoCoder = new google.maps.Geocoder;
    });
  }

  selectStore(event) {
    this.store = event;
    this.mapsAPILoader.load().then(() => {
      this.setCurrentLocation();
      this.geoCoder = new google.maps.Geocoder;
    });
    localStorage.setItem('store_id', this.store.id);
    localStorage.setItem('store_name', this.store.name);
    localStorage.setItem('store_address', this.store.address);
    this.dataPassService.updateDataStore(this.store)
    this.router.navigate(['/restaurant'])
  }

  private setCurrentLocation() {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition((position) => {
        this.latitude = position.coords.latitude;
        this.longitude = position.coords.longitude;
        this.zoom = 8;
        this.getAddress(this.latitude, this.longitude);
      });
    }
  }

  getAddress(latitude, longitude) {
    this.geoCoder.geocode({ 'location': { lat: latitude, lng: longitude } }, (results, status) => {
      if (status === 'OK') {
        if (results[0]) {
          this.zoom = 12;
          this.address = results[0].formatted_address;
        } else {
          window.alert('No results found');
        }
      } else {
        window.alert('Geocoder failed due to: ' + status);
      }

    });
  }

  storeDetail() {
    var data = new FormData();
    data.append('store_id', localStorage.getItem('store_id'));
    this.mainService.storeDetail(data)
      .subscribe(
        res => {
          if (res.status == 1) {
            this.storeData = res.data;
            this.loaded = true;
          }
        },
        err => {
        })
  }

}
