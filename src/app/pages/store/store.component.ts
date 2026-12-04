import { MapsAPILoader } from '@agm/core';
import { DOCUMENT } from '@angular/common';
import { Component, Inject, OnInit, Renderer2 } from '@angular/core';
import { Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { ToastrService } from 'ngx-toastr';
import { DataPassingService } from 'src/app/services/data-passing.service';
import { MainService } from 'src/app/services/main.service';
import { SeoService } from 'src/app/services/seo.service';

@Component({
  selector: 'app-store',
  templateUrl: './store.component.html',
  styleUrls: ['./store.component.css']
})
export class StoreComponent implements OnInit {

  private geoCoder;
  latitude: any;
  longitude: any;
  zoom: number;
  address: string;
  storeData = [];
  public store: any;
  loaded: Boolean = false;
  searchText: any;
  language: any;
  pos_header_message_color: any;
  bannerList: any = []
  sliderEn = { slidesToShow: 1, slidesToScroll: 1, autoplay: true };
  sliderAr = { slidesToShow: 1, slidesToScroll: 1, autoplay: true, rtl:true };
  businessData: any = {};
  mobileHeader: any = sessionStorage.getItem('mobileHeader') ?? '0'
  decodeStoreData:any;
  errorMessage: string;

  // store_list_layout_ordering == 0 // without location
  // store_list_layout_ordering == 1 // with location

  // store_list_layout = 0 // Grid
  // store_list_layout  == 1 // DropDown


  constructor(
    public mainService: MainService,
    private mapsAPILoader: MapsAPILoader,
    public router: Router,
    public dataPassService: DataPassingService,
    public toastr: ToastrService,
    private _seoService: SeoService,
    private renderer: Renderer2,
    public translate: TranslateService,
    @Inject(DOCUMENT) private document: Document) 
    {
      if(localStorage.getItem('decodeStoreData')) {
        this.decodeStoreData = JSON.parse(localStorage.getItem('decodeStoreData'))
        // console.log('this.decodeStoreData',this.decodeStoreData);
      }

      if(localStorage.getItem("language")) {
        this.language = localStorage.getItem("language");
      }
      
    if (localStorage.getItem('business_id')) {
      if(this.decodeStoreData.store_list_layout_ordering == 0) {
        this.getstoreList();
      }
    }    
  }

  ngOnInit(): void {
    if(this.decodeStoreData.store_list_layout_ordering == 1) {
      this.mapsAPILoader.load().then(() => {
        if (localStorage.getItem('business_id')) {
          this.setCurrentLocation();
        }
        this.geoCoder = new google.maps.Geocoder;
      });
    }
    if (localStorage.getItem('pos_header_message_color')) {
      this.pos_header_message_color = localStorage.getItem('pos_header_message_color');
    }
  }
  
  private setCurrentLocation() {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          this.latitude = position.coords.latitude;
          this.longitude = position.coords.longitude;
          this.zoom = 8;
          this.getAddress(this.latitude, this.longitude);
          this.getstoreListLocationWise();
        },
        (error) => {
          switch (error.code) {
            case error.PERMISSION_DENIED:
              // Handle the case where the user denied geolocation permission
              // alert("Permission for geolocation was denied. Please enable it to use this feature.");
              this.requestLocationPermission()
              break;
            case error.POSITION_UNAVAILABLE:
              // Handle the case where the user's position is unavailable
              alert("Geolocation information is unavailable. Please check your device settings.");
              break;
            case error.TIMEOUT:
              // Handle the case where the request for geolocation timed out
              alert("Request for geolocation timed out. Please try again later.");
              break;
            default:
              // Handle other errors
              alert("An error occurred while getting your location.");
              break;
          }
        }
      );
    } else {
      // Handle the case where geolocation is not supported in the browser
      alert("Geolocation is not supported in your browser.");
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
        // window.alert('Geocoder failed due to: ' + status);
      }
    });
  }

  getstoreList() {
    var data = new FormData();
    data.append('business_id', localStorage.getItem('business_id'));
    this.mainService.getstoreList(data)
      .subscribe(
        res => {
          if (res.status == 1) {
            this.storeData = res.data;
            this.bannerList = res.business_banners;
            this.businessData = res.business_data;
            this.loaded = true;
            if (this.businessData) {
              localStorage.setItem('businessLogo', this.businessData.logo_url)
              localStorage.setItem('businessName', this.businessData.name)
              setTimeout(() => {
                this.changeFavicon(this.businessData.logo_url);
              }, 500);
            }
            this._seoService.set_mea();
          } else {
            this.storeData = []
            this.bannerList = []
            this.loaded = true;
          }
        },
        error => {
          console.log(error)
          if (error.status == 0 || error.status == 504) { //Http failure response // 504 Gateway Timeout
            this.toastr.warning('You are offline! Please check your internet connection.');
          } else if (error.status == 404) {
            this.toastr.error('failed to connect');
          }
        })
  }

  getstoreListLocationWise() {
    var data = new FormData();
    data.append('business_id', localStorage.getItem('business_id'));
    data.append('latitude', this.latitude);
    data.append('longitude', this.longitude);
    this.mainService.getstoreListLocation(data)
      .subscribe(
        res => {
          if (res.status == 1) {
            this.storeData = res.data;
            this.bannerList = res.business_banners;
            this.businessData = res.business_data;
            this.loaded = true;
            if (this.businessData) {
              localStorage.setItem('businessLogo', this.businessData.logo_url)
              localStorage.setItem('businessName', this.businessData.name)
              setTimeout(() => {
                this.changeFavicon(this.businessData.logo_url);
              }, 500);
            }
            this._seoService.set_mea();
          } else {
            this.storeData = []
            this.bannerList = []
            this.loaded = true;
          }
        },
        error => {
          console.log(error)
          if (error.status == 0 || error.status == 504) { //Http failure response // 504 Gateway Timeout
            this.toastr.warning('You are offline! Please check your internet connection.');
          } else if (error.status == 404) {
            this.toastr.error('failed to connect');
          }
        })
  }

  selectStore(event) {
    this.store = event;
    let cartItem = JSON.parse(localStorage.getItem('cartItems'))
    if (cartItem) {
      localStorage.removeItem('cartItems')
    }
    localStorage.removeItem('language')
    localStorage.setItem('store_id', this.store.id);
    localStorage.setItem('store_name', this.store.name);
    localStorage.setItem('store_address', this.store.address);
    this.dataPassService.updateDataStore(this.store)
    this.router.navigate(['/restaurant'])
  }

  changeFavicon(path: string): void {
    const link = this.renderer.createElement('link');
    link.setAttribute('rel', 'icon');
    link.setAttribute('type', 'image/png');
    link.setAttribute('href', path);

    const head = this.document.querySelector('head');
    const existingFavicon = this.document.querySelector('link[rel="icon"]');
    if (existingFavicon) {
      this.renderer.removeChild(head, existingFavicon);
    }
    this.renderer.appendChild(head, link);
  }

  getBackgroundImage(imagePath: string | undefined): string {
    if (localStorage.getItem('businessLogo')) {
      var businessLogo = localStorage.getItem('businessLogo')
    }
    if (!imagePath || imagePath === 'unknown') {
      return `url(${businessLogo})`;
    } else {
      // Check if the image URL is valid and can be loaded
      const img = new Image();
      img.src = imagePath;

      if (img.complete) {
        return `url(${imagePath})`;
      } else {
        // Use the fallback image if the image URL is invalid
        return `url(${businessLogo})`;
      }
    }
  }

  openApp() {
    var platform = localStorage.getItem('platform')
    var decodeData = JSON.parse(localStorage.getItem('decodeStoreData'))
    if (platform == "android") {
      const playStoreUrl = decodeData?.app_urls?.android;
      window.open(playStoreUrl);
    } else if (platform == "ios") {
      const appStoreUrl = decodeData?.app_urls?.ios;
      window.open(appStoreUrl);
    }
    sessionStorage.setItem('mobileHeader', '1')
    this.mobileHeader = sessionStorage.getItem('mobileHeader') ?? '0'
  }

  closeApp() {
    sessionStorage.setItem('mobileHeader', '1')
    this.mobileHeader = sessionStorage.getItem('mobileHeader') ?? '0'
  }

  requestLocationPermission() {
    if (window.navigator && window.navigator.permissions) {
      window.navigator.permissions
        .query({ name: 'geolocation' })
        .then((permission) => {
          if (permission.state === 'granted') {
            this.getLocation();
          } else if (permission.state === 'prompt') {
            window.navigator.geolocation.getCurrentPosition(
              (position) => {
                this.getLocation();
              },
              (error) => {
                console.error('Error getting location', error);
              }
            );
          } else if (permission.state === 'denied') {
            this.toastr.error(this.translate.instant('please allow location permission'));
            console.warn('Location permission denied');
          }
        })
        .catch((error) => {
          console.error('Error querying permission', error);
        });
    } else {
      console.warn('Geolocation API not supported');
    }
  }

  getLocation() {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          this.latitude = position.coords.latitude;
          this.longitude = position.coords.longitude;
          // You can update other component properties or trigger actions here.
        },
        (error) => {
          this.errorMessage = 'Error getting location: ' + error.message;
          // Handle the error, update properties, or trigger actions here.
        }
      );
    } else {
      this.errorMessage = 'Geolocation is not supported in your browser.';
      // Handle the case when geolocation is not supported.
    }
  }

}
