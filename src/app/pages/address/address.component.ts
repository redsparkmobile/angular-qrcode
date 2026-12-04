import { MapsAPILoader } from '@agm/core';
import { Component, ElementRef, HostBinding, NgZone, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { CartcalculationService } from 'src/app/services/cartcalculation.service';
import { DataPassingService } from 'src/app/services/data-passing.service';
import { LocalService } from 'src/app/services/local.service';
import { MainService } from 'src/app/services/main.service';
import { SeoService } from 'src/app/services/seo.service';
import { WindowRefService } from 'src/app/services/window-ref.service';
declare global {
  interface Window { JSBridge: any; }
}
import { NgxSpinnerService } from 'ngx-spinner';
import { GooglePlaceDirective } from 'ngx-google-places-autocomplete';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-address',
  templateUrl: './address.component.html',
  styleUrls: ['./address.component.css']
})
export class AddressComponent implements OnInit {

  instructionObj: any = {}
  cartData: any = [];
  subTotal: any;
  tax: any;
  paymentAmount: any;
  totalPayble: any;
  totalDiscount: any;
  delivery: any;
  currency_symbol: any;
  restaurantData: any = {};
  loginDesign: boolean = false;
  otpdesign: boolean = false;
  token: any;
  user: any = {};
  userData: any;
  latitude: any;
  longitude: any;
  zoom: number;
  address: any;
  private geoCoder;
  @ViewChild('search')
  public searchElementRef: ElementRef
  homebtn: boolean = true;
  workbtn: boolean = false;
  otherbtn: boolean = false;
  address_type: any;
  changeDetail: boolean = false;
  addressList: any = [];
  addressDetail: any = {}
  countryName: any = "";
  stateName: any = "";
  cityName: any = "";
  pincode: any = "";
  phone: any = "";
  house_no: any = "";
  locationName: any = "";
  searchedAddress: any = [];
  paymentType: any = "Cash"
  defaultAddress: any;
  qrCodeFlag: boolean = false;
  miniappFlag: boolean = false;
  addressflag: boolean = true;
  transaction_type: any = "delivery";
  tender_profile_name: any = "Mobile";
  tender_profile_id: any = 462;
  table_number: any;
  deliveryBtn: Boolean = true;
  dineInBtn: Boolean = false;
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
  totalQuantity: any;
  address_id: any;
  isAddEdit: boolean = false;
  loaded: Boolean = false;
  storeDetailData: any = {}
  order_type_id: any;
  order_type_name_data: any;
  taxDisplay: any = 0;
  itemTotal: any = 0;
  pos_header_message_color: any;
  userphone: any;
  getdefaultAddress: any;
  getLocateAddress: any;
  isChecked: boolean = true;
  autocompleteInput: string;
  queryWait: boolean;
  society_name: any;
  street_number: {}
  street_name: {}
  cityy: {}
  statename: {}
  country: {}
  zip: {}
  @HostBinding("style.--my-color") color: string = '';
  @ViewChild("placesRef") placesRef : GooglePlaceDirective;

  autocompleteOptions = {
    types: [],
  };
  selectedAddress: string;

  constructor(public localService: LocalService, public cartService: CartcalculationService,
    public mainService: MainService, public dataService: DataPassingService,
    private mapsAPILoader: MapsAPILoader, private toastr: ToastrService,
    private ngZone: NgZone, public router: Router, public translate: TranslateService,
    private elementRef: ElementRef, private spinner: NgxSpinnerService,) {
    this.store = localStorage.getItem('store_id');
    var s21 = document.createElement("script");
    s21.type = "text/javascript";
    s21.src = "assets/js/osahan.js";
    this.elementRef.nativeElement.appendChild(s21);
    this.userData = JSON.parse(localStorage.getItem('userData'));
    this.userphone = (localStorage.getItem('phone'));
    this.pos_header_message_color = localStorage.getItem('pos_header_message_color')
    this.token = localService.getJsonValue('user_token');
    this.token = JSON.parse(localStorage.getItem('user_token'));

    if (this.token) {
      this.userData = localService.getJsonValue('userData');
      this.requestLocationPermission();
      this.getAddressList();
      this.changeColor();
    } 
  }

  openAddress(addressOne) {
    this.addressDetail = addressOne
    this.isAddEdit = true;
  }

  handleAddressChange(address: any) {
    this.selectedAddress = address;
  }

  closeAddModel() {
    this.getAddressList();
  }

  addNewAddress() {
    this.selectedAddress = ""
    this.addressDetail.house_no = ""
    this.addressDetail.type = "0"
    this.addressDetail.set_default = 1
    this.addressDetail.phone = this.userphone
    this.isAddEdit = false;
    this.mapAPICaller();
  }

  isEmpty(obj) {
    for (var key in obj) {
      if (obj.hasOwnProperty(key))
        return false;
    }
    return true;
  }

  ngOnInit(): void {
    setTimeout(() => {

      this.mapAPICaller()
    }, 2000);
  }

  setAddress(address) {
    this.address_id = address.id
    this.addressList.forEach(element => {
      if (element.set_default == '1') {
        element.set_default = '1'
      } else {
        element.set_default = '0'
      }
    });
  }

