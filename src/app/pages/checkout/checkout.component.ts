import { MapsAPILoader } from '@agm/core';
import {
  Component,
  ElementRef,
  HostBinding,
  NgZone,
  OnInit,
  Renderer2,
  ViewChild,
  OnDestroy,
} from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { CartcalculationService } from 'src/app/services/cartcalculation.service';
import { DataPassingService } from 'src/app/services/data-passing.service';
import { LocalService } from 'src/app/services/local.service';
import { MainService } from 'src/app/services/main.service';
import { WindowRefService } from 'src/app/services/window-ref.service';
import Swal from 'sweetalert2/dist/sweetalert2.js';
declare global {
  interface Window {
    JSBridge: any;
  }
}
import { appConfig } from 'src/app/app-config';
import { NgxSpinnerService } from 'ngx-spinner';
import { TranslateService } from '@ngx-translate/core';
import { retry, catchError, takeUntil } from 'rxjs/operators';
import { HttpClient } from '@angular/common/http';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css'],
})
export class CheckoutComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();
  instructionObj: any = {};
  cartData: any = [];
  subTotal: any = 0;
  tax: any;
  paymentAmount: any = 0;
  grandAmount: any = 0;
  stripeObj: any = {};
  totalPayble: any;
  totalDiscount: any;
  delivery: any;
  currency_symbol: any;
  restaurantData: any = {};
  loginDesign: boolean = false;
  otpdesign: boolean = false;
  token: any;
  user: any = {};
  userData: any = {};
  latitude: any;
  longitude: any;
  zoom: number;
  address: any;
  private geoCoder;
  @ViewChild('search')
  public searchElementRef: ElementRef;
  homebtn: boolean = true;
  workbtn: boolean = false;
  otherbtn: boolean = false;
  address_type: any;
  changeDetail: boolean = false;
  addressList: any = [];
  addressDetail: any = {};
  countryName: any = '';
  stateName: any = '';
  cityName: any = '';
  pincode: any = '';
  phone: any = '';
  house_no: any = '';
  locationName: any = '';
  searchedAddress: any = [];
  paymentType: any;
  defaultAddress: any;
  qrCodeFlag: boolean = false;
  miniappFlag: boolean = false;
  addressflag: boolean = true;
  transaction_type: any = 'delivery';
  tender_profile_name: any;
  tender_profile_id: any;
  table_number: any;
  deliveryBtn: Boolean = false;
  dineInBtn: Boolean = false;
  instoreBtn: Boolean = false;
  pickupBtn: Boolean = false;
  config = {
    allowNumbersOnly: true,
    length: 6,
    isPasswordInput: false,
    disableAutoFocus: false,
    placeholder: '',
    inputStyles: {
      width: '40px',
      height: '40px',
    },
  };
  store: any;
  totalQuantity: any;
  address_id: any;
  isAddEdit: boolean = false;
  loaded: Boolean = false;
  storeDetailData: any = {};
  razorpay_payment_response: any = {};
  order_type_id: any;
  order_type_name: any;
  order_type_name_data: any;
  taxDisplay: any = 0;
  itemTotal: any = 0;
  homeData: any = {};
  tempList: any = [];
  addressListForChange: any = [];
  userphone: any;
  table_id: any;
  notetext: any = {};
  licence_plate: any;
  delivery_type = 2;
  order_status = 6;
  pos_header_message_color: any;
  isChecked: boolean = true;
  customerName: any;
  handler: any = null;
  finalTax: any = [];
  addOnItemAry: any = [];
  removeItemAry: any = [];
  decodeData: any = {};
  stripeData: any = {};
  tableFlag: any;
  distance_total: any = 0;
  temp_distance_total: any = 0;
  total_tax: any = 0;
  total_extra_tax: any = 0;
  carddetail: any = {};
  business_payment: any = [];
  tenderTypes: any = {};
  myfatoorah = 0;
  stripe = 0;
  razorpay = 0;
  paytm = 0;
  smobilepay = 0;
  mamonipay = 0;
  mamonipayPaymentKey: any;
  paymenyOptionData: any = [];
  executePaymentData: any = {};
  smobilePaymentData: any = {};
  checkPaymentStatus: any = {};
  paymentId: any;
  stripePaymentKey: any;
  razorPaymentKey: any;
  paytmPaymentKey: any;
  fatoorahPaymentKey: any;
  smobilepayPaymentKey: any;
  cashPayment = 0;
  upiPayment = 0;
  business_payments_name: any;
  business_payments_id: any;
  transaction_id: any;
  transaction_status: any;
  payment_response: any = {};
  @HostBinding('style.--my-color') color: string = '';
  appConfig = appConfig;
  addonItems = [];
  store_address;
  store_name;
  deliveryFees: any = 0;
  roundedValue: any = 0;
  public continueOrderFlag = 0;
  public tender_profile_data: any = [];
  public ternder_types: any = [];
  payment_status: any;
  selectedAddress: any = {};
  autocompleteOptions = {
    types: [],
  };
  tender_profile_id_conti_order: any;
  tender_profile_name_conti_order: any;
  errorDataObject: any = {};
  temp_transaction_id: any;
  randomNumber: number;
  timestamp: any;
  isModalOpen = false;
  selectedCar: number;
  merchantData: any = [];
  serviceNumberData: any = [];
  gateway_reference: any;
  paymentStatusInterval: any;

  constructor(
    public localService: LocalService,
    public cartService: CartcalculationService,
    public mainService: MainService,
    public dataService: DataPassingService,
    private mapsAPILoader: MapsAPILoader,
    private toastr: ToastrService,
    private activatedRoute: ActivatedRoute,
    private ngZone: NgZone,
    private winRef: WindowRefService,
    public router: Router,
    private elementRef: ElementRef,
    private spinner: NgxSpinnerService,
    public translate: TranslateService,
    private http: HttpClient
  ) {
    this.store = localStorage.getItem('store_id');
    var s21 = document.createElement('script');
    s21.type = 'text/javascript';
    s21.src = 'assets/js/osahan.js';
    this.elementRef.nativeElement.appendChild(s21);
    this.table_id = localStorage.getItem('table_id');
    this.userData = JSON.parse(localStorage.getItem('userData'));
    this.loaded = true;
    this.currency_symbol = localStorage.getItem('currency_symbol');
    this.userphone = localStorage.getItem('phone');
    this.pos_header_message_color = localStorage.getItem(
      'pos_header_message_color'
    );
    this.token = localService.getJsonValue('user_token');
    this.token = JSON.parse(localStorage.getItem('user_token'));
    this.getstore();
    this.getHomeData();
    var data = JSON.parse(localStorage.getItem('decodeStoreData'));
    this.decodeData = data;
    if (
      this.decodeData.table_id == 0 &&
      (this.decodeData.type == 0 || this.decodeData.type == 2)
    ) {
      this.requestLocationPermission();
      this.getAddressList();
      this.getAddressListOnChange();
    }
    this.dataService.shareCart.pipe(takeUntil(this.destroy$)).subscribe((data) => {
      this.currency_symbol = localStorage.getItem('currency_symbol');
      this.cartData = JSON.parse(localService.getCartJsonValue('cartItems'))
        ? JSON.parse(localService.getCartJsonValue('cartItems'))
        : [];
      this.finalCalculation();
    });
    if (this.token) {
      this.userData = JSON.parse(localStorage.getItem('userData'));
      this.changeColor();
    }
  }

  openAddress(addressOne) {
    this.addressDetail = addressOne;
    this.isAddEdit = true;
  }

  addNewAddress() {
    this.selectedAddress.address = '';
    this.addressDetail.house_no = '';
    this.addressDetail.phone = this.userphone;
    this.addressDetail.set_default = 1;
    this.addressDetail.type = '0';
    this.mapAPICaller();
  }

  isAllSelected(event) {
    if (event.target.checked == true) {
      this.addressDetail.set_default = 1;
    } else {
      this.addressDetail.set_default = 0;
    }
  }

  isEmpty(obj) {
    for (var key in obj) {
      if (obj.hasOwnProperty(key)) return false;
    }
    return true;
  }

  ngOnInit(): void {
    this.getCartData();
    this.finalCalculation();
    this.activatedRoute.queryParams.pipe(takeUntil(this.destroy$)).subscribe((params) => {
      if (params.paymentId) {
        this.spinner.show();
        this.paymentId = params.paymentId;
        this.check_payment_status();
      } else {
        this.spinner.hide();
      }
    });

    this.mapsAPILoader.load().then(() => {
      if (this.searchElementRef != undefined) {
        let autocomplete = new google.maps.places.Autocomplete(
          this.searchElementRef.nativeElement
        );
        autocomplete.addListener('place_changed', () => {
          this.ngZone.run(() => {
            let place: google.maps.places.PlaceResult = autocomplete.getPlace();
            let address = place.formatted_address;
            let latitude = place.geometry.location.lat();
            let longitude = place.geometry.location.lng();
            this.latitude = latitude;
            this.longitude = longitude;
            this.address = address;
          });
        });
      }
    });
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
    if (this.paymentStatusInterval) {
      clearInterval(this.paymentStatusInterval);
      this.paymentStatusInterval = null;
    }
  }

  changeColor() {
    this.color = this.pos_header_message_color;
  }

  apiCalller() {
    setTimeout(() => {
      this.mapAPICaller();
    }, 2000);
  }

  onOtpChange(otp) {
    this.user.otp = otp;
  }

  checkAccess(amount: number) {
    var token = JSON.parse(localStorage.getItem('user_token'));
    if (token) {
      if (this.paymentType == 1) {
        if (this.stripe == 1) {
          this.stripePayment();
        } else if (this.razorpay == 1) {
          this.payWithRazor();
        } else if (this.paytm == 1) {
          this.payWithPaytm();
        } else if (this.smobilepay == 1) {
          this.payWithSmobile();
        } else if (this.mamonipay == 1) {
          this.payWithMamonipay();
        }
      } else {
        this.placeOrder();
      }
    }
  }

  paymentMethod() {
    if (this.paymentType == 1) {
      this.checkAccess(1);
    } else {
      this.checkAccess(0);
    }
  }

  loadStripe() {
    if (!window.document.getElementById('stripe-script')) {
      var s = window.document.createElement('script');
      s.id = 'stripe-script';
      s.type = 'text/javascript';
      s.src = 'https://checkout.stripe.com/checkout.js';
      s.onload = () => {
        this.handler = (<any>window).StripeCheckout.configure({
          key: this.stripePaymentKey,
          locale: 'auto',
          token: function (token: any) {
            alert('Payment Success!!');
          },
        });
      };

      window.document.body.appendChild(s);
    }
  }

  stripePayment() {
    var paisa = Number(this.grandAmount) * 100;
    this.grandAmount;
    this.stripeObj;
    let self = this;
    const paymentHandler = (<any>window).StripeCheckout.configure({
      key: this.stripePaymentKey,
      locale: 'auto',
      token: function (stripeToken: any) {
        this.stripeToken = stripeToken.id;
        this.stripeObj = stripeToken;
        localStorage.setItem('stripeObj', JSON.stringify(this.stripeObj));
        self.placeOrder();
      },
    });
    paymentHandler.open({
      name: this.storeDetailData.name,
      description: '',
      amount: paisa,
      currency: this.storeDetailData.currency_code,
      country: this.storeDetailData.country_short_name,
    });
  }

  openStripe() {
    var stripeData = {
      store_id: this.storeDetailData.id,
      amount: this.paymentAmount,
      currency: this.storeDetailData.currency_code,
    };
    this.mainService.create_payment_intent_customer(stripeData).subscribe(
      (res) => {
        if (res.status == 1) {
          this.stripeData = res.data;
          this.checkAccess(1);
        } else {
        }
      },
      (err) => { }
    );
  }

  setAddress(address) {
    this.address_id = address.id;
  }

  deliveryClick() {
    this.deliveryBtn = !this.deliveryBtn;
    this.pickupBtn = false;
    this.instoreBtn = false;
    this.deliveryBtn = true;
    this.addressflag = true;
    this.delivery_type = 2;
    this.dataService.updateDeliveryButton(this.delivery_type);
    this.finalCalculation();
    if (this.cartData.length == 0) {
      this.distance_total = 0;
    }
  }

  // dineInClick() {
  //   this.dineInBtn = !this.dineInBtn;
  //   this.deliveryBtn = false;
  //   this.tender_profile_name = "Mobile";
  //   this.tender_profile_id = 466
  //   this.addressflag = false;
  // }

  instoreClick() {
    this.instoreBtn = !this.instoreBtn;
    this.deliveryBtn = false;
    this.pickupBtn = false;
    this.addressflag = false;
    this.delivery_type = 0;
    this.dataService.updateDeliveryButton(this.delivery_type);
    this.finalCalculation();
  }

  pickupClick() {
    this.pickupBtn = !this.pickupBtn;
    this.deliveryBtn = false;
    this.instoreBtn = false;
    this.addressflag = false;
    this.delivery_type = 1;
    this.dataService.updateDeliveryButton(this.delivery_type);
    this.finalCalculation();
  }

  setDefaultAddress(address) {
    this.defaultAddress = this.address;
  }

  getHomeData() {
    var data = new FormData();
    data.append('store_id', localStorage.getItem('store_id'));
    this.mainService.homeData(data).subscribe(
      (res) => {
        if (res.status == 1) {
          this.homeData = res.data;
          localStorage.setItem(
            'is_store_closed',
            this.homeData.is_store_closed
          );
          if (
            this.homeData.delivery_status == 1 &&
            this.decodeData.table_id == 0 &&
            (this.decodeData.type == 0 || this.decodeData.type == 2)
          ) {
            this.deliveryBtn = true;
            this.pickupBtn = false;
            this.instoreBtn = false;
          }
          if (
            this.homeData.delivery_status == 0 &&
            this.homeData.in_store_status == 0 &&
            this.homeData.pickup_status == 1 &&
            this.decodeData.table_id == 0 &&
            (this.decodeData.type == 0 || this.decodeData.type == 2)
          ) {
            this.deliveryBtn = false;
            this.pickupBtn = true;
            this.instoreBtn = false;
          }
          if (
            this.homeData.delivery_status == 0 &&
            this.homeData.in_store_status == 1 &&
            this.homeData.pickup_status == 0 &&
            this.decodeData.table_id == 0 &&
            (this.decodeData.type == 0 || this.decodeData.type == 2)
          ) {
            this.deliveryBtn = false;
            this.pickupBtn = false;
            this.instoreBtn = true;
          }
          if (
            this.homeData.delivery_status == 0 &&
            this.homeData.in_store_status == 1 &&
            this.homeData.pickup_status == 1 &&
            this.decodeData.table_id == 0 &&
            (this.decodeData.type == 0 || this.decodeData.type == 2)
          ) {
            this.deliveryBtn = false;
            this.pickupBtn = true;
            this.instoreBtn = false;
          }

          this.loaded = true;
        }
      },
      (err) => { }
    );
  }

  addAddress() {
    if (this.addressDetail.set_default == undefined) {
      this.addressDetail.set_default = 0;
    }
    if (this.address_type == undefined) {
      this.address_type = '0';
    }
    if (this.latitude == undefined || this.longitude == undefined) {
      this.toastr.error(
        this.translate.instant('please allow location permission')
      );
      return;
    }
    var addressForm = new FormData();
    addressForm.append('user_id', this.userData.id);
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
    this.mainService.saveAddressForCustomer(addressForm).subscribe(
      (res) => {
        if (res.status == 1) {
          this.toastr.success(res.message);
          this.getAddressList();
          this.dataService.updateCartData(this.cartData);
          this.finalCalculation();
        }
      },
      (err) => { }
    );
  }

  closeAddModel() {
    this.getAddressList();
  }

  mapAPICaller() {
    this.mapsAPILoader.load().then(() => {
      this.setCurrentLocation();
      this.geoCoder = new google.maps.Geocoder();
      if (this.searchElementRef != undefined) {
        let autocomplete = new google.maps.places.Autocomplete(
          this.searchElementRef.nativeElement
        );
        autocomplete.addListener('place_changed', () => {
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

  placeCallback(place: any) {
    this.addressDetail.house_no = '';
    this.addressDetail.society_name = '';
    this.addressDetail.city = '';
    this.addressDetail.state = '';
    this.addressDetail.pincode = '';
    place.address_components.forEach((add: any) => {
      add.types.forEach((addType: any) => {
        if (addType == 'street_number')
          this.addressDetail.house_no = add.long_name;
        if (
          addType == 'sublocality_level_2' ||
          addType == 'sublocality_level_1'
        )
          this.addressDetail.society_name = add.long_name;
        if (addType == 'locality' || addType == 'administrative_area_level_2')
          this.addressDetail.city = add.long_name;
        if (addType == 'administrative_area_level_1')
          this.addressDetail.state = add.long_name;
        if (addType == 'postal_code')
          this.addressDetail.pincode = add.long_name;
      });
    });
    this.latitude = place.geometry.location.lat();
    this.longitude = place.geometry.location.lng();
  }

  removeAddress(address) {
    var removeAddFrom = new FormData();
    removeAddFrom.append('id', address.id);
    this.mainService.removeAddressForCustomer(removeAddFrom).subscribe(
      (res) => {
        if (res.status == 1) {
          this.getAddressList();
          this.toastr.success(res.message);
        } else {
          this.toastr.error(res.message);
        }
      },
      (err) => { }
    );
  }

  // getAddressList() {
  //   let data = {
  //     user_id: this.userData.id,
  //   };
  //   this.mainService.customerAddressList(data).subscribe(
  //     (res) => {
  //       if (res.status == 1) {
  //         let tempaddressList = res.data;
  //         this.addressListForChange = res.data;
  //         tempaddressList = this.addressListForChange;
  //         tempaddressList.forEach(async (address, index) => {
  //           if (address.set_default == 1) {
  //             this.tempList = tempaddressList[index];
  //             this.calcCrow(
  //               this.storeDetailData.latitude,
  //               this.storeDetailData.longitude,
  //               this.tempList.lat,
  //               this.tempList.lng
  //             ).toFixed(1);
  //             if (
  //               this.temp_distance_total <= this.storeDetailData.min_delivery_km
  //             ) {
  //               this.distance_total =
  //                 this.storeDetailData.min_delivery_km_charge;
  //             } else {
  //               this.distance_total = this.storeDetailData.deliver_charge_km;
  //             }
  //             console.log('this.distance_total---111--->',this.distance_total)
  //             this.finalCalculation();
  //           }
  //           this.addressList = tempaddressList;
  //         });
  //         this.loaded = true;
  //       } else {
  //         this.addressList = [];
  //         this.loaded = true;
  //       }
  //     },
  //     (err) => {
  //       this.loaded = true;
  //     }
  //   );
  // }

  //This function takes in latitude and longitude of two location and returns the distance between them as the crow flies (in km)
  //   calcCrow(lat1, lon1, lat2, lon2) {
  //     var R = 6371; // km
  //     var dLat = this.toRad(lat2 - lat1);
  //     var dLon = this.toRad(lon2 - lon1);
  //     var lat12 = this.toRad(lat1);
  //     var lat22 = this.toRad(lat2);

  //     var a =
  //       Math.sin(dLat / 2) * Math.sin(dLat / 2) +
  //       Math.sin(dLon / 2) *
  //       Math.sin(dLon / 2) *
  //       Math.cos(lat12) *
  //       Math.cos(lat22);
  //     var c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  //     var d = R * c;
  //     //this.temp_distance_total = d.toFixed(2);

  //     // Define the two locations as latitude and longitude coordinates
  // //var origin = "22.2950568,73.1503788"; // New York City
  // //var destination = "22.2726499,73.1905967"; // Los Angeles

  // var origin = ''+lat1+','+lon1+''; // New York City
  // var destination =''+lat2+','+lon2+''; // Los Angeles

  // // Define the API endpoint and parameters
  // var endpoint = "https://maps.googleapis.com/maps/api/distancematrix/json";
  // var params = "?origins=" + origin + "&destinations=" + destination + "&mode=driving&key=AIzaSyC6rV8Ju0CMq8SRiT3QYezIjPFnkftVSXo";

  // // Send a request to the API endpoint with the parameters
  // fetch(endpoint + params)
  //   .then(response => response.json())
  //   .then(data => {
  //     // Extract the driving distance from the API response
  //        var distance = data.rows[0].elements[0].distance.value / 1000; // Convert meters to kilometers
  //    // alert(distance); // "2,790 mi"
  //    this.temp_distance_total = distance.toFixed(2);
  //       return distance;
  //   })
  //   .catch(error => console.log(error));

  //     //console.log(this.temp_distance_total)
  //     return d;
  //   }

  getAddressList() {
    let data = {
      user_id: this.userData.id,
    };
    this.mainService.customerAddressList(data).subscribe(
      (res) => {
        if (res.status == 1) {
          let tempaddressList = res.data;
          this.addressListForChange = res.data;

          tempaddressList.forEach((address, index) => {
            if (address.set_default == 1) {
              this.tempList = tempaddressList[index];

              const dist = this.calcCrow(
                this.storeDetailData.latitude,
                this.storeDetailData.longitude,
                this.tempList.lat,
                this.tempList.lng
              );

              this.temp_distance_total = Number(dist.toFixed(2));

              if (dist <= this.storeDetailData.min_delivery_km) {
                this.distance_total = Number(
                  this.storeDetailData.min_delivery_km_charge
                );
              } else {
                this.distance_total =
                  Number(this.storeDetailData.deliver_charge_km) * Number(dist);
              }

              this.deliveryBtn = true;
              this.finalCalculation();
            }
          });

          this.addressList = tempaddressList;
          this.loaded = true;
        } else {
          this.addressList = [];
          this.loaded = true;
        }
      },
      (err) => {
        this.loaded = true;
      }
    );
  }

  calcCrow(lat1, lon1, lat2, lon2) {
    var R = 6371;
    var dLat = this.toRad(lat2 - lat1);
    var dLon = this.toRad(lon2 - lon1);
    var lat12 = this.toRad(lat1);
    var lat22 = this.toRad(lat2);
    var a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2) *
      Math.cos(lat12) *
      Math.cos(lat22);
    var c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    var d = R * c;
    this.temp_distance_total = d.toFixed(2);
    return d;
  }

  toRad(Value) {
    return (Value * Math.PI) / 180;
  }

  getAddressListOnChange() {
    let data = {
      user_id: this.userData.id,
    };
    this.mainService.customerAddressList(data).subscribe(
      (res) => {
        if (res.status == 1) {
          let tempaddressListChange = res.data;
          tempaddressListChange.forEach((address) => {
            this.addressListForChange = tempaddressListChange;
          });
          this.loaded = true;
        } else {
          this.addressList = [];
        }
      },
      (err) => { }
    );
  }

  changeAddress() {
    this.getAddressListOnChange();
  }

  // async changeAddressList(data) {
  //   this.tempList = data;
  //   this.updateAddress();
  //   this.calcCrow(this.storeDetailData.latitude, this.storeDetailData.longitude, this.tempList.lat, this.tempList.lng).toFixed(1)
  //   if (this.temp_distance_total <= this.storeDetailData.min_delivery_km) {
  //     this.distance_total = this.storeDetailData.min_delivery_km_charge
  //   } else {
  //     this.distance_total = this.storeDetailData.deliver_charge_km
  //   }
  //   this.dataService.updateCartData(this.cartData);
  //   this.finalCalculation();
  //   this.addressList = data;
  //   this.address_id = data.id;
  // }

  async changeAddressList(data) {
    this.tempList = data;
    this.updateAddress();

    const dist = this.calcCrow(
      this.storeDetailData.latitude,
      this.storeDetailData.longitude,
      this.tempList.lat,
      this.tempList.lng
    );

    this.temp_distance_total = Number(dist.toFixed(2));

    // calculate delivery fee
    if (dist <= this.storeDetailData.min_delivery_km) {
      this.distance_total = Number(this.storeDetailData.min_delivery_km_charge);
    } else {
      // per KM charge * distance
      this.distance_total =
        Number(this.storeDetailData.deliver_charge_km) * Number(dist);
    }
    // Delivery tab selected → enable delivery calculation
    this.deliveryBtn = true;

    this.addressList = data;
    this.address_id = data.id;

    this.finalCalculation();
  }

  updateAddress() {
    var addressForm = new FormData();
    addressForm.append('id', this.tempList.id);
    addressForm.append('user_id', this.userData.id);
    addressForm.append('phone', this.tempList.phone);
    addressForm.append('lat', this.tempList.lat);
    addressForm.append('lng', this.tempList.lng);
    addressForm.append('society_name', this.tempList.society_name);
    addressForm.append('city', this.tempList.city ?? ' ');
    addressForm.append('state', this.tempList.state ?? ' ');
    addressForm.append('pincode', this.tempList.pincode ?? ' ');
    addressForm.append('house_no', this.tempList.house_no);
    addressForm.append('type', this.tempList.type);
    addressForm.append('set_default', '1');
    this.mainService.saveAddressForCustomer(addressForm).subscribe(
      (res) => {
        if (res.status == 1) {
          this.getAddressList();
        }
      },
      (err) => { }
    );
  }

  updateProfile() {
    var profileData = JSON.parse(localStorage.getItem('userData'));
    var profileData = JSON.parse(localStorage.getItem('userData'));
    if (profileData.name == '' || profileData.name == null) {
      this.userData.name = this.userData.name;
    }
    profileData.name = this.userData.name;
    var data = {
      store_id: localStorage.getItem('store_id'),
      name: profileData.name,
      lname: profileData.lastname,
      phone: profileData.phone,
      email: profileData.email,
    };
    this.mainService.updateProfileForCustomer(data).subscribe(
      (res) => {
        if (res.status == 1) {
          localStorage.setItem('userData', JSON.stringify(profileData));
        } else {
        }
      },
      (err) => { }
    );
  }

  addAdressAlert() {
    Swal.fire({
      title: 'Please Add Adress',
      text: '',
      icon: 'warning',
      showCancelButton: false,
      confirmButtonText: 'ok',
      cancelButtonText: 'No, keep it',
    }).then((result) => {
      if (result.value) {
      } else if (result.dismiss === Swal.DismissReason.cancel) {
        Swal.fire('Cancelled', 'Your imaginary file is safe :)', 'error');
      }
    });
  }

  // for 10 times api call if error occour

  placeOrder() {
    this.spinner.show();
    var is_store_closed = localStorage.getItem('is_store_closed');
    if (is_store_closed == '1') {
      this.toastr.error(this.translate.instant('Store is closed now'));
      this.spinner.hide();
      return;
    }
    var device_type = 0;
    var tempData = localStorage.getItem('platform');
    if (tempData == 'web') {
      device_type = 0;
    } else if (tempData == 'android') {
      device_type = 2;
    } else {
      device_type = 1;
    }
    var dedata = JSON.parse(localStorage.getItem('decodeStoreData'));
    this.decodeData = dedata;
    var items = [];
    var totalQty = 0;
    // this.cartData.forEach((cartItem) => {
    //   var randomNumberItem = Math.floor(10000 + Math.random() * 90000);
    //   var timestampItem = new Date().getTime();

    //   totalQty = totalQty += cartItem.quantity;
    //   this.totalQuantity = totalQty;

    //   if(cartItem?.store_tax?.length > 0) {
    //     cartItem.store_tax.forEach((temp_tax) => {
    //       temp_tax.tax_cal = temp_tax.tax_cal1;
    //     });
    //   }
    //   var tempObj = {
    //     add_variation: '0',
    //     add_addons_detail: cartItem.addOnItemAry,
    //     remove_addons_detail: cartItem.removeItemAry,
    //     add_addon: '0',
    //     addon_variation_combine: '0',
    //     pricelookup_qty: cartItem.quantity,
    //     pricelookup_name: cartItem.name,
    //     pricelookup_id: cartItem.id,
    //     pricelookup_item_price: cartItem.pricelookup_cartItem_price,
    //     taxes: cartItem.store_tax,
    //     add_group_id: cartItem.add_group_id,
    //     remove_group_id: cartItem.remove_group_id,
    //     order_detail_database_id: cartItem.order_detail_database_id,
    //     is_advance_ingredient: cartItem.is_advance_ingredient,
    //     local_insert_order_item_number: Number(randomNumberItem + '' + timestampItem),
    //     pricelookup_main_id : cartItem.main_parent_id ?? 0
    //   };
    //   items.push(tempObj);
    // });
    this.cartData.forEach((cartItem) => {
      // Only generate if it's missing
      if (!cartItem.local_insert_order_item_number) {
        const randomNumberItem = Math.floor(10000 + Math.random() * 90000);
        const timestampItem = new Date().getTime();
        cartItem.local_insert_order_item_number = Number(
          randomNumberItem + '' + timestampItem
        );
      }

      totalQty += cartItem.quantity;
      this.totalQuantity = totalQty;

      if (cartItem?.store_tax?.length > 0) {
        cartItem.store_tax.forEach((temp_tax) => {
          temp_tax.tax_cal = temp_tax.tax_cal1;
        });
      }

      const tempObj = {
        add_variation: '0',
        add_addons_detail: cartItem.addOnItemAry,
        remove_addons_detail: cartItem.removeItemAry,
        add_addon: '0',
        addon_variation_combine: '0',
        pricelookup_qty: cartItem.quantity,
        pricelookup_name: cartItem.name,
        pricelookup_id: cartItem.id,
        pricelookup_item_price: cartItem.pricelookup_cartItem_price,
        taxes: cartItem.store_tax,
        add_group_id: cartItem.add_group_id,
        remove_group_id: cartItem.remove_group_id,
        order_detail_database_id: cartItem.order_detail_database_id,
        is_advance_ingredient: cartItem.is_advance_ingredient,
        local_insert_order_item_number: cartItem.local_insert_order_item_number, // ✅ reuse if already exists
        pricelookup_main_id: cartItem.main_parent_id ?? 0,
      };

      items.push(tempObj);
    });

    var cash_taken_data;
    if (this.paymentType == 1) {
      cash_taken_data = 0;
      if (this.stripe == 1) {
        this.payment_response = JSON.parse(localStorage.getItem('stripeObj'));
        this.transaction_id = this.payment_response.id;
        this.transaction_status = 1;
      } else if (this.razorpay == 1) {
        this.payment_response = this.razorpay_payment_response;
        this.transaction_id =
          this.razorpay_payment_response.razorpay_payment_id;
        this.transaction_status = 1;
      } else if (this.smobilepay == 1) {
        this.payment_response = this.smobilePaymentData;
        this.transaction_id = this.smobilePaymentData.payItemId;
        this.transaction_status = 1;
      }
      if (this.decodeData.table_id != 0) {
        this.order_status = 6;
      } else {
        this.order_status = 3;
      }
      if (this.address_id == undefined) {
        this.address_id = this.tempList.id;
      }
    } else {
      cash_taken_data = this.itemTotal;
      this.payment_response = '';
      this.transaction_id = '0';
      this.transaction_status = '1';
      this.business_payments_name = '';
      this.business_payments_id = '0';
      if (this.decodeData.table_id != 0) {
        this.delivery_type = 0;
        this.order_status = 6;
      } else {
        this.order_status = 3;
      }
      //console.log('this.tempList',this.tempList);
      if (this.address_id == undefined) {
        this.address_id = this.tempList.id;
      }
    }
    if (this.pickupBtn == true) {
      this.licence_plate = this.licence_plate;
    } else {
      this.licence_plate = '';
    }
    if (this.deliveryBtn == true) {
      this.storeDetailData.deliver_charge_km =
        this.storeDetailData.deliver_charge_km;
      this.distance_total = this.distance_total;
      this.delivery_type = 2;
    } else {
      this.storeDetailData.deliver_charge_km = 0;
      this.distance_total = 0;
      this.delivery_type = 0;
    }
    if (this.pickupBtn == true) {
      this.delivery_type = 1;
    }
    if (this.instoreBtn == true) {
      this.delivery_type = 0;
    }
    if (this.licence_plate == undefined || this.licence_plate == 'undefined') {
      this.licence_plate = ' ';
    }
    if (this.notetext == undefined || this.notetext == 'undefined') {
      this.notetext = ' ';
    }

    var order_type_id_continues = 0;
    var order_type_name = 0;
    var paymentStatus = 0;
    var tender_profile_id_continues;
    var tender_profile_name_continues;
    var local_insert_order_number = 0;
    if (this.continueOrderFlag == 1) {
      this.order_type_id = this.order_type_id;
      order_type_name = this.order_type_name;
      paymentStatus;
      tender_profile_id_continues = this.storeDetailData?.ternder_profile?.id;
      tender_profile_name_continues =
        this.storeDetailData?.ternder_profile?.name;
      if (localStorage.getItem('local_insert_order_number')) {
        let insert_number = localStorage.getItem('local_insert_order_number');
        local_insert_order_number = Number(insert_number);
      } else {
        var randomNumber = Math.floor(10000 + Math.random() * 90000);
        var timestamp = new Date().getTime();
        local_insert_order_number = Number(randomNumber + '' + timestamp);
      }
    } else {
      if (localStorage.getItem('local_insert_order_number')) {
        let insert_number = localStorage.getItem('local_insert_order_number');
        local_insert_order_number = Number(insert_number);
      } else {
        var randomNumber = Math.floor(10000 + Math.random() * 90000);
        var timestamp = new Date().getTime();
        local_insert_order_number = Number(randomNumber + '' + timestamp);
      }
      // var randomNumber = Math.floor(10000 + Math.random() * 90000);
      // var timestamp = new Date().getTime();
      // local_insert_order_number = Number(randomNumber + '' + timestamp);
    }

    var table_source = 0;
    if (this.decodeData.type == 2) {
      table_source = 2; // business table
    } else if (this.decodeData.type == 1) {
      table_source = 1; // store table
    } else {
      table_source = 0; // generic order
    }
    let data = {
      order_detail: items,
      store_id: localStorage.getItem('store_id'),
      customer_id: this.userData.id,
      rider_id: '0',
      customer_name: this.userData.name,
      customer_phone: this.userData.phone,
      customer_address_id: this.address_id ?? '0',
      total_item: this.cartData.length,
      total_item_qty: this.totalQuantity,
      total_discount: '0',
      total_tax: this.total_tax,
      total_price: this.itemTotal,
      grand_total: this.itemTotal,
      discount_id: '0',
      discount_rate: '0',
      discount_type: '0',
      payment_status: this.payment_status ?? paymentStatus,
      payment_response: this.payment_response ?? ' ',
      order_type_name: this.order_type_name_data ?? order_type_name,
      staff_note: this.notetext.info ?? ' ',
      licence_plate: localStorage.getItem('licenceplate') ?? ' ',
      tender_profile_name:
        this.tender_profile_name ?? tender_profile_name_continues,
      tender_profile_id:
        this.storeDetailData?.ternder_profile?.id ??
        tender_profile_id_continues,
      order_type_id: this.order_type_id ?? order_type_id_continues,
      delivery_type: this.delivery_type,
      delivery_charge: this.distance_total ?? '0',
      delivery_km: this.temp_distance_total ?? '0',
      device_token: '0',
      device_type: device_type,
      cash_change: '0',
      cash_taken: cash_taken_data,
      round_off: '0',
      cancellation_reason: '',
      adujusted_order_id: '0',
      coupon_discount: 0,
      coupon_id: 0,
      coupon_type: 0,
      country_code: localStorage.getItem('country_code'),
      table_id: this.decodeData.table_id,
      order_status: this.order_status,
      business_id: localStorage.getItem('business_id'),
      business_payments_name: this.business_payments_name ?? ' ',
      business_payments_id: this.business_payments_id ?? '0',
      transaction_status: this.transaction_status ?? '1',
      transaction_id: this.transaction_id ?? '0',
      order_id: localStorage.getItem('order_id') ?? '0',
      local_insert_order_number: local_insert_order_number,
      table_source: table_source,
      total_extra_tax: this.total_extra_tax,
      terminal_id: localStorage.getItem('terminal_id') ?? 0,
      is_continue_order: this.continueOrderFlag,
    };
    const maxRetryCount = 9;
    let retryCount = 0;
    this.mainService
      .placeOrderForCustomer(data)
      .pipe(
        retry(maxRetryCount),
        catchError((error) => {
          if (retryCount < maxRetryCount) {
            // If the retry count is less than the maximum allowed retries, retry the API call
            retryCount++;
            console.log(`Retrying API call (Attempt ${retryCount})...`);
            return this.mainService.placeOrderForCustomer(data);
          } else {
            console.log('Max retry count reached. Cannot retry further.');
            throw new Error('Max retry count reached.');
          }
        })
      )
      .subscribe(
        (res) => {
          this.responseCheck(res);
        },
        (error) => {
          //console.log('temp_transaction_id',this.temp_transaction_id);
          console.log('error', error);
          if (error.status == 0 || error.status == 504) {
            //Http failure response // 504 Gateway Timeout
            this.toastr.warning(
              'You are offline! if you have already placed the order, please check order history.'
            );
          } else if (error.status == 404) {
            this.toastr.error(
              'failed to connect, if you have already placed the order, please check order history.'
            );
          }
          if (this.transaction_id != 0) {
            document.getElementById('openErrorButton').click();
          }
          this.spinner.hide();
          // Show error message or handle it as needed
        }
      );
  }

  // for 1 times api call

  // placeOrder() {
  //   this.spinner.show()
  //   var is_store_closed = localStorage.getItem('is_store_closed');
  //   if (is_store_closed == '1') {
  //     this.toastr.error(this.translate.instant('Store is closed now'));
  //     this.spinner.hide();
  //     return;
  //   }
  //   var device_type = 0;
  //   var tempData = localStorage.getItem('platform');
  //   if (tempData == 'web') {
  //     device_type = 0;
  //   } else if (tempData == 'android') {
  //     device_type = 2;
  //   } else {
  //     device_type = 1;
  //   }
  //   var dedata = JSON.parse(localStorage.getItem('decodeStoreData'));
  //   this.decodeData = dedata;
  //   var items = [];
  //   var totalQty = 0;
  //   this.cartData.forEach((cartItem) => {
  //     totalQty = totalQty += cartItem.quantity;
  //     this.totalQuantity = totalQty;
  //     cartItem.store_tax.forEach((temp_tax) => {
  //       temp_tax.tax_cal = temp_tax.tax_cal1;
  //     });

  //     var tempObj = {
  //       add_variation: '0',
  //       add_addons_detail: cartItem.addOnItemAry,
  //       remove_addons_detail: cartItem.removeItemAry,
  //       add_addon: '0',
  //       addon_variation_combine: '0',
  //       pricelookup_qty: cartItem.quantity,
  //       pricelookup_name: cartItem.name,
  //       pricelookup_id: cartItem.id,
  //       pricelookup_item_price: cartItem.pricelookup_cartItem_price,
  //       taxes: cartItem.store_tax,
  //       add_group_id: cartItem.add_group_id,
  //       remove_group_id: cartItem.remove_group_id,
  //       order_detail_database_id: cartItem.order_detail_database_id,
  //       is_advance_ingredient: cartItem.is_advance_ingredient,
  //     };
  //     items.push(tempObj);
  //   });

  //   var cash_taken_data;
  //   if (this.paymentType == 1) {
  //     cash_taken_data = 0;
  //     if (this.stripe == 1) {
  //       this.payment_response = JSON.parse(localStorage.getItem('stripeObj'));
  //       this.transaction_id = this.payment_response.id;
  //       this.transaction_status = 1;
  //     } else if (this.razorpay == 1) {
  //       this.payment_response = this.razorpay_payment_response
  //       this.transaction_id = this.razorpay_payment_response.razorpay_payment_id
  //       this.transaction_status = 1;
  //     }
  //     if (this.decodeData.table_id != 0) {
  //       this.order_status = 6;
  //     } else {
  //       this.order_status = 3;
  //     }
  //     this.address_id = 0;
  //   } else {
  //     cash_taken_data = this.itemTotal;
  //     this.payment_response = '';
  //     this.transaction_id = '0';
  //     this.transaction_status = '1';
  //     this.business_payments_name = '';
  //     this.business_payments_id = '0';
  //     if (this.decodeData.table_id != 0) {
  //       this.delivery_type = 0;
  //       this.order_status = 6;
  //     } else {
  //       this.order_status = 3;
  //     }
  //     if (this.address_id == undefined) {
  //       this.address_id = this.tempList.id;
  //     }
  //   }
  //   if (this.pickupBtn == true) {
  //     this.licence_plate = this.licence_plate;
  //   } else {
  //     this.licence_plate = '';
  //   }
  //   if (this.deliveryBtn == true) {
  //     this.storeDetailData.deliver_charge_km =
  //       this.storeDetailData.deliver_charge_km;
  //     this.distance_total = this.distance_total;
  //     this.delivery_type = 2;
  //   } else {
  //     this.storeDetailData.deliver_charge_km = 0;
  //     this.distance_total = 0;
  //     this.delivery_type = 0;
  //   }
  //   if (this.pickupBtn == true) {
  //     this.delivery_type = 1;
  //   }
  //   if (this.instoreBtn == true) {
  //     this.delivery_type = 0;
  //   }
  //   if (this.licence_plate == undefined || this.licence_plate == 'undefined') {
  //     this.licence_plate = ' ';
  //   }
  //   if (this.notetext == undefined || this.notetext == 'undefined') {
  //     this.notetext = ' ';
  //   }
  //   var order_type_id_continues = 0
  //   var order_type_name = 0
  //   var paymentStatus = 0
  //   var tender_profile_id_continues
  //   var tender_profile_name_continues
  //   if (this.continueOrderFlag == 1) {
  //     this.order_type_id = this.order_type_id
  //     order_type_name = this.order_type_name
  //     paymentStatus
  //     tender_profile_id_continues = this.storeDetailData?.ternder_profile?.id
  //     tender_profile_name_continues = this.storeDetailData?.ternder_profile?.name
  //   }
  //   this.randomNumber = Math.floor(10000 + Math.random() * 90000);
  //   this.timestamp = new Date().getTime();
  //   let data = {
  //     order_detail: items,
  //     store_id: localStorage.getItem('store_id'),
  //     customer_id: this.userData.id,
  //     rider_id: '0',
  //     customer_name: this.userData.name,
  //     customer_phone: this.userData.phone,
  //     customer_address_id: this.address_id ?? '0',
  //     total_item: this.cartData.length,
  //     total_item_qty: this.totalQuantity,
  //     total_discount: '0',
  //     total_tax: this.total_tax,
  //     total_price: this.itemTotal,
  //     grand_total: this.itemTotal,
  //     discount_id: '0',
  //     discount_rate: '0',
  //     discount_type: '0',
  //     payment_status: this.payment_status ?? paymentStatus,
  //     payment_response: this.payment_response ?? ' ',
  //     order_type_name: this.order_type_name_data ?? order_type_name,
  //     staff_note: this.notetext.info ?? ' ',
  //     licence_plate: localStorage.getItem('licenceplate') ?? ' ',
  //     tender_profile_name: this.tender_profile_name ?? tender_profile_name_continues,
  //     tender_profile_id: this.storeDetailData?.ternder_profile?.id ?? tender_profile_id_continues,
  //     order_type_id: this.order_type_id ?? order_type_id_continues,
  //     delivery_type: this.delivery_type,
  //     delivery_charge: this.distance_total ?? '0',
  //     delivery_km: this.temp_distance_total ?? '0',
  //     device_token: '0',
  //     device_type: device_type,
  //     cash_change: '0',
  //     cash_taken: cash_taken_data,
  //     round_off: '0',
  //     cancellation_reason: '',
  //     adujusted_order_id: '0',
  //     coupon_discount: 0,
  //     coupon_id: 0,
  //     coupon_type: 0,
  //     country_code: localStorage.getItem('country_code'),
  //     table_id: this.decodeData.table_id,
  //     order_status: this.order_status,
  //     business_id: localStorage.getItem('business_id'),
  //     business_payments_name: this.business_payments_name ?? ' ',
  //     business_payments_id: this.business_payments_id ?? '0',
  //     transaction_status: this.transaction_status ?? '1',
  //     transaction_id: this.transaction_id ?? '0',
  //     order_id: localStorage.getItem('order_id') ?? '0',
  //     local_insert_order_number: Number(this.randomNumber + '' + this.timestamp)
  //   };
  //   this.mainService.placeOrderForCustomer(data).subscribe(
  //     (res) => {
  //       if (res.status == 1) {
  //         var data = res.data;
  //         this.dataService.updateCartDataLength('0');
  //         this.localService.clearParticularKey('cartItems');
  //         localStorage.removeItem('cartItems');
  //         localStorage.removeItem('stripeObj');
  //         localStorage.removeItem('fatoorahObj');
  //         localStorage.removeItem('fatoorah_invoiceId');
  //         localStorage.removeItem('fatoorah_id');
  //         localStorage.removeItem('razorPayObj');
  //         localStorage.setItem('store_order_id', data.store_order_id);
  //         localStorage.setItem('order_no', data.id);
  //         localStorage.setItem('payment_status', '1');
  //         localStorage.removeItem('notetext');
  //         localStorage.removeItem('licenceplate');
  //         localStorage.removeItem('order_id')
  //         this.getCartData();
  //         this.tax = 0;
  //         this.subTotal = 0;
  //         this.itemTotal = 0;
  //         this.taxDisplay = 0;
  //         this.totalPayble = '';
  //         this.cartData = [];
  //         this.spinner.hide();
  //         this.toastr.success(res.message);
  //         this.router.navigate(['/successful']);
  //       } else {
  //         this.toastr.error(res.message);
  //         this.spinner.hide();
  //       }
  //     },
  //     (error) => {
  //       if (error.status == 0 || error.status == 504) { //Http failure response // 504 Gateway Timeout
  //         this.toastr.warning('', 'You are offline! if you have already placed the order, please check order history.');
  //       } else if (error.status == 404) {
  //         this.toastr.error('', 'failed to connect, if you have already placed the order, please check order history.');
  //       }
  //       this.spinner.hide();
  //     }
  //   );
  // }

  responseCheck(res) {
    if (res.status == 1) {
      var data = res.data;
      this.dataService.updateCartDataLength('0');
      this.localService.clearParticularKey('cartItems');
      localStorage.removeItem('cartItems');
      localStorage.removeItem('stripeObj');
      localStorage.removeItem('fatoorahObj');
      localStorage.removeItem('fatoorah_invoiceId');
      localStorage.removeItem('fatoorah_id');
      localStorage.removeItem('razorPayObj');
      localStorage.setItem('store_order_id', data.store_order_id);
      localStorage.setItem('order_no', data.id);
      localStorage.setItem('payment_status', '1');
      localStorage.removeItem('notetext');
      localStorage.removeItem('licenceplate');
      localStorage.removeItem('order_id');
      localStorage.removeItem('local_insert_order_number');
      this.getCartData();
      this.tax = 0;
      this.subTotal = 0;
      this.itemTotal = 0;
      this.taxDisplay = 0;
      this.totalPayble = '';
      this.cartData = [];
      this.spinner.hide();
      this.toastr.success(res.message);
      this.ngZone.run(() => {
        this.router.navigate(['/successful']);
      });
    } else {
      this.toastr.error(res.message);
      this.spinner.hide();
    }
  }

  goToHome() {
    this.router.navigate(['/restaurant']);
  }

  payWithRazor() {
    var paisa = Number(this.paymentAmount) * 100;
    this.paymentAmount;
    let self = this;

    const options: any = {
      key: this.razorPaymentKey,
      amount: this.paymentAmount,
      currency: this.storeDetailData.currency_code,
      name: this.storeDetailData.name,
      description: '',
      image: this.storeDetailData.logo,
      modal: {
        escape: false,
      },
      notes: {},
      theme: {
        color: this.pos_header_message_color ?? '#0c238a',
      },
      prefill: {
        name: this.userData.name,
        email: this.userData.email,
        contact: this.userData.phone,
      },
    };

    options.handler = (response, error) => {
      options.response = response;
      this.razorpay_payment_response = response;
      self.placeOrder();
    };

    options.modal.ondismiss = () => { };
    const rzp = new this.winRef.nativeWindow.Razorpay(options);
    rzp.open();
  }

  payWithPaytm() {
    // Initialize Paytm parameters here, including Merchant ID, Merchant Key, Order ID, etc.
    // const paytmParams = {
    //   MID: 'JOhGdN07322268720977',
    //   WEBSITE: 'WEBSTAGING',
    //   CHANNEL_ID: 'WEB',
    //   INDUSTRY_TYPE_ID: 'Retail',
    //   ORDER_ID: '12345',
    //   CUST_ID: '13',
    //   MOBILE_NO: '7845124578',
    //   EMAIL: 'joy@gmail.com',
    //   TXN_AMOUNT: '100',
    //   CALLBACK_URL: 'YOUR_CALLBACK_URL',
    //   CHECKSUMHASH: '', // Generate the checksumhash
    // };

    const transactionData = {
      MID: 'JOhGdN07322268720977',
      WEBSITE: 'WEBSTAGING',
      CHANNEL_ID: 'WEB',
      // Add other transaction parameters here
    };

    // Generate the checksumhash
    this.http
      .post(appConfig.apiUrl, transactionData)
      .subscribe((response: any) => {
        // Redirect to Paytm's payment gateway with the received checksum
        window.location.href =
          'https://securegw.paytm.in/theia/processTransaction?' +
          response.CHECKSUMHASH;
      });
  }

  payWithSmobile() {
    document.getElementById('openModalSmobile').click();
  }

  payWithMamonipay() {
    this.spinner.show();
    const fullPhone = `${this.userData.country_code?.replace('+', '') || ''}${this.userData.phone}`;
    const payload = {
      store_id: localStorage.getItem('store_id'),
      amount: this.subTotal,                          // dynamic amount
      phone: fullPhone,                    // customer phone
      external_reference: this.generateReference()   // unique reference
    };

    console.log("Mamonipay Charge Payload:", payload);

    this.mainService.mamonipay_charge(payload).subscribe(
      (res: any) => {
        console.log("Mamonipay Charge Response:", res);
        if (res?.status == 1 && res?.data?.gateway_reference) {

          this.gateway_reference = res.data.gateway_reference;

          // Start checking status
          this.checkMamonipayPaymentStatus();

        } else {
          this.spinner.hide();
          this.toastr.error("Payment initialization failed. Try again");
        }
      },
      (err) => {
        console.log("Charge API Error", err);
        this.spinner.hide();
        this.toastr.error("Something went wrong.");
      }
    );
  }

  checkMamonipayPaymentStatus() {
    const payload = {
      store_id: localStorage.getItem('store_id'),
      gateway_reference: this.gateway_reference,
    };

    let retryCount = 0; // max retries

    this.paymentStatusInterval = setInterval(() => {
      this.mainService.mamonipay_payment_status(payload).subscribe(
        (statusRes: any) => {

          const paymentStatus =
            statusRes?.data?.status ||
            statusRes?.payment_status ||
            statusRes?.data?.payment_status;

          console.log("Payment Status:", paymentStatus);

          // SUCCESS CONDITION
          if (paymentStatus === 'SUCCESS' || paymentStatus === 'SUCCESSFUL') {
            clearInterval(this.paymentStatusInterval);
            this.paymentStatusInterval = null;
            this.spinner.hide();
            this.placeOrder();
            return;
          }

          // FAILURE OR DECLINED -> retry polling
          if (
            paymentStatus === 'FAILED' ||
            paymentStatus === 'PAYMENT_FAILED' ||
            paymentStatus === 'CANCELLED' ||
            paymentStatus === 'DECLINED' ||
            paymentStatus === 'INSUFFICIENT_FUNDS' ||
            paymentStatus === 'INVALID_NUMBER' ||
            paymentStatus === 'EXPIRED' ||
            paymentStatus === 'TIMEOUT'
          ) {
            retryCount++;

            console.warn(`Retry Attempt: ${retryCount}, Status: ${paymentStatus}`);

            if (retryCount >= 10) {     // retry 10 times then stop
              clearInterval(this.paymentStatusInterval);
              this.paymentStatusInterval = null;
              this.spinner.hide();
              this.toastr.error(`Payment ${paymentStatus}`);
            }

            return;  // continue polling, DON'T stop interval
          }

        },
        (err) => {
          console.log("status check error", err);
          clearInterval(this.paymentStatusInterval);
          this.paymentStatusInterval = null;
          this.spinner.hide();
        }
      );
    }, 4000); // poll every 4 seconds
  }

  generateReference() {
    return "REF-" + Math.random().toString(36).substr(2, 15).toUpperCase();
  }

  paySmobile() {
    this.spinner.show();
    var custData = JSON.parse(localStorage.getItem('userData'));
    var data = {
      store_id: localStorage.getItem('store_id'),
      business_id: localStorage.getItem('business_id'),
      service_number: this.userData.service_number,
      merchant_id: this.userData.merchant_id,
      amount: this.subTotal,
      phone: this.userData.phone,
      email: this.userData.email,
    };
    //console.log('data-paySmobile', data);
    this.mainService.execute_payment_smobile(data).subscribe(
      (res) => {
        if (res.status == 1) {
          this.spinner.hide();
          this.smobilePaymentData = res.data;
          //console.log('smobilePaymentData', this.smobilePaymentData);
          if (this.smobilePaymentData.status == 'SUCCESS') {
            this.placeOrder();
          }
        } else {
          this.smobilePaymentData = res.data;
          if (this.smobilePaymentData.status == 'ERRORED') {
            this.toastr.error(
              this.translate.instant(
                'Your payment has been failed, Please try again to place your order'
              )
            );
            //this.router.navigate(['/failed']);
          }
          this.spinner.hide();
        }
      },
      (err) => {
        console.log('err', err);
        this.spinner.hide();
      }
    );
  }

  getMerchant() {
    this.spinner.show();
    this.mainService.merchant().subscribe(
      (res) => {
        if (res.status == 1) {
          this.merchantData = res.data;
          //console.log('this.merchantData',this.merchantData);
          this.spinner.hide();
        } else {
          this.spinner.hide();
        }
      },
      (err) => {
        console.log('err', err);
        this.spinner.hide();
      }
    );
  }

  getServiceNumber() {
    this.spinner.show();
    this.mainService.serviceNumber().subscribe(
      (res) => {
        if (res.status == 1) {
          this.serviceNumberData = res.data;
          //console.log('this.serviceNumberData',this.serviceNumberData);
          this.spinner.hide();
        } else {
          this.spinner.hide();
        }
      },
      (err) => {
        console.log('err', err);
        this.spinner.hide();
      }
    );
  }

  homeClick() {
    this.address_type = '0';
  }

  workClick() {
    this.address_type = '1';
  }

  otherClick() {
    this.address_type = '2';
  }

  setCurrentLocation() {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition((position) => {
        this.latitude = position.coords.latitude;
        this.longitude = position.coords.longitude;
        this.zoom = 8;
        this.getAddress(this.latitude, this.longitude);
      });
    }
  }

  // getGeoLocation(address: string) {
  //   let geocoder = new google.maps.Geocoder();
  //   geocoder.geocode({ 'address': address }, function (results, status) {
  //     console.log(results)
  //     if (status == google.maps.GeocoderStatus.OK) {
  //       // var latlng = google.maps.LatLng();
  //     } else {
  //       alert('Geocode was not successful for the following reason: ' + status);
  //     }
  //   });
  // }

  // markerDragEnd($event: MouseEvent) {
  //   console.log($event);
  //   this.latitude = $event.coords.lat;
  //   this.longitude = $event.coords.lng;
  //   this.getAddress(this.latitude, this.longitude);
  // }

  getAddress(latitude, longitude) {
    this.geoCoder.geocode(
      { location: { lat: latitude, lng: longitude } },
      (results, status) => {
        if (status === 'OK') {
          if (results[0]) {
            this.zoom = 12;
            this.address = results[0].formatted_address;
            var street = '',
              street1 = '',
              premise = '',
              route = '';
            results[0].address_components.forEach((element) => {
              var countryStatus = element.types.find((x) => x === 'country');
              var stateStatus = element.types.find(
                (x) => x === 'administrative_area_level_1'
              );
              var cityStatus = element.types.find((x) => x === 'locality');
              var zipcodeStatus = element.types.find(
                (x) => x === 'postal_code'
              );
              var streetStatus = element.types.find(
                (x) => x === 'sublocality_level_2'
              );
              var streetStatus1 = element.types.find(
                (x) => x === 'sublocality_level_1'
              );
              var premisesStatus = element.types.find((x) => x === 'premise');
              var routeStatus = element.types.find((x) => x === 'route');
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
                street1 = element.long_name;
              }
              if (premisesStatus) {
                premise = element.long_name;
              }
              if (routeStatus) {
                route = element.long_name;
              }
            });
            this.addressDetail.society_name =
              premise + ' ' + route + ' ' + street + ' ' + street1;
            this.addressDetail.state = this.stateName;
            this.addressDetail.city = this.cityName;
            this.addressDetail.pincode = this.pincode;
            this.selectedAddress.address =
              this.addressDetail.society_name + ' ' + this.addressDetail.city;
          } else {
            window.alert('No results found');
          }
        } else {
          window.alert('Geocoder failed due to: ' + status);
        }
      }
    );
  }

  sendOTP() {
    var data = new FormData();
    data.append('store_id', this.store);
    data.append('phone', this.user.phone);
    this.mainService.sendOTPForCustomer(data).subscribe(
      (res) => {
        if (res.status == 1) {
          this.otpdesign = true;
        }
      },
      (err) => { }
    );
  }

  keyPress(event: any) {
    const pattern = /[0-9\+\-\ ]/;
    const inputChar = String.fromCharCode(event.charCode);
    if (event.keyCode !== 8 && !pattern.test(inputChar)) {
      event.preventDefault();
    }
  }

  getCartData() {
    this.cartData = JSON.parse(this.localService.getCartJsonValue('cartItems'))
      ? JSON.parse(this.localService.getCartJsonValue('cartItems'))
      : [];
    // console.log('this.cartData',this.cartData)
  }

  inc(index) {
    this.cartData.forEach((cartItem) => {
      this.totalQuantity = cartItem.quantity + 1;
      this.totalQuantity = cartItem.old_quantity + 1;
      this.dataService.updateCartDataLength(this.totalQuantity);
    });
    if (
      this.decodeData.table_id == 0 &&
      (this.decodeData.type == 0 || this.decodeData.type == 2) &&
      this.deliveryBtn == true
    ) {
      this.delivery_type = 2;
    } else {
      this.delivery_type = 0;
    }
    this.cartService.inc(index);
    this.getCartData();
    this.finalCalculation();
  }

  dec(index) {
    this.cartData.forEach((cartItem) => {
      this.totalQuantity = cartItem.quantity - 1;
      this.totalQuantity = cartItem.old_quantity - 1;
      this.dataService.updateCartDataLength(this.totalQuantity);
    });
    if (
      this.decodeData.table_id == 0 &&
      (this.decodeData.type == 0 || this.decodeData.type == 2) &&
      this.deliveryBtn == true
    ) {
      this.delivery_type = 2;
    } else {
      this.delivery_type = 0;
    }
    if (this.cartData.length > 0) {
      this.itemTotal = 0;
      this.taxDisplay = 0;
      this.subTotal = 0;
      this.roundedValue = 0;
      this.finalTax = [];
    } else {
    }
    this.dataService.updateDeliveryButton(this.delivery_type);
    this.cartService.dec(index);
    this.getCartData();
    this.finalCalculation();
  }

  removeCartItem(index) {
    this.cartService.removeCartItem(index);
    this.subTotal = '';
    this.itemTotal = '';
    this.taxDisplay = '';
    this.deliveryFees = '';
    this.distance_total = '';
    this.finalCalculation();
    this.finalTax = [];
  }

  getstore() {
    this.storeDetailData = JSON.parse(localStorage.getItem('store_detail'));
    this.ternder_types = this.storeDetailData.ternder_types;
  }

  get_payment_options() {
    var data = {
      InvoiceAmount: this.subTotal,
      CurrencyIso: 'AED',
    };
    this.mainService.get_payment_options(data).subscribe(
      (res) => {
        if (res.status == 1) {
          this.paymenyOptionData = res.data;
        } else {
        }
      },
      (err) => { }
    );
  }

  execute_payment(payment) {
    this.spinner.show();
    var countrycode = localStorage.getItem('country_code');
    var data = {
      paymentMethodId: payment.PaymentMethodId,
      InvoiceAmount: this.subTotal,
      CallBackUrl: appConfig.CallBackUrl,
      ErrorUrl: appConfig.ErrorUrl,
      CustomerName: this.userData.name,
      DisplayCurrencyIso: 'AED',
      MobileCountryCode: countrycode,
      CustomerMobile: this.userData.phone,
      CustomerEmail: this.userData.email,
      Language: 'en',
    };
    this.mainService.execute_payment(data).subscribe(
      (res) => {
        if (res.status == 1) {
          this.executePaymentData = res.data;
          localStorage.setItem(
            'fatoorah_invoiceId',
            this.executePaymentData.invoiceId
          );
          var paymentLink = this.executePaymentData.paymentLink;
          window.location.href = paymentLink;
        } else {
        }
      },
      (err) => { }
    );
  }

  check_payment_status() {
    var data = {
      Key: this.paymentId,
      KeyType: 'PaymentId',
    };
    this.mainService.check_payment_status(data).subscribe(
      (res) => {
        if (res.status == 1) {
          this.checkPaymentStatus = res.data;
          localStorage.setItem(
            'fatoorahObj',
            JSON.stringify(this.checkPaymentStatus)
          );
          if (this.checkPaymentStatus.Payment_Status == 'InProgress') {
            this.business_payments_id = localStorage.getItem('fatoorah_id');
            this.business_payments_name = localStorage.getItem('fatoorah_name');
            this.transaction_id = localStorage.getItem('fatoorah_invoiceId');
            this.order_type_name_data = 'UPI';
            this.payment_response = JSON.parse(
              localStorage.getItem('fatoorahObj')
            );
            this.paymentType = 1;
            this.transaction_status = 0;
            this.spinner.hide();
            this.placeOrder();
          }
          if (this.checkPaymentStatus.Payment_Status == 'Succss') {
            this.business_payments_id = localStorage.getItem('fatoorah_id');
            this.business_payments_name = localStorage.getItem('fatoorah_name');
            this.transaction_id = localStorage.getItem('fatoorah_invoiceId');
            this.order_type_name_data = 'UPI';
            this.payment_response = JSON.parse(
              localStorage.getItem('fatoorahObj')
            );
            this.paymentType = 1;
            this.transaction_status = 1;
            this.spinner.hide();
            this.placeOrder();
          }
          if (this.checkPaymentStatus.Payment_Status == 'Failed') {
            this.business_payments_id = localStorage.getItem('fatoorah_id');
            this.business_payments_name = localStorage.getItem('fatoorah_name');
            this.transaction_id = localStorage.getItem('fatoorah_invoiceId');
            this.order_type_name_data = 'UPI';
            this.payment_response = JSON.parse(
              localStorage.getItem('fatoorahObj')
            );
            this.paymentType = 1;
            localStorage.setItem('payment_status', '0');
            this.spinner.hide();
            this.router.navigate(['/successful']);
          } else {
            this.spinner.hide();
          }
        } else {
        }
      },
      (err) => { }
    );
  }

  allowAlphaNumericSpace(e) {
    var code = 'charCode' in e ? e.charCode : e.keyCode;
    if (
      !(code == 32) &&
      !(code > 47 && code < 58) &&
      !(code > 64 && code < 91) &&
      !(code > 96 && code < 123)
    ) {
      e.preventDefault();
    }
  }

  finalCalculation() {
    let sub_total = 0;
    let item_total = 0;
    var taxList = [];
    let selectedTender = JSON.parse(localStorage.getItem('tender_profile'));
    if (this.cartData.length > 0) {
      let price = 0;
      this.cartData = JSON.parse(
        this.localService.getCartJsonValue('cartItems')
      );
      this.cartData.forEach((cartItem) => {
        let findTender;
        if (cartItem?.tender_profiles?.length > 0 && selectedTender) {
          findTender = cartItem.tender_profiles.find(
            (x) => x.name === selectedTender.name && Number(x.pivot.price) > 0
          );
        }

        if (
          (cartItem.add_group_id == 0 && cartItem.remove_group_id == 0) ||
          (cartItem.add_group_id == undefined &&
            cartItem.remove_group_id == undefined)
        ) {
          if (this.storeDetailData.tax_include == 0) {
            if (findTender) {
              cartItem.price = parseFloat(findTender.pivot.price).toFixed(2);
              cartItem.pricelookup_cartItem_price = cartItem.price;
              let into = cartItem.price * cartItem.quantity;
              cartItem.calPrice = into.toFixed(2);
            } else {
              cartItem.price = parseFloat(cartItem.standard_price).toFixed(2);
              cartItem.pricelookup_cartItem_price = parseFloat(
                cartItem.standard_price
              ).toFixed(2);
              let into = cartItem.price * cartItem.quantity;
              cartItem.calPrice = into.toFixed(2);
            }
          } else {
            if (findTender) {
              cartItem.price = parseFloat(
                findTender.pivot.tax_include_price
              ).toFixed(2);
              cartItem.pricelookup_cartItem_price = cartItem.price;
              let into = cartItem.price * cartItem.quantity;
              cartItem.calPrice = into.toFixed(2);
            } else {
              cartItem.price = parseFloat(cartItem.tax_include_price).toFixed(
                2
              );
              cartItem.pricelookup_cartItem_price = parseFloat(
                cartItem.tax_include_price
              ).toFixed(2);
              let into = cartItem.price * cartItem.quantity;
              cartItem.calPrice = into.toFixed(2);
            }
          }
        } else {
          if (this.storeDetailData.tax_include == 0) {
            if (findTender) {
              cartItem.price = parseFloat(findTender.pivot.price).toFixed(2);
              cartItem.pricelookup_cartItem_price = cartItem.price;
              let into =
                (parseFloat(cartItem.price) + parseFloat(cartItem.addOnprice)) *
                cartItem.quantity;
              cartItem.calPrice = into.toFixed(2);
            } else {
              cartItem.price = parseFloat(cartItem.standard_price).toFixed(2);
              cartItem.pricelookup_cartItem_price = parseFloat(
                cartItem.standard_price
              ).toFixed(2);
              let into =
                (parseFloat(cartItem.price) + parseFloat(cartItem.addOnprice)) *
                cartItem.quantity;
              cartItem.calPrice = into.toFixed(2);
            }
          } else {
            if (findTender) {
              cartItem.price = parseFloat(
                findTender.pivot.tax_include_price
              ).toFixed(2);
              cartItem.pricelookup_cartItem_price = cartItem.price;
              let into =
                (parseFloat(cartItem.price) + parseFloat(cartItem.addOnprice)) *
                cartItem.quantity;
              cartItem.calPrice = into.toFixed(2);
            } else {
              cartItem.price = parseFloat(cartItem.tax_include_price).toFixed(
                2
              );
              cartItem.pricelookup_cartItem_price = parseFloat(
                cartItem.tax_include_price
              ).toFixed(2);
              let into =
                (parseFloat(cartItem.price) + parseFloat(cartItem.addOnprice)) *
                cartItem.quantity;
              cartItem.calPrice = into.toFixed(2);
            }
          }
        }
        if (
          (cartItem.add_group_id == 0 && cartItem.remove_group_id == 0) ||
          (cartItem.add_group_id == undefined &&
            cartItem.remove_group_id == undefined)
        ) {
          sub_total += parseFloat(cartItem.price) * parseInt(cartItem.quantity);
          item_total +=
            parseFloat(cartItem.price) * parseInt(cartItem.quantity);
        } else {
          sub_total += parseFloat(cartItem.calPrice);
          item_total += parseFloat(cartItem.calPrice);
        }

        let extra_tax = cartItem?.extra_tax;
        let extraTaxAmount = 0;
        if (extra_tax && cartItem?.extra_tax?.length > 0) {
          var extraTaxArray = [];
          extraTaxArray = extra_tax.filter(
            (x) => x.tender_profiles_store_id == selectedTender.id
          );
          extraTaxArray.forEach((extra_tax_element) => {
            let cal = 0;
            if (parseInt(extra_tax_element.tax_store.tax_type) == 1) {
              if (parseInt(cartItem.addon_variation_combine) != 1) {
                if (
                  parseInt(cartItem.add_group_id) == 0 ||
                  parseInt(cartItem.remove_group_id) == 0
                ) {
                  let per = 0;
                  // let findTender = undefined;
                  if (findTender) {
                    let taxPrice =
                      Number(findTender.pivot.tax_include_price) *
                      cartItem.quantity;
                    per =
                      (taxPrice *
                        parseFloat(extra_tax_element.tax_store.tax_value)) /
                      100;
                  } else {
                    let taxPrice =
                      Number(cartItem.tax_include_price) * cartItem.quantity;
                    if (findTender) {
                      taxPrice =
                        Number(findTender.pivot.tax_include_price) *
                        cartItem.pricelookup_qty;
                    }
                    per =
                      (taxPrice *
                        parseFloat(extra_tax_element.tax_store.tax_value)) /
                      100;
                  }
                  cal += per;
                } else {
                  let per = 0;
                  if (
                    cartItem.add_group_id > 0 ||
                    cartItem.remove_group_id > 0
                  ) {
                    if (cartItem?.addOnItemAry?.length > 0) {
                      let cal = 0;
                      cartItem.addOnItemAry.forEach((element) => {
                        cal += parseFloat(element.tax_include_price);
                      });
                      // let findTender = undefined;
                      let taxPrice =
                        (Number(cartItem.tax_include_price) + cal) *
                        cartItem.quantity;
                      if (findTender) {
                        taxPrice =
                          (Number(findTender.pivot.tax_include_price) + cal) *
                          cartItem.quantity;
                      }
                      per =
                        (taxPrice *
                          parseFloat(extra_tax_element.tax_store.tax_value)) /
                        100;
                    } else {
                      // let findTender = undefined;
                      let taxPrice =
                        Number(cartItem.tax_include_price) * cartItem.quantity;
                      if (findTender) {
                        taxPrice =
                          Number(findTender.pivot.tax_include_price) *
                          cartItem.quantity;
                      }
                      per =
                        (taxPrice *
                          parseFloat(extra_tax_element.tax_store.tax_value)) /
                        100;
                    }
                  } else {
                    let findTender = undefined;
                    if (findTender) {
                      let taxPrice =
                        Number(findTender.pivot.tax_include_price) *
                        cartItem.quantity;
                      per =
                        (taxPrice *
                          parseFloat(extra_tax_element.tax_store.tax_value)) /
                        100;
                    } else {
                      let taxPrice =
                        Number(cartItem.tax_include_price) * cartItem.quantity;
                      per =
                        (taxPrice *
                          parseFloat(extra_tax_element.tax_store.tax_value)) /
                        100;
                    }
                  }
                  cal += per;
                }
              } else {
                let size = cartItem.size;
                let sum = 0;
                let per = 0;
                sum += parseFloat(size.tax_include_price);
                cartItem.store_addons.forEach((addon) => {
                  if (addon.selected) {
                    sum += parseFloat(addon.tax_include_price);
                  }
                });
                let taxPrice = Number(sum) * cartItem.pricelookup_qty;
                per =
                  (taxPrice *
                    parseFloat(extra_tax_element.tax_store.tax_value)) /
                  100;
                cal += per;
              }
            } else {
              let per = parseInt(extra_tax_element.tax_store.tax_value);
              cal = per;
            }
            sub_total += cal;
            extra_tax_element.tax_cal = cal;
            extra_tax_element.tax_cal1 = cal;
            extra_tax_element.standard_price = cartItem.standard_price;
            extra_tax_element.tax_include_price = cartItem.tax_include_price;
            extra_tax_element.display_name =
              extra_tax_element.tax_store.display_name;
            extra_tax_element.type = 1;
            taxList.push(extra_tax_element);
            extraTaxAmount += cal;
          });
          this.total_extra_tax = extraTaxAmount.toFixed(2);
        }
        // console.log('cartItem',cartItem);
        if (cartItem?.store_tax?.length > 0) {
          cartItem.store_tax.forEach((element) => {
            let cal = 0;
            if (parseInt(element.tax_type) == 1) {
              if (parseInt(cartItem.addon_variation_combine) != 1) {
                if (
                  parseInt(cartItem.add_group_id) == 0 ||
                  parseInt(cartItem.remove_group_id) == 0
                ) {
                  let per = 0;
                  // let findTender = undefined;
                  if (findTender) {
                    let taxPrice =
                      (Number(findTender.pivot.tax_include_price) +
                        Number(extraTaxAmount)) *
                      cartItem.quantity;
                    per = (taxPrice * parseFloat(element.tax_value)) / 100;
                  } else {
                    let taxPrice =
                      Number(cartItem.tax_include_price) * cartItem.quantity;
                    if (findTender) {
                      taxPrice =
                        (Number(findTender.pivot.tax_include_price) +
                          Number(extraTaxAmount)) *
                        cartItem.pricelookup_qty;
                    }
                    per = (taxPrice * parseFloat(element.tax_value)) / 100;
                  }
                  cal += per;
                } else {
                  let per = 0;
                  if (
                    cartItem.add_group_id > 0 ||
                    cartItem.remove_group_id > 0
                  ) {
                    if (cartItem?.addOnItemAry?.length > 0) {
                      let cal = 0;
                      cartItem.addOnItemAry.forEach((element) => {
                        cal += parseFloat(element.tax_include_price);
                      });

                      // let findTender = undefined;
                      let taxPrice =
                        (Number(cartItem.tax_include_price) +
                          Number(extraTaxAmount) +
                          cal) *
                        cartItem.quantity;
                      if (findTender) {
                        taxPrice =
                          (Number(findTender.pivot.tax_include_price) +
                            Number(extraTaxAmount) +
                            cal) *
                          cartItem.quantity;
                      }
                      per = (taxPrice * parseFloat(element.tax_value)) / 100;
                    } else {
                      // let findTender = undefined;
                      let taxPrice =
                        (Number(cartItem.tax_include_price) +
                          Number(extraTaxAmount)) *
                        cartItem.quantity;
                      if (findTender) {
                        taxPrice =
                          (Number(findTender.pivot.tax_include_price) +
                            Number(extraTaxAmount)) *
                          cartItem.quantity;
                      }
                      per = (taxPrice * parseFloat(element.tax_value)) / 100;
                    }
                  } else {
                    // let findTender = undefined
                    if (findTender) {
                      let taxPrice =
                        (Number(findTender.pivot.tax_include_price) +
                          Number(extraTaxAmount)) *
                        cartItem.quantity;
                      per = (taxPrice * parseFloat(element.tax_value)) / 100;
                    } else {
                      let taxPrice =
                        (Number(cartItem.tax_include_price) +
                          Number(extraTaxAmount)) *
                        cartItem.quantity;
                      per = (taxPrice * parseFloat(element.tax_value)) / 100;
                    }
                  }
                  cal += per;
                }
              } else {
                let size = cartItem.size;
                let sum = 0;
                let per = 0;
                sum +=
                  parseFloat(size.tax_include_price) + Number(extraTaxAmount);
                cartItem.store_addons.forEach((addon) => {
                  if (addon.selected) {
                    sum += parseFloat(addon.tax_include_price);
                  }
                });
                let taxPrice = Number(sum) * cartItem.pricelookup_qty;
                per = (taxPrice * parseFloat(element.tax_value)) / 100;
                cal += per;
              }
            } else {
              let per = parseInt(element.tax_value);
              cal = per;
            }
            if (this.storeDetailData.tax_include == 1) {
              sub_total += cal;
            }
            element.tax_cal = cal;
            element.tax_cal1 = cal;
            element.standard_price = cartItem.standard_price;
            element.tax_include_price = cartItem.tax_include_price;
            element.type = 0;
            taxList.push(element);
          });
        }

        let taxC = 0;
        let tax_value;
        taxList.forEach((tax) => {
          taxC += tax.tax_cal;
          if (tax.tax_type == '1') {
            tax_value = tax.tax_value + ' %';
          } else {
            tax_value = tax.tax_value + ' ₹';
          }
        });
        let mycal = {
          amt: taxC.toFixed(2),
          tax_value: tax_value,
        };
        this.taxDisplay = mycal.amt;
        var tempaddOnItemAry = [];
        this.addOnItemAry = [];
        cartItem.add_group_id = 0;
        if (cartItem?.addOnItemAry?.length > 0) {
          cartItem.add_group_id = 1;
        }
        this.addOnItemAry = cartItem.addOnItemAry;
        if (this.addOnItemAry) {
          this.addOnItemAry.forEach((element) => {
            var data = {
              addons_id: element.id,
              ingredient_id: element.ingredient_id,
              group_id: element.group_id,
              name: element.name,
              addons_name: element.name,
              price: element.price,
              addons_price: element.price,
              uom_id: element.uom,
              uom_value: element.uom_value,
              tax_include_price: element.tax_include_price,
              pricelookup_id: element.pricelookup_id,
              pricelookup_variation_id: element.pricelookup_variation_id,
              standardaddons_id: element.standardaddons_id,
            };
            tempaddOnItemAry.push(data);
          });
        }
        this.addOnItemAry = tempaddOnItemAry;
        cartItem.addOnItemAry = tempaddOnItemAry;
        // console.log('cartItem.addOnItemAry',cartItem.addOnItemAry);
        var tempremoveItemAry = [];
        this.removeItemAry = [];
        cartItem.remove_group_id = 0;
        cartItem.remove_group_id = 0;
        if (cartItem?.removeItemAry?.length > 0) {
          (cartItem.remove_group_id = 1), (cartItem.is_advance_ingredient = 1);
        }
        this.removeItemAry = cartItem.removeItemAry;
        if (this.removeItemAry) {
          this.removeItemAry.forEach((element) => {
            var data = {
              addons_id: element.id,
              ingredient_id: element.ingredient_id,
              group_id: element.group_id,
              name: element.name,
              addons_name: element.name,
              price: element.price,
              addons_price: element.price,
              uom_id: element.uom,
              uom_value: element.uom_value,
              tax_include_price: element.tax_include_price,
              pricelookup_id: element.pricelookup_id,
              pricelookup_variation_id: element.pricelookup_variation_id,
              standardaddons_id: element.standardaddons_id,
            };
            tempremoveItemAry.push(data);
          });
        }

        this.removeItemAry = tempremoveItemAry;
        cartItem.removeItemAry = tempremoveItemAry;
      });

      this.taxDisplay = this.finalTax;
      this.finalTax = [];
      this.total_tax = 0;

      taxList.forEach((tax) => {
        if (this.finalTax) {
          let index = this.finalTax.findIndex((x) => x.id === tax.id);
          if (index != -1) {
            this.finalTax[index].tax_cal += tax.tax_cal;
          } else {
            this.finalTax.push(tax);
          }
        } else {
          this.finalTax.push(tax);
        }
        this.total_tax += tax.tax_cal;
      });

      this.total_tax = this.total_tax.toFixed(2);
      this.itemTotal = item_total.toFixed(2);

      if (this.deliveryBtn == false) {
        this.subTotal = sub_total.toFixed(2);
        this.grandAmount = sub_total.toFixed(2);
        this.paymentAmount = Number(
          (this.grandAmount * Number(100)).toFixed(2)
        );
      } else {
        var data = Number(sub_total) + Number(this.distance_total);
        this.subTotal = data.toFixed(2);
        this.grandAmount = data.toFixed(2);
        this.paymentAmount = Number(
          (this.grandAmount * Number(100)).toFixed(2)
        );
      }
    } else {
      this.cartData = [];
    }
  }

  // openProceedModal() {
  //   this.spinner.show();
  //   var is_store_closed = localStorage.getItem('is_store_closed');
  //   let text = '    ' + this.userData.name;
  //   let result = text.trim();
  //   //console.log('result',result);
  //   if (is_store_closed == '1') {
  //     this.toastr.error(this.translate.instant('Store is closed now'));
  //     this.spinner.hide();
  //     return;
  //   }
  //   if (result == '' || result == undefined || result == 'undefined') {
  //     this.toastr.error(this.translate.instant('Please enter your name'));
  //     this.spinner.hide();
  //     return;
  //   }
  //   if (
  //     this.pickupBtn == true &&
  //     this.decodeData.table_id == 0 &&
  //     (this.decodeData.type == 0 || this.decodeData.type == 2)
  //   ) {
  //     if (
  //       this.licence_plate == '' ||
  //       this.licence_plate == undefined ||
  //       this.licence_plate == 'undefined'
  //     ) {
  //       this.toastr.error(
  //         this.translate.instant(
  //           'Please enter your identity information or Licence Plate'
  //         )
  //       );
  //       this.spinner.hide();
  //       return;
  //     }
  //   }
  //   if (
  //     this.deliveryBtn == true &&
  //     this.decodeData.table_id == 0 &&
  //     (this.decodeData.type == 0 || this.decodeData.type == 2) &&
  //     this.storeDetailData.delivery_range != 0
  //   ) {
  //     if (this.temp_distance_total > this.storeDetailData.delivery_range) {
  //       this.toastr.error(
  //         this.translate.instant(
  //           'Sorry we are not delivering order in your area'
  //         )
  //       );
  //       this.spinner.hide();
  //       return;
  //     }
  //   }
  //   if (
  //     this.tempList.length == 0 &&
  //     this.decodeData.table_id == 0 &&
  //     this.deliveryBtn == true &&
  //     (this.decodeData.type == 0 || this.decodeData.type == 2)
  //   ) {
  //     this.toastr.error(this.translate.instant('Please add address'));
  //     this.spinner.hide();
  //     return;
  //   } else {
  //     document.getElementById('openModalButton').click();
  //     this.updateProfile();
  //     localStorage.setItem('notetext', this.notetext.info ?? '');
  //     localStorage.setItem('licenceplate', this.licence_plate ?? '');
  //     this.spinner.hide();
  //   }
  // }

  openProceedModal() {
    this.continueOrderFlag = 0;
    this.spinner.show();
    var is_store_closed = localStorage.getItem('is_store_closed');
    let text = '    ' + this.userData.name;
    let result = text.trim();

    if (is_store_closed == '1') {
      this.toastr.error(this.translate.instant('Store is closed now'));
      this.spinner.hide();
      return;
    }

    if (result == '' || result == undefined || result == 'undefined') {
      this.toastr.error(this.translate.instant('Please enter your name'));
      this.spinner.hide();
      return;
    }

    if (
      this.pickupBtn == true &&
      this.decodeData.table_id == 0 &&
      (this.decodeData.type == 0 || this.decodeData.type == 2)
    ) {
      if (this.licence_plate == '' || this.licence_plate == undefined || this.licence_plate == 'undefined') {
        this.toastr.error(
          this.translate.instant('Please enter your identity information or Licence Plate')
        );
        this.spinner.hide();
        return;
      }
    }

    if (
      this.deliveryBtn == true &&
      this.decodeData.table_id == 0 &&
      (this.decodeData.type == 0 || this.decodeData.type == 2) &&
      this.storeDetailData.delivery_range != 0
    ) {
      if (this.temp_distance_total > this.storeDetailData.delivery_range) {
        this.toastr.error(
          this.translate.instant('Sorry we are not delivering order in your area')
        );
        this.spinner.hide();
        return;
      }
    }

    if (
      this.tempList.length == 0 &&
      this.decodeData.table_id == 0 &&
      this.deliveryBtn == true &&
      (this.decodeData.type == 0 || this.decodeData.type == 2)
    ) {
      this.toastr.error(this.translate.instant('Please add address'));
      this.spinner.hide();
      return;
    } else {
      document.getElementById('openModalButton').click();
      this.updateProfile();
      localStorage.setItem('notetext', this.notetext.info ?? '');
      localStorage.setItem('licenceplate', this.licence_plate ?? '');
      this.spinner.hide();
    }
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
              (error) => { }
            );
          } else if (permission.state === 'denied') {
            this.toastr.error(
              this.translate.instant('please allow location permission')
            );
          }
        })
        .catch((error) => { });
    } else {
    }
  }

  getLocation() {
    window.navigator.geolocation.getCurrentPosition(
      (position) => { },
      (error) => { }
    );
  }

  // continueOrder() {
  //   this.continueOrderFlag = 1;
  //   this.spinner.show();
  //   var is_store_closed = localStorage.getItem('is_store_closed');
  //   if (is_store_closed == '1') {
  //     this.toastr.error(this.translate.instant('Store is closed now'));
  //     this.spinner.hide();
  //     return;
  //   }
  //   this.ternder_types = this.storeDetailData.ternder_types;
  //   var continues_tender_type = [];
  //   this.ternder_types.forEach((element) => {
  //     if (element.type == 0) {
  //       continues_tender_type.push(element);
  //     }
  //   });
  //   this.order_type_id = continues_tender_type[0].id;
  //   this.order_type_name = continues_tender_type[0].name;
  //   this.placeOrder();
  // }

  continueOrder() {
    this.continueOrderFlag = 1;
    this.spinner.show();

    // STORE CLOSE CHECK
    var is_store_closed = localStorage.getItem('is_store_closed');
    if (is_store_closed == '1') {
      this.toastr.error(this.translate.instant('Store is closed now'));
      this.spinner.hide();
      return;
    }

    this.ternder_types = this.storeDetailData.ternder_types;
    var continues_tender_type = [];
    this.ternder_types.forEach((element) => {
      if (element.type == 0) {
        continues_tender_type.push(element);
      }
    });
    this.order_type_id = continues_tender_type[0].id;
    this.order_type_name = continues_tender_type[0].name;
    this.placeOrder();
  }

  onlinePayment() {
    if (this.myfatoorah == 1) {
      this.get_payment_options();
    }
  }

  setTenderProfile(tender) {
    this.tender_profile_id = this.storeDetailData?.ternder_profile?.id;
    this.tender_profile_name = this.storeDetailData?.ternder_profile?.name;
    this.payment_status = 1;
    if (tender.type == 1) {
      this.paymentType = 1;
      this.upiPayment = 1;
      this.order_type_id = tender.id;
      this.order_type_name_data = tender.name;
      // this.business_payment = tender.business_payment;
      this.business_payment = tender.store_payment; // New chnages According to sumit
      this.business_payment.forEach((element) => {
        if (element.status == 1 && element.name == 'stripe') {
          this.loadStripe();
        }
        if (element.status == 1 && element.name == 'myfatoorah') {
          this.get_payment_options();
        }
        // if (element.status == 1 && element.name == 'smobilepay') {
        //   this.get_s_payment_options();
        // }
      });
    } else {
      this.order_type_id = tender.id;
      this.order_type_name_data = tender.name;
      this.payment_status = 1;
      this.paymentType = 0;
      this.cashPayment = 1;
    }
  }

  setPayment(payment) {
    console.log('payment', payment)
    if (payment.name == 'myfatoorah' && payment.status == 1) {
      this.fatoorahPaymentKey = payment.key_id_sanbox;
      this.business_payments_id = payment.id;
      this.business_payments_name = payment.name;
      localStorage.setItem('fatoorah_id', payment.id);
      localStorage.setItem('fatoorah_name', payment.name);
      this.tenderTypes.id = payment.id;
      this.myfatoorah = 1;
    } else if (payment.name == 'stripe' && payment.status == 1) {
      this.stripe = 1;
      this.razorpay = 0;
      this.paytm = 0;
      this.smobilepay = 0;
      this.stripePaymentKey = payment.key_id_sanbox;
      this.business_payments_id = payment.id;
      this.business_payments_name = payment.name;
      this.tenderTypes.id = payment.id;
      this.paymentMethod();
    } else if (payment.name == 'razor_pay' && payment.status == 1) {
      this.stripe = 0;
      this.paytm = 0;
      this.smobilepay = 0;
      this.razorpay = 1;
      this.razorPaymentKey = payment.key_id_sanbox;
      this.business_payments_id = payment.id;
      this.business_payments_name = payment.name;
      this.tenderTypes.id = payment.id;
      this.paymentMethod();
    } else if (payment.name == 'smobilepay' && payment.status == 1) {
      this.getMerchant();
      this.getServiceNumber();
      this.stripe = 0;
      this.paytm = 0;
      this.razorpay = 0;
      this.smobilepay = 1;
      this.smobilepayPaymentKey = payment.key_id_sanbox;
      this.business_payments_id = payment.id;
      this.business_payments_name = payment.name;
      this.tenderTypes.id = payment.id;
      this.paymentMethod();
    } else if (payment.name == 'mamonipay' && payment.status == 1) {   // <-- NEW gateway
      this.stripe = 0;
      this.razorpay = 0;
      this.smobilepay = 0;
      this.paytm = 0;
      this.mamonipay = 1;
      this.mamonipayPaymentKey = payment.key_id_sanbox;
      this.business_payments_id = payment.id;
      this.business_payments_name = payment.name;
      this.tenderTypes.id = payment.id;
      this.paymentMethod();
    } else {
      this.stripe = 0;
      this.razorpay = 0;
      this.smobilepay = 0;
      this.paytm = 1;
      this.paytmPaymentKey = payment.key_id_sanbox;
      this.business_payments_id = payment.id;
      this.business_payments_name = payment.name;
      this.tenderTypes.id = payment.id;
      this.paymentMethod();
    }
  }

  checkTableThen(action: 'continue' | 'proceed') {

    // ⛔ FIRST CHECK MINIMUM ORDER VALUE
    const minValue = Number(this.decodeData.minimum_order_value);

    if (
      this.decodeData.table_id != 0 &&
      this.storeDetailData.is_running_order == 1 &&
      minValue > 0 &&
      this.subTotal < minValue
    ) {
      this.toastr.error(this.translate.instant(`Minimum order amount is ₹ ${minValue}`));
      return;   // STOP — no API call
    }

    // CHECK ONLY FOR TABLE ORDERS AFTER VALID MINIMUM VALUE
    if (this.decodeData.table_id != 0 && this.storeDetailData.is_running_order == 1) {

      this.spinner.show();

      const payload = {
        store_id: localStorage.getItem('store_id'),
        table_id: this.decodeData.table_id
      };

      this.mainService.checkTableStatus(payload).subscribe(
        (res: any) => {
          this.spinner.hide();

          if (res?.data?.allow_to_order === true) {
            if (action === 'continue') {
              this.continueOrder();
            } else {
              this.openProceedModal();
            }
          } else {
            this.toastr.error(res?.message || 'Table is not available right now');
          }
        },
        (err) => {
          this.spinner.hide();
          this.toastr.error('Unable to verify table status');
        }
      );

    } else {
      // NOT A TABLE ORDER — NO NEED TO CALL API
      if (action === 'continue') {
        this.continueOrder();
      } else {
        this.openProceedModal();
      }
    }
  }

}