  addAddress() {
    if (this.addressDetail.set_default == undefined) {
      this.addressDetail.set_default = 0
    }
    if (this.address_type == undefined) {
      this.address_type = '0';
    }
    if(this.latitude == undefined || this.longitude == undefined) {
      this.toastr.error(this.translate.instant('please allow location permission'));
    return
    }
    var addressForm = new FormData();
    addressForm.append('user_id', this.userData.id)
    addressForm.append('phone', this.addressDetail.phone);
    addressForm.append('lat', this.latitude);
    addressForm.append('lng', this.longitude);
    addressForm.append('society_name', this.addressDetail.society_name);
    addressForm.append('city', this.addressDetail.city ?? ' ');
    addressForm.append('state', this.addressDetail.state ?? ' ');
    addressForm.append('pincode', this.addressDetail.pincode ?? ' ');
    addressForm.append('house_no', this.addressDetail.house_no);
    addressForm.append('type', this.address_type);
    addressForm.append('set_default', this.addressDetail.set_default);
    this.mainService.saveAddressForCustomer(addressForm)
      .subscribe(
        res => {
          if (res.status == 1) {
            this.toastr.success(res.message)
            this.getAddressList()
            this.addressDetail = {}
          }
        },
        error => {
          if (error.status == 0 || error.status == 504) { //Http failure response // 504 Gateway Timeout
            this.toastr.warning('', 'You are offline! Please check your internet connection.');
          } else if (error.status == 404) {
            this.toastr.error( 'failed to connect');
          }
        })

  }

  updateAddress() {
    if (this.address_type == undefined) {
      this.address_type = '0';
    }
    if (this.addressDetail.set_default == undefined) {
      this.addressDetail.set_default = 0
    }
    if(this.latitude == undefined || this.longitude == undefined) {
      this.toastr.error(this.translate.instant('please allow location permission'));
    return
    }
    var addressForm = new FormData();
    addressForm.append('id', this.addressDetail.id)
    addressForm.append('user_id', this.userData.id)
    addressForm.append('phone', this.addressDetail.phone);
    addressForm.append('lat', this.latitude);
    addressForm.append('lng', this.longitude);
    addressForm.append('society_name', this.addressDetail.society_name);
    addressForm.append('city', this.addressDetail.city ?? ' ');
    addressForm.append('state', this.addressDetail.state ?? ' ');
    addressForm.append('pincode', this.addressDetail.pincode ?? ' ');
    addressForm.append('house_no', this.addressDetail.house_no);
    addressForm.append('type', this.address_type);
    addressForm.append('set_default', this.addressDetail.set_default);
    this.mainService.saveAddressForCustomer(addressForm)
      .subscribe(
        res => {
          if (res.status == 1) {
            this.toastr.success(res.message)
            this.getAddressList()
          }
        },
        error => {
          console.log(error)
          if (error.status == 0 || error.status == 504) { //Http failure response // 504 Gateway Timeout
            this.toastr.warning( 'You are offline! Please check your internet connection.');
          } else if (error.status == 404) {
            this.toastr.error('failed to connect');
          }
        })
  }

  mapAPICaller() {
    this.mapsAPILoader.load().then(() => {
      this.setCurrentLocation();
      this.geoCoder = new google.maps.Geocoder;
      if (this.searchElementRef != undefined) {
        let autocomplete = new google.maps.places.Autocomplete(this.searchElementRef.nativeElement);
        autocomplete.addListener("place_changed", () => {
          this.ngZone.run(() => {
            let place: google.maps.places.PlaceResult = autocomplete.getPlace();
            if (place.geometry === undefined || place.geometry === null) {
              return;
            }
            this.latitude = place.geometry.location.lat();
            this.longitude = place.geometry.location.lng();
            this.zoom = 12;
          });
        });
      }
    });
  }

  removeAddress() {
    var address = {
      id: this.address.id
    }
    this.mainService.removeAddressForCustomer(address)
      .subscribe(
        res => {
          if (res.status == 1) {
            this.getAddressList()
            this.toastr.success(res.message)
          } else {
            this.getAddressList()
          }
        },
        error => {
          if (error.status == 0 || error.status == 504) { //Http failure response // 504 Gateway Timeout
            this.toastr.warning('You are offline! Please check your internet connection.');
          } else if (error.status == 404) {
            this.toastr.error('failed to connect');
          }
        })
  }

  changeColor() {
    this.color = this.pos_header_message_color;
  }

  getAddressList() {
    this.spinner.show()
    let data = {
      user_id: this.userData.id
    }
    this.mainService.customerAddressList(data)
      .subscribe(
        res => {
          if (res.status == 1) {
            let tempaddressList = res.data;
            tempaddressList.forEach(address => {
              if (address.set_default == 1) {
                this.address_id = address.id
              }
            });
            this.addressList = tempaddressList;
            this.loaded = true
            this.spinner.hide()
          } else {
            this.addressList = []
            this.spinner.hide()
            this.loaded = true
          }
        },
        error => {
          this.spinner.hide()
          console.log(error)
          if (error.status == 0 || error.status == 504) { //Http failure response // 504 Gateway Timeout
            this.toastr.warning('You are offline! Please check your internet connection.');
          } else if (error.status == 404) {
            this.toastr.error('failed to connect');
          }
        })
  }

  homeClick() {
    this.address_type = "0"
  }

  workClick() {
    this.address_type = "1"
  }

  otherClick() {
    this.address_type = "2"
  }

  setCurrentLocation() {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition((position) => {
        this.latitude = position.coords.latitude;
        this.longitude = position.coords.longitude;
        this.zoom = 8
        this.getAddress(this.latitude, this.longitude);
      });
    }
  }

  placeCallback(place: any) {
    this.addressDetail.house_no = "";
    this.addressDetail.society_name = "";
    this.addressDetail.city = "";
    this.addressDetail.state = "";
    this.addressDetail.pincode = "";
    const addressFrom = {
      street_number: "long_name",
      sublocality_level_2: "long_name",
      sublocality_level_1: "long_name",
      locality: "long_name",
      administrative_area_level_2: "long_name",
      administrative_area_level_1: "long_name",
      country: "long_name",
      postal_code: "long_name",
    };
    place.address_components.forEach((add: any) => {
      add.types.forEach((addType: any) => {
        if (addType == "street_number")
          this.addressDetail.house_no = add.long_name;
        if (addType == "sublocality_level_2" || addType == "sublocality_level_1")
          this.addressDetail.society_name = add.long_name;
        if (addType == "locality" || addType == "administrative_area_level_2")
          this.addressDetail.city = add.long_name;
        if (addType == "administrative_area_level_1")
          this.addressDetail.state = add.long_name;
        if (addType == "postal_code")
          this.addressDetail.pincode = add.long_name;
      });
    });
    this.latitude = place.geometry.location.lat();
    this.longitude = place.geometry.location.lng();
  }

  getAddress(latitude, longitude) {
    this.geoCoder.geocode({ 'location': { lat: latitude, lng: longitude } }, (results, status) => {
      if (status === 'OK') {
        if (results[0]) {
          this.zoom = 12;
          this.address = results[0].formatted_address;
          var street = "", street1 = "", premise = "", route = ""
          results[0].address_components.forEach(element => {
            var countryStatus = element.types.find(x => x === "country");
            var stateStatus = element.types.find(x => x === "administrative_area_level_1");
            var cityStatus = element.types.find(x => x === "locality");
            var zipcodeStatus = element.types.find(x => x === "postal_code");
            var streetStatus = element.types.find(x => x === "sublocality_level_2");
            var streetStatus1 = element.types.find(x => x === "sublocality_level_1");
            var premisesStatus = element.types.find(x => x === "premise");
            var routeStatus = element.types.find(x => x === "route");
            if (countryStatus) {
              this.countryName = element.long_name;
            }
            if (stateStatus) {
              this.stateName = element.long_name;
            }
            if (cityStatus) {
              this.cityName = element.long_name;
            }
            if (zipcodeStatus) {
              this.pincode = element.long_name;
            }
            if (streetStatus) {
              street = element.long_name;
            }
            if (streetStatus1) {
              street1 = element.long_name
            }
            if (premisesStatus) {
              premise = element.long_name;
            }
            if (routeStatus) {
              route = element.long_name;
            }
          });
          this.addressDetail.society_name = premise + " " + route + " " + street + " " + street1
          this.addressDetail.state = this.stateName
          this.addressDetail.city = this.cityName
          this.addressDetail.pincode = this.pincode
          this.selectedAddress = this.addressDetail.society_name + " " + this.addressDetail.city
        } else {
          window.alert('No results found');
        }
      } else {
        window.alert('Geocoder failed due to: ' + status);
      }

    });
  }

  keyPress(event: any) {
    const pattern = /[0-9\+\-\ ]/;
    const inputChar = String.fromCharCode(event.charCode);
    if (event.keyCode !== 8 && !pattern.test(inputChar)) {
      event.preventDefault();
    }
  }

  openAddressModel(data) {
    this.isAddEdit = true
    this.addressDetail = data
    var address = this.addressDetail.house_no + " " + this.addressDetail.society_name 
    this.selectedAddress = address
    this.latitude = this.addressDetail.lat;
    this.longitude = this.addressDetail.lng;
    if (this.addressDetail.set_default == 0) {
      this.isChecked = true
    } else {
      this.isChecked = false
    }
    if (this.addressDetail.type == 0) {
      this.addressDetail.type = "0"
    } else if (this.addressDetail.type == 1) {
      this.addressDetail.type = "1"
    } else {
      this.addressDetail.type = "2"
    }
  }

  isAllSelected(event) {
    if (event.target.checked == true) {
      this.addressDetail.set_default = 1
    } else {
      this.addressDetail.set_default = 0
    }
  }

  confirm() {
    this.removeAddress()
  }

  deleteAddressModel(data) {
    this.address = data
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
    window.navigator.geolocation.getCurrentPosition(
      (position) => {
       
      },
      (error) => {
        
      }
    );
  }

}
