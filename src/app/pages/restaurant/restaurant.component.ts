import { Component, ElementRef, OnInit, ViewChild, Inject, Renderer2, TemplateRef, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { appConfig } from 'src/app/app-config';
import { DataPassingService } from 'src/app/services/data-passing.service';
import { LocalService } from 'src/app/services/local.service';
import { MainService } from 'src/app/services/main.service';
import { Config } from '../types';
import { CollapseDirective } from 'ngx-bootstrap/collapse';
import { DOCUMENT } from '@angular/common';
import { SeoService } from 'src/app/services/seo.service';
import { TranslateService } from '@ngx-translate/core';
import { ModalDirective } from 'ngx-bootstrap/modal';
import { BsModalService, BsModalRef } from 'ngx-bootstrap/modal';
import { MapsAPILoader } from '@agm/core';
import Fuse from 'fuse.js';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-restaurant',
  templateUrl: './restaurant.component.html',
  styleUrls: ['./restaurant.component.css']
})
export class RestaurantComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();
  fuse: any;

  @ViewChild('closebutton') closebutton;
  options: Config = { multi: false };
  config: Config;
  menu: any = []
  restData: any = {};
  isCollapsed: boolean = true;
  cartData: any = [];
  currency_symbol: any;
  storeData = [];
  localstoreData: any = {};
  pluMenuData = [];
  store;
  store_id: any;
  isShown: boolean = false;
  token: any;
  storeDetailData: any = {}
  currentYear: number = new Date().getFullYear();
  storeLogo: any;
  loaded: Boolean = false;
  pluMenuItems: any = []
  homeData: any = {}
  featuredList: any = []
  bannerList: any = []
  langauge: any;
  businessData: any = {};
  errorMessage: string;

  // Popular Slider

  sliderPopularEn =
    {
      slidesToShow: 4,
      slidesToScroll: 4,
      arrow: true,
      infinite: true,
      ltr: true,
      responsive: [
        {
          breakpoint: 1024,
          settings: {
            arrow: false,
            slidesToShow: 4,
            slidesToScroll: 4,
          }
        },
        {
          breakpoint: 600,
          settings: {
            arrow: false,
            slidesToShow: 3,
            slidesToScroll: 3
          }
        },
        {
          breakpoint: 480,
          settings: {
            arrow: false,
            slidesToShow: 2,
            slidesToScroll: 2
          }
        }

      ]
    }

  sliderPopularAr =
    {
      slidesToShow: 4,
      slidesToScroll: 4,
      arrow: true,
      infinite: true,
      rtl: true,
      responsive: [
        {
          breakpoint: 1024,
          settings: {
            arrow: false,
            slidesToShow: 4,
            slidesToScroll: 4,
          }
        },
        {
          breakpoint: 600,
          settings: {
            arrow: false,
            slidesToShow: 3,
            slidesToScroll: 3
          }
        },
        {
          breakpoint: 480,
          settings: {
            arrow: false,
            slidesToShow: 2,
            slidesToScroll: 2
          }
        }

      ]
    }

  // Categories Slider

  sliderCategoriesEn =
    {
      slidesToShow: 6,
      slidesToScroll: 6,
      arrow: true,
      infinite: false,
      ltr: true,
      responsive: [
        {
          breakpoint: 1024,
          settings: {
            arrow: true,
            slidesToShow: 4,
            slidesToScroll: 4,
          }
        },
        {
          breakpoint: 600,
          settings: {
            arrow: true,
            slidesToShow: 3,
            slidesToScroll: 3
          }
        },
      ]
    }

  sliderCategoriesAr =
    {
      slidesToShow: 4,
      slidesToScroll: 4,
      arrow: false,
      infinite: false,
      rtl: true,
      responsive: [
        {
          breakpoint: 1024,
          settings: {
            slidesToShow: 4,
            slidesToScroll: 4,
          }
        },
        {
          breakpoint: 600,
          settings: {
            slidesToShow: 3,
            slidesToScroll: 3
          }
        },
      ]
    }


  sliderBannerEn = {
    slidesToShow: 1,
    slidesToScroll: 1,
    arrow: false,
    ltr: true,
    autoplay: true
  };

  sliderBannerAr = {
    slidesToShow: 1,
    slidesToScroll: 1,
    arrow: false,
    rtl: true,
    autoplay: true
  };

  temppluMenuData: any = [];
  temperpluMenuData: any = [];
  tempFeaturedList: any = [];
  searchPluMenuData: any = [];
  @ViewChild('searchplubox') searchElement: ElementRef;
  allItems: any = [];
  table_name: any;
  totalQuantity = 0;
  is_store_closed: any;
  pos_header_message_color: any;
  cartitem: boolean = false;
  selectedItem: any;
  selectedProduct: any = {};
  productData: any = {};
  addOnItemAry = [];
  removeItemAry = [];
  finalCalPrice: any;
  showFinalPrice: any;
  decodeData: any = {};
  addOnsTotal: number = 0;
  searchMenuItems: any = []
  textboxname;
  code: any;
  checkminconditiontrue = true;
  addOnData: any = []
  removeaddOnData: any = []
  isCollapsed1: boolean = false;
  public addgroup_option: any = []
  public parent_group: any = []
  public newPluStructureData: any = {};
  fromEdit: number = 0;
  selectedFirstlevelDataIndex = 0
  selectedsecondlevelData: any = {};
  secondlevelDataSelectedIndex = 0;
  selectedfirstlevelData: any = {}
  cartObjSelected: any = {};
  indexCart = 0;
  countryListData: any = [];
  addNewStructure: any;
  deviceStore: any;
  time_type: any;
  public addBtn = false;
  modalRef: BsModalRef;
  @ViewChild('searchplubox') searchplubox: ElementRef;
  mobileHeader: any = sessionStorage.getItem('mobileHeader') ?? '0'
  business_logo: any;
  productFirstLevelData: any = {}
  productSecondLevelData: any = {}
  language: any;
  tempSelectedProduct: any = {}
  loadingdata: boolean = false;

  latitude: any;
  longitude: any;
  zoom: number;
  address: any;
  private geoCoder;
  selectedStore: any;
  cartLength: any = 0;

  constructor(
    private modalService: BsModalService,
    public localService: LocalService,
    public mainService: MainService,
    public toster: ToastrService,
    public router: Router,
    public dataPassService: DataPassingService,
    public route: ActivatedRoute,
    private spinner: NgxSpinnerService,
    private elementRef: ElementRef,
    private _seoService: SeoService,
    private renderer: Renderer2,
    public translate: TranslateService,
    private toastr: ToastrService,
    private mapsAPILoader: MapsAPILoader,

    @Inject(DOCUMENT) private document: Document
  ) {
    this.language = localStorage.getItem("language");
  }

  // updateUrl(event) {
  //   if (localStorage.getItem('storeLogo')) {
  //     event.target.src = localStorage.getItem('storeLogo')
  //   }
  // }

  updateUrl(event: any) {
    // stop infinite error loop
    event.target.onerror = null;

    const fallbackLogo = localStorage.getItem('storeLogo')
      || 'assets/img/default.png';

    event.target.src = fallbackLogo;
  }


  getBackgroundImage(imagePath: string | undefined) {
    if (localStorage.getItem('storeLogo')) {
      var storelogo = localStorage.getItem('storeLogo')
    }
    if (!imagePath || imagePath === 'unknown') {
      //console.log('`url(${storelogo})`111', `url(${storelogo})`);
      return `url(${storelogo})`;
    } else {
      // Check if the image URL is valid and can be loaded
      const img = new Image();
      img.src = imagePath;
      if (img.complete) {
        //console.log('`url(${storelogo})`222', `url(${imagePath})`);
        return `url(${imagePath})`;
      } else {
        // Use the fallback image if the image URL is invalid
        // console.log('`url(${storelogo})`333', `url(${storelogo})`);
        return `url(${storelogo})`;
      }
    }
  }


  toggleCollapse(item: any) {
    item.state = !item.state;
  }

  collapsed(event: CollapseDirective) {
  }

  expanded(event: CollapseDirective) {
  }

  collapsed1(event: CollapseDirective) {
  }

  expanded1(event: CollapseDirective) {
  }

  toggleCollapse1(item: any) {
    item.state = !item.state;
  }

  ngOnInit() {
    if (localStorage.getItem('storeList')) {
      this.storeData = JSON.parse(localStorage.getItem('storeList'))
    }
    (async () => {
      var str = location.pathname;
      var newStr = str.replace('/', '');
      this.code = (newStr);
      var localstorageCode = localStorage.getItem('code')
      let decoded = false;
      if (appConfig.myRoutes.findIndex(item => item === this.code) != -1) {
      } else {
        if (!localStorage.getItem('store_id') || this.code != localstorageCode) {
          await this.decodetable();
          decoded = true;
        }
      }
      this.token = this.localService.getJsonValue('user_token');
      JSON.parse(localStorage.getItem('user_token'))
      var s21 = document.createElement("script");
      s21.type = "text/javascript";
      s21.src = "assets/js/osahan.js";
      this.elementRef.nativeElement.appendChild(s21);
      if (localStorage.getItem('decodeStoreData')) {
        var data = JSON.parse(localStorage.getItem('decodeStoreData'))
        this.decodeData = data
        this.loadingdata = true;
      }
      if (!decoded && localStorage.getItem('store_id') != null) {
        await this.storeDetail();
      }
      this.storeLogo = localStorage.getItem('storeLogo')
      this.currency_symbol = localStorage.getItem('currency_symbol');
      this.pos_header_message_color = localStorage.getItem('pos_header_message_color');
      var business_logo = localStorage.getItem('businessLogo')
      if (business_logo) {
        this.business_logo = business_logo
      }
    })();
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  decodetable(): Promise<void> {
    return new Promise((resolve) => {
      var data = {
        "code": this.code
      }
      this.spinner.show();
      this.mainService.decodetable(data)
        .pipe(takeUntil(this.destroy$))
        .subscribe(
          async res => {
            if (res.status == 1) {
              localStorage.removeItem('decodeStoreData')
              localStorage.removeItem('table_id')
              localStorage.removeItem('table_name')
              localStorage.removeItem('cartItems')
              localStorage.removeItem('store_id')
              localStorage.removeItem('language')
              localStorage.removeItem('is_store_closed')
              localStorage.removeItem('pos_header_message_color')
              localStorage.removeItem('storeLogo')
              localStorage.removeItem('currency_code')
              localStorage.removeItem('business_id')
              localStorage.removeItem('currency_symbol')
              localStorage.removeItem('store_name')
              localStorage.removeItem('plumenuItem')
              localStorage.removeItem('store_detail')
              localStorage.removeItem('order_no')
              localStorage.removeItem('payment_status')
              localStorage.removeItem('store_order_id')
              localStorage.removeItem('terminal_id')
              this.allItems = []
              this.temppluMenuData = []
              this.pluMenuItems = []
              this.storeDetailData = {}
              this.homeData = {}
              this.bannerList = []
              this.tempFeaturedList = []
              this.searchMenuItems = []

              this.localstoreData = res.data
              localStorage.setItem('code', this.code)
              localStorage.setItem('decodeStoreData', JSON.stringify(this.localstoreData))
              this.countryList();
              if (this.localstoreData.store_id != '') {
                localStorage.setItem('store_id', this.localstoreData.store_id)
              }
              if (this.localstoreData.table_id != 0) {
                localStorage.setItem('table_id', this.localstoreData.table_id)
                localStorage.setItem('terminal_id', this.localstoreData.terminal_id)
              }
              if (this.localstoreData.table_id != 0) {
                localStorage.setItem('table_name', this.localstoreData.table_name)
              }
              localStorage.setItem('type', this.localstoreData.type)
              if (this.localstoreData.business_id != '') {
                localStorage.setItem('business_id', this.localstoreData.business_id)
              }
              if (localStorage.getItem('store_id') != null) {
                await this.storeDetail();
              }
              if (this.localstoreData.type == 2) {
                // document.getElementById('appModalButton').click();
                if (this.localstoreData.store_list_layout == 0) {
                  this.router.navigate(['/store'])
                } else {
                  if (this.localstoreData.store_list_layout_ordering == 0) {
                    this.getstoreList();
                  } else {
                    if (this.localstoreData.store_list_layout_ordering == 1) {
                      this.mapsAPILoader.load().then(() => {
                        if (localStorage.getItem('business_id')) {
                          this.setCurrentLocation();
                        }
                        this.geoCoder = new google.maps.Geocoder;
                      });
                    }
                  }
                }
              }
              this.spinner.hide();
              resolve();
            } else if (res.status == 2) {
              localStorage.setItem('occupied-message', res.message)
              this.spinner.hide();
              this.router.navigate(['/table-occupied'])
              resolve();
            }
            else {
              this.spinner.hide();
              this.router.navigate(['/not-found'])
              resolve();
            }
          },
          err => {
            this.spinner.hide();
            resolve();
          })
    });
  }

  closeAppModal() {
    this.router.navigate(['/store'])
  }

  isEmpty(obj) {
    for (var key in obj) {
      if (obj.hasOwnProperty(key))
        return false;
    }
    return true;
  }

  openSearchModal() {
    this.searchMenuItems = []
    let search = document.getElementById('searchplubox')
    setTimeout(() => {
      search.focus();
    }, 1000);
  }

  storeDetail(): Promise<void> {
    return new Promise((resolve) => {
      var data = new FormData();
      data.append('store_id', localStorage.getItem('store_id'));
      data.append('profile_type', ' 2');
      data.append('app_type', ' 0');
      this.mainService.storeDetail(data)
        .pipe(takeUntil(this.destroy$))
        .subscribe(
          res => {
            if (res.status == 1) {
              this.storeDetailData = res.data;
              this.selectedStore = Number(localStorage.getItem('store_id'))
              localStorage.setItem('store_detail', JSON.stringify(this.storeDetailData))
              localStorage.setItem('storeLogo', this.storeDetailData.logo)
              localStorage.setItem('currency_symbol', this.storeDetailData.currency_symbol)
              localStorage.setItem('currency_code', this.storeDetailData.currency_code)
              localStorage.setItem('pos_header_message_color', this.storeDetailData.background_color)
              localStorage.setItem('business_id', this.storeDetailData.business_id)
              localStorage.setItem('store_name', this.storeDetailData.name)
              localStorage.setItem('tender_profile', JSON.stringify(this.storeDetailData.ternder_profile))
              this.dataPassService.updateBackgroundColor(this.storeDetailData.background_color);
              this.dataPassService.updateTenderTypeData(this.storeDetailData.ternder_types);
              if (this.storeDetailData.average_delivery_time_type == 0) {
                this.time_type = "min"
              } else {
                this.time_type = "hours"
              }
              if (this.storeDetailData.default_languages.qr_code == 0) {
                if (localStorage.getItem('language') == "" || !localStorage.getItem('language')) {
                  localStorage.setItem('language', this.storeDetailData.primary_language_name)
                  localStorage.setItem('languageType', '0')
                  this.language = localStorage.getItem("language");
                  let htmlTagPrimary = this.document.getElementsByTagName('html')[0] as HTMLHtmlElement;
                  if (this.storeDetailData.primary_language_direction == 0) {
                    htmlTagPrimary.dir = 'ltr';
                  } else {
                    htmlTagPrimary.dir = 'rtl';
                  }
                  this.translate.use(this.storeDetailData.primary_language_name);
                }
              } else {
                if (localStorage.getItem('language') == "" || !localStorage.getItem('language')) {
                  localStorage.setItem('language', this.storeDetailData.secondary_language_name)
                  localStorage.setItem('languageType', '1')
                  this.language = localStorage.getItem("language");
                  let htmlTagPrimary = this.document.getElementsByTagName('html')[0] as HTMLHtmlElement;
                  if (this.storeDetailData.secondary_language_direction == 0) {
                    htmlTagPrimary.dir = 'ltr';
                  } else {
                    htmlTagPrimary.dir = 'rtl';
                  }
                  this.translate.use(this.storeDetailData.secondary_language_name);
                }
              }
              this.currency_symbol = localStorage.getItem('currency_symbol');
              this._seoService.set_mea()
              this.getHomeData();
              this.menu_items();
              this.defaultLanguage();
              if (localStorage.getItem('table_name')) {
                this.table_name = localStorage.getItem('table_name')
              }
              var data = JSON.parse(localStorage.getItem('decodeStoreData'))
              this.decodeData = data
              this.loadingdata = true;
            } else {
              this.router.navigate(['/terminate'])
            }
            resolve();
          },
          error => {
            if (error.status == 0 || error.status == 504) { //Http failure response // 504 Gateway Timeout
              this.toastr.warning('You are offline! Please check your internet connection.');
            } else if (error.status == 404) {
              this.toastr.error('failed to connect');
            }
            resolve();
          })
    });
  }

  getHomeData() {
    var data = new FormData();
    data.append('store_id', localStorage.getItem('store_id'));
    this.mainService.homeData(data)
      .subscribe(
        res => {
          if (res.status == 1) {
            var storeLogo = localStorage.getItem('storeLogo')
            this.homeData = res.data;
            localStorage.setItem('is_store_closed', this.homeData.is_store_closed)
            this.is_store_closed = localStorage.getItem('is_store_closed')
            this.featuredList = this.homeData.item_list
            this.bannerList = this.homeData.banners
            this.bannerList.forEach(element => {
              if (element.banner_image == "" || element.banner_image == null || element.banner_image == "null" || element.banner_image == undefined) {
                element.banner_image = storeLogo
              } else {
                element.banner_image = element.banner_image
              }
            });
            //this.loaded = true;
            this.changeFavicon(this.storeDetailData.logo);
            this._seoService.set_mea()
          }
        },
        error => {
          console.log('error', error);
        })
  }

  scroll(id) {
    document.getElementById(id).scrollIntoView({
      behavior: "smooth",
      block: "start",
      inline: "nearest"
    });
  }

  // setFilteredItems(ev) {
  //   this.searchMenuItems = this.temppluMenuData
  //   const val = ev.target.value
  //   if (val && val.trim() != '') {
  //     this.searchMenuItems = this.allItems.filter((item) => {
  //       item.calPrice = item.standard_price
  //       return (item.name.toLowerCase().indexOf(val.toLowerCase()) > -1);
  //     })
  //   } else {
  //     this.searchMenuItems = []
  //   }
  // }

  async setFilteredItems(ev) {
    const val = ev.target.value ? ev.target.value.trim() : '';
    if (val !== '') {
      if (this.fuse) {
        const results = this.fuse.search(val);
        this.searchMenuItems = results.map((result) => result.item);
      } else {
        this.searchMenuItems = this.allItems.filter(x => x.parent_group.length == 0 && (
          (x.name && x.name.toLowerCase().includes(val.toLowerCase())) || 
          (x.display_name_language2 && x.display_name_language2.toLowerCase().includes(val.toLowerCase()))
        ));
      }
    } else {
      this.searchMenuItems = [];
    }
  }

  onfocus(name) {
    this.textboxname = name;
  }

  passData(cate) {
    this.selectedItem = cate;
    var storeLogo = localStorage.getItem('storeLogo')
    var pluMenuData = JSON.parse(localStorage.getItem('plumenuItem'))
    const index = pluMenuData.findIndex(item => item.name === cate.name);
    pluMenuData.indexOf(index)
    this.temppluMenuData = pluMenuData[index].items
    // console.log('temppluMenuData',this.temppluMenuData);
    this.temppluMenuData.forEach(element => {
      element.calPrice = element.standard_price;
      element.Price = element.standard_price;
      if (element.background_image == '' || element.background_image == undefined) {
        element.background_image = storeLogo;
      }
      if (JSON.parse(this.localService.getCartJsonValue('cartItems'))) {
        this.cartData = JSON.parse(this.localService.getCartJsonValue('cartItems'));
        var status = this.cartData.find(x => x.id === element.id);
        if (status) {
          element.cart_qty = status.quantity
        }
      }
    });
    this.temperpluMenuData = this.temppluMenuData
    this.searchPluMenuData = this.temppluMenuData
  }

  menu_items() {
    this.spinner.show()
    var data = new FormData();
    data.append('store_id', localStorage.getItem('store_id'));
    this.mainService.menu_items(data)
      .pipe(takeUntil(this.destroy$))
      .subscribe(
        res => {
          if (res.status == 1) {
            this.tempFeaturedList = []
            this.pluMenuItems = []
            this.allItems = []
            var allData = res.data
            var storeLogo = localStorage.getItem('storeLogo')
            // this.loaded = true;
            allData.sort((a, b) => a.sorting - b.sorting);
            allData.forEach(element => {
              if (element.background_image == '' || element.background_image == undefined) {
                element.background_image = storeLogo;
              }
              if (element.mobile_status == 1) {
                this.pluMenuItems.push(element)

              }
              var featuredList = element.items;
              featuredList.forEach(data => {
                if (JSON.parse(this.localService.getCartJsonValue('cartItems'))) {
                  this.cartData = JSON.parse(this.localService.getCartJsonValue('cartItems'));
                  var status = this.cartData.find(x => x.id === data.id);
                  if (status) {
                    data.cart_qty = status.quantity
                  }
                }
                if (data.is_featured == 1) {
                  data.calPrice = data.standard_price;
                  data.Price = data.standard_price;
                  if (data.background_image == '' || data.background_image == undefined) {
                    data.background_image = storeLogo;
                  }
                  this.tempFeaturedList.push(data)

                }
                this.allItems.push(data)
              });
            });

            // Pre-build the Fuse.js search index once all items are loaded
            const options = {
              keys: ['name', 'display_name_language2'],
              includeScore: true,
              threshold: 0.3,
            };
            this.fuse = new Fuse(this.allItems.filter(x => x.parent_group.length == 0), options);

            this.spinner.hide()
            this.loaded = true;

            localStorage.setItem('plumenuItem', JSON.stringify(this.pluMenuItems))
            this.passData(this.pluMenuItems[0])
          } else {
            this.spinner.hide()
            this.pluMenuItems = [];
          }
        },
        error => {
          this.spinner.hide()
          console.log(error)
        })
  }

  addToCart(prod) {
    //console.log('prod',prod);
    this.is_store_closed = localStorage.getItem('is_store_closed')
    if (this.is_store_closed == 1) {
      this.toster.error(this.translate.instant("Store is closed now"))
      return;
    } else {
      this.fromEdit = 0;
      prod = this.selectedProduct;
      var localCartItem = this.localService.getCartJsonValue('cartItems')
      if (localCartItem) {
        this.cartData = JSON.parse(this.localService.getCartJsonValue('cartItems'));
      }
      var status = this.cartData.find(x => x.id === prod.id);
      this.localService.setJsonValue('restaurantData', this.restData);
      if (this.isSelected(prod) && this.isVarationsAdd(prod) == true) {
        if (status) {
          this.cartData = JSON.parse(this.localService.getCartJsonValue('cartItems'));
          for (var i in this.cartData) {
            if (this.cartData[i].id == status.id) {
              this.totalQuantity = this.totalQuantity - this.cartData[i].quantity;
              this.cartData[i].quantity = this.cartData[i].quantity + 1;
              this.totalQuantity = this.totalQuantity + this.cartData[i].quantity;
              this.dataPassService.updateCartDataLength(this.totalQuantity);
              this.cartData[i].calDiscount = this.cartData[i].discount * this.cartData[i].quantity;
              this.cartData[i].calPrice = (Number(this.cartData[i].standard_price) * Number(this.cartData[i].quantity)).toFixed(2);
              this.localService.setCartJsonValue("cartItems", JSON.stringify(this.cartData));
              this.dataPassService.updateCartData(this.cartData);
              this.cartData = JSON.parse(this.localService.getCartJsonValue('cartItems'));
              if (this.selectedProduct?.parent_group?.length == 0) {
                var tempquantity = this.temppluMenuData.find(x => x.id === prod.id)
                var tempcount = this.temppluMenuData.indexOf(tempquantity);
                this.temppluMenuData[tempcount].cart_qty = this.cartData[i].quantity
              }
            }
          }
          this.closeMyModal()
        } else {
          this.totalQuantity = this.totalQuantity + 1;
          prod.quantity = 1;
          this.cartData.push(prod);
          this.localService.setCartJsonValue("cartItems", JSON.stringify(this.cartData));
          this.dataPassService.updateCartData(this.cartData);
          this.dataPassService.updateCartDataLength(this.totalQuantity);
          this.cartData = JSON.parse(this.localService.getCartJsonValue('cartItems'));
          if (this.selectedProduct?.parent_group?.length == 0) {
            var tempquantity = this.temppluMenuData.find(x => x.id === prod.id)
            var tempcount = this.temppluMenuData.indexOf(tempquantity);
            this.temppluMenuData[tempcount].cart_qty = 1
          }
          this.closeMyModal()
        }
      } else {
        this.selectedProduct = prod;
        this.totalQuantity = this.totalQuantity + 1;
        prod.quantity = 1;
        let flag = 1;
        if (this.cartData.length > 0) {
          this.cartData.forEach(data => {
            let checkobject: any = {};
            checkobject.addOnItemAry = prod.addOnItemAry;
            checkobject.removeItemAry = prod.removeItemAry;
            checkobject.id = prod.id;
            let checkobject_org: any = {};
            checkobject_org.addOnItemAry = data.addOnItemAry;
            checkobject_org.removeItemAry = data.removeItemAry;
            checkobject_org.id = data.id;
            if (JSON.stringify(checkobject_org) === JSON.stringify(checkobject)) {
              flag = 0;
              data.quantity = data.quantity + 1;
              this.localService.setCartJsonValue("cartItems", JSON.stringify(this.cartData));
              this.dataPassService.updateCartData(this.cartData);
              this.dataPassService.updateCartDataLength(this.totalQuantity);
              this.cartData = JSON.parse(this.localService.getCartJsonValue('cartItems'));
              if (this.selectedProduct?.parent_group?.length == 0) {
                var tempquantity = this.allItems.find(x => x.id === prod.id)
                var tempcount = this.allItems.indexOf(tempquantity);
                this.allItems[tempcount].cart_qty = data.quantity;
                var tempquantity1 = this.temppluMenuData.find(x => x.id === prod.id)
                var tempcount1 = this.temppluMenuData.indexOf(tempquantity1);
                if (tempcount1 != -1) {
                  this.temppluMenuData[tempcount1].cart_qty = data.quantity;
                }
              }
            }
          })
          this.closeMyModal()
        }
        if (flag == 1) {
          this.cartData.push(prod);
          this.localService.setCartJsonValue("cartItems", JSON.stringify(this.cartData));
          this.dataPassService.updateCartData(this.cartData);
          this.dataPassService.updateCartDataLength(this.totalQuantity);
          this.cartData = JSON.parse(this.localService.getCartJsonValue('cartItems'));
          if (this.selectedProduct?.parent_group?.length == 0) {
            var tempquantity = this.allItems.find(x => x.id === prod.id)
            var tempcount = this.allItems.indexOf(tempquantity);
            this.allItems[tempcount].cart_qty = 1
            var tempquantity1 = this.temppluMenuData.find(x => x.id === prod.id)
            var tempcount1 = this.temppluMenuData.indexOf(tempquantity1);
            if (tempcount1 != -1) {
              this.temppluMenuData[tempcount1].cart_qty = 1
            }
          }
          this.closeMyModal()
        }
        this.closeMyModal()
      }
    }
  }

  isSelected(product) {
    var status = this.cartData.find(x => parseInt(x.pricelookup_id) === product.id);
    if (status) {
      return true;
    } else {
      return false;
    }
  }

  isVarationsAdd(product) {
    let products = JSON.parse(this.localService.getCartJsonValue('cartItems'));
    var res = 1;
    if (products?.length > 0) {
      products.forEach((item, index) => {
        if (product.id == item.pricelookup_id && (item.addOnItemAry?.length === 0 || item.addOnItemAry?.length === undefined) && (item.removeItemAry?.length === 0 || item.removeItemAry?.length === undefined)) {
          res = 0;
        }
      });
    }
    if (res == 1) {
      return true;
    }
    return false;
  }

  async openaddOnModal(product) {
    this.addNewStructure = product;
    this.selectedProduct = { ...this.allItems.find(x => parseInt(x.id) == product.id) };

    await this.selectedProduct.add_groups_addons.forEach(ele => {
      ele.isSelected = false;
    })
    await this.selectedProduct.remove_groups_addons.forEach(ele => {
      ele.isSelected = false;
    })
    this.selectedProduct.addOnItemAry = [];
    this.selectedProduct.removeItemAry = [];
    this.selectedProduct.addOnprice = 0;
    // console.log('this.fromEdit---111>', this.fromEdit);
    if (this.fromEdit != 1) {
      this.addOnItemAry = []
      this.removeItemAry = []
    }
    let tender_profile = JSON.parse(localStorage.getItem('tender_profile'))
    let findTender
    if (tender_profile) {
      findTender = this.selectedProduct.tender_profiles.find(x => x.id === tender_profile.id && Number(x.pivot.price) > 0);
    }
    if (findTender) {
      this.selectedProduct.price = parseFloat(findTender.pivot.price).toFixed(2);
      this.selectedProduct.calPrice = parseFloat(findTender.pivot.price).toFixed(2);
      this.selectedProduct.pricelookup_item_price = parseFloat(findTender.pivot.price).toFixed(2);
      this.finalCalPrice = parseFloat(findTender.pivot.price).toFixed(2);
    } else {
      this.selectedProduct.price = parseFloat(this.selectedProduct.standard_price).toFixed(2);
      this.selectedProduct.calPrice = parseFloat(this.selectedProduct.standard_price).toFixed(2);
      this.selectedProduct.pricelookup_item_price = parseFloat(this.selectedProduct.standard_price).toFixed(2);
      this.finalCalPrice = parseFloat(this.selectedProduct.standard_price).toFixed(2);
    }
    this.selectedProduct.firstlevelData = []
    var finalfirstlevelData = []
    var finalProduct;
    if (this.selectedProduct?.parent_group?.length > 0) {
      var main_parent_id = this.selectedProduct.id;
      this.selectedProduct?.parent_group.forEach(firstlevelElement => {
        var is_group_item = 1
        var parent_id = this.selectedProduct.id;
        var is_group_detail: any = {}
        var firstlevelData = firstlevelElement.get_pricelookup_detail
        var group_detail = {}
        if (firstlevelElement.group_detail) {
          group_detail = {
            "id": firstlevelElement.group_detail.id,
            "name": firstlevelElement.group_detail.name,
            "status": firstlevelElement.group_detail.status,
            "display_name_language2": firstlevelElement.group_detail.display_name_language2,
          }
        }
        var is_group_detail_data = {
          "group_id": firstlevelElement.group_id,
          "is_sub_group": firstlevelElement.is_sub_group,
          "group_detail": group_detail
        }
        is_group_detail = is_group_detail_data
        let bgImage = firstlevelElement.background_image == "" ? 'null' : firstlevelElement.background_image
        if (firstlevelElement.group_level_two.length > 0) {

          firstlevelElement.secondLeveldata = [];
          firstlevelElement.group_level_two.forEach(secondlevelElement => {

            var is_group_item = 2
            var parent_id = firstlevelData.id;
            var is_group_detail: any = {}
            var secondlevelData = secondlevelElement.get_pricelookup_detail
            var second_group_detail = {}
            if (secondlevelElement.group_detail) {
              second_group_detail = {
                "id": secondlevelElement.group_detail.id,
                "name": secondlevelElement.group_detail.name,
                "status": secondlevelElement.group_detail.status,
                "display_name_language2": secondlevelElement.group_detail.display_name_language2,
              }
            }
            var is_group_detail_data = {
              "group_id": secondlevelElement.group_id,
              "is_sub_group": secondlevelElement.is_sub_group,
              "group_detail": second_group_detail,
            }
            is_group_detail = is_group_detail_data
            var secondlevelElementNew = {
              id: secondlevelData.id,
              store_id: secondlevelData.store_id,
              is_advance_ingredient: secondlevelData.is_advance_ingredient,
              add_group_id: secondlevelData.add_group_id,
              remove_group_id: secondlevelData.remove_group_id,
              background_image: bgImage,
              background_color: secondlevelData.background_color,
              tax_include: secondlevelData.tax_include,
              name: secondlevelData.name?.replace(/\'/g, "''") || '',
              display_name_language2: secondlevelData.display_name_language2?.replace(/\'/g, "''") || '',
              standard_price: secondlevelData.standard_price,
              calPrice: secondlevelData.standard_price,
              description: secondlevelData.description?.replace(/\'/g, "''") || '',
              extra_operation: secondlevelData.extra_operation,
              tax_include_price: secondlevelData.tax_include_price,
              store_categories: JSON.stringify(secondlevelData.store_categories),
              store_tax: JSON.stringify(secondlevelData.store_tax),
              tender_profiles: JSON.stringify(secondlevelData.tender_profiles),
              add_groups_addons: secondlevelData.add_groups_addons,
              remove_groups_addons: JSON.stringify(secondlevelData.remove_groups_addons),
              store_ingredients: JSON.stringify(secondlevelData.store_ingredients),
              plu_type: secondlevelData.plu_type,
              kitchen_department_store_id: secondlevelData.kitchen_department_store_id,
              addgroup_option: secondlevelData.addgroup_option,
              parent_group: JSON.stringify(secondlevelData.parent_group),
              is_group_item: is_group_item,
              parent_id: parent_id,
              is_group_detail: is_group_detail,
              main_parent_id: main_parent_id
            }
            firstlevelElement.secondLeveldata.push(secondlevelElementNew);
          });
        }
        var firstlevelElementNew = {
          id: firstlevelData.id,
          store_id: firstlevelData.store_id,
          is_advance_ingredient: firstlevelData.is_advance_ingredient,
          add_group_id: firstlevelData.add_group_id,
          remove_group_id: firstlevelData.remove_group_id,
          background_image: bgImage,
          background_color: firstlevelData.background_color,
          tax_include: firstlevelData.tax_include,
          name: firstlevelData.name?.replace(/\'/g, "''") || '',
          display_name_language2: firstlevelData.display_name_language2?.replace(/\'/g, "''") || '',
          standard_price: firstlevelData.standard_price,
          calPrice: firstlevelData.standard_price,
          description: firstlevelData.description?.replace(/\'/g, "''") || '',
          extra_operation: firstlevelData.extra_operation,
          tax_include_price: firstlevelData.tax_include_price,
          store_categories: JSON.stringify(firstlevelData.store_categories),
          store_tax: JSON.stringify(firstlevelData.store_tax),
          tender_profiles: firstlevelData.tender_profiles,
          add_groups_addons: firstlevelData.add_groups_addons,
          remove_groups_addons: JSON.stringify(firstlevelData.remove_groups_addons),
          store_ingredients: JSON.stringify(firstlevelData.store_ingredients),
          plu_type: firstlevelData.plu_type,
          kitchen_department_store_id: firstlevelData.kitchen_department_store_id,
          addgroup_option: firstlevelData.addgroup_option,
          parent_group: JSON.stringify(firstlevelData.parent_group),
          is_group_item: is_group_item,
          parent_id: parent_id,
          is_group_detail: is_group_detail,
          main_parent_id: main_parent_id,
          secondLeveldata: firstlevelElement.secondLeveldata
        }
        finalfirstlevelData.push(firstlevelElementNew)
      });
      this.selectedProduct.firstlevelData = finalfirstlevelData
      this.newPluStructureData = await this.selectedProduct
      finalProduct = this.newPluStructureData.firstlevelData[0]
    } else {
      finalProduct = this.selectedProduct

    }
    await this.clickFirstLevel(finalProduct)
  }

  addOnCalForParent(firstLevelData) {
    var selectedAddOn = []
    firstLevelData.add_groups_addons.forEach(element => {
      if (element.isSelected == true) {
        selectedAddOn.push(element)
      }
    });
  }

  async clickFirstLevel(firstLevelData) {
    //this.addNewStructure = firstLevelData
    this.productFirstLevelData = {}
    if (this.fromEdit != 1) {
      this.addOnItemAry = [];
      this.removeItemAry = [];
    }

    let tender_profile = JSON.parse(localStorage.getItem('tender_profile'))
    let findTender;
    if (tender_profile != undefined) {
      findTender = firstLevelData.tender_profiles.find(x => x.id === tender_profile.id && Number(x.pivot.price) > 0);
    }
    if (findTender) {
      this.finalCalPrice = parseFloat(findTender.pivot.price).toFixed(2);
      this.showFinalPrice = this.finalCalPrice
    } else {
      this.finalCalPrice = parseFloat(firstLevelData.standard_price).toFixed(2);
      this.showFinalPrice = this.finalCalPrice
    }
    this.productFirstLevelData = firstLevelData;
    if (this.selectedProduct.parent_group.length > 0) {
      this.selectedProduct.addgroup_option = []
    }
    if (firstLevelData.parent_group != undefined) {
      if (firstLevelData.parent_group.length > 0) {

        this.selectedFirstlevelDataIndex = await this.newPluStructureData.firstlevelData.findIndex(x => x.id == firstLevelData.id);
        this.selectedfirstlevelData = this.newPluStructureData.firstlevelData[this.selectedFirstlevelDataIndex];
      } else {
        this.selectedfirstlevelData = firstLevelData;
      }
    } else {
      this.selectedfirstlevelData = firstLevelData;
    }

    if (this.selectedfirstlevelData.secondLeveldata != undefined) {
      if (this.selectedfirstlevelData.secondLeveldata.length > 0) {
        if (this.fromEdit != 1 && this.selectedProduct.is_group_item != 2) {
          await this.clickSecondLevel(this.selectedfirstlevelData.secondLeveldata[0])
        } else {
          var secondLevalIndex = this.selectedfirstlevelData.secondLeveldata.findIndex(x => x.id == this.cartObjSelected.pricelookup_id)
          await this.clickSecondLevel(this.selectedfirstlevelData.secondLeveldata[secondLevalIndex])
        }
      }
    } else {
      await this.addOnsData(this.selectedfirstlevelData)
    }
  }

  async clickSecondLevel(secondLevelData) {

    if (typeof secondLevelData.tender_profiles === 'string') {
      secondLevelData.tender_profiles = JSON.parse(secondLevelData.tender_profiles);
    }
    let tender_profile = JSON.parse(localStorage.getItem('tender_profile'))
    let findTender;
    if (tender_profile != undefined) {
      findTender = secondLevelData.tender_profiles.find(x => x.id === tender_profile.id && Number(x.pivot.price) > 0);
    }
    if (findTender) {
      this.finalCalPrice = parseFloat(findTender.pivot.price).toFixed(2);
      this.showFinalPrice = this.finalCalPrice
    } else {
      this.finalCalPrice = parseFloat(secondLevelData.standard_price).toFixed(2);
      this.showFinalPrice = this.finalCalPrice
    }
    this.productSecondLevelData = secondLevelData
    if (this.fromEdit != 1) {
      this.addOnItemAry = []
      this.removeItemAry = []
    }
    this.secondlevelDataSelectedIndex = await this.selectedfirstlevelData.secondLeveldata.findIndex(x => x.id == secondLevelData.id);
    this.selectedsecondlevelData = this.selectedfirstlevelData.secondLeveldata[this.secondlevelDataSelectedIndex];
    await this.addOnsData(this.selectedsecondlevelData)
  }

  checkAddonCondition(addon) {
    if (addon.isSelected == true) {
      return false;
    } else {
      this.checkminconditiontrue = true;
      // if (this.selectedProduct?.parent_group?.length > 0) {

      if (this.selectedProduct?.addgroup_option?.length > 0) {

        var checkcondition = this.selectedProduct?.add_groups_addons.find(x => x.id === addon.group_id)
        if (checkcondition != undefined) {
          if (checkcondition.is_multi_select == 1) {
            var selected_addon_items = this.selectedProduct.add_groups_addons.find(x => x.id === addon.group_id).addons.filter(x => x.isSelected == true);
            if (!this.isEmpty(selected_addon_items)) {
              return true;
            }
          } else if (checkcondition.is_multi_select == 0) {
            if (checkcondition.is_maximum_select == 1) {
              var selected_addon_items = this.selectedProduct?.add_groups_addons.find(x => x.id === addon.group_id).addons.filter(x => x.isSelected == true);
              if (!this.isEmpty(selected_addon_items)) {
                if (selected_addon_items.length >= checkcondition.maximum_selection) {
                  return true;
                }
              }
            }

            if (checkcondition.is_minimum_select == 1) {
              var selected_addon_items = this.selectedProduct?.add_groups_addons.find(x => x.id === addon.group_id).addons.filter(x => x.isSelected == true);
              if (this.isEmpty(selected_addon_items)) {
                this.checkminconditiontrue = false;
              } else {
                if (selected_addon_items.length < checkcondition.minimum_selection) {
                  this.checkminconditiontrue = false;
                }
              }
            }
          }
        }

      }
      // } else {
      //   if (this.selectedProduct?.addgroup_option?.length > 0) {
      //     if (checkcondition != undefined) {
      //       var checkcondition = this.selectedProduct?.add_groups_addons.find(x => x.id === addon.group_id).pivot
      //       if (checkcondition.is_multi_select == 1) {
      //         var selected_addon_items = this.selectedProduct.add_groups_addons.find(x => x.id === addon.group_id).addons.filter(x => x.isSelected == true);
      //         if (!this.isEmpty(selected_addon_items)) {
      //           return true;
      //         }
      //       } else if (checkcondition.is_multi_select == 0) {
      //         if (checkcondition.is_maximum_select == 1) {
      //           var selected_addon_items = this.selectedProduct?.add_groups_addons.find(x => x.id === addon.group_id).addons.filter(x => x.isSelected == true);
      //           if (!this.isEmpty(selected_addon_items)) {
      //             if (selected_addon_items.length >= checkcondition.maximum_selection) {
      //               return true;
      //             }
      //           }
      //         }

      //         if (checkcondition.is_minimum_select == 1) {
      //           var selected_addon_items = this.selectedProduct?.add_groups_addons.find(x => x.id === addon.group_id).addons.filter(x => x.isSelected == true);
      //           if (this.isEmpty(selected_addon_items)) {
      //             this.checkminconditiontrue = false;
      //           } else {
      //             if (selected_addon_items.length < checkcondition.minimum_selection) {
      //               this.checkminconditiontrue = false;
      //             }
      //           }
      //         }
      //       }
      //     }

      //   }
      // }

    }
  }

  async addOnsData(addGroupOptionsData) {
    this.tempSelectedProduct = addGroupOptionsData
    if (addGroupOptionsData != undefined) {
      this.addOnData = []
      this.removeaddOnData = []
      // this.selectedProduct.add_groups_addons = []
      // this.selectedProduct.remove_groups_addons = []
      if (typeof addGroupOptionsData?.addgroup_option === 'string') {
        addGroupOptionsData.addgroup_option = JSON.parse(addGroupOptionsData?.addgroup_option);
      }
      if (addGroupOptionsData?.addgroup_option?.length > 0) {
        if (typeof addGroupOptionsData.add_groups_addons === 'string') {
          addGroupOptionsData.add_groups_addons = JSON.parse(addGroupOptionsData?.add_groups_addons)
        }
        var selectProductadd_groups_addons = []
        await addGroupOptionsData?.addgroup_option.forEach(async addgroup_option_element => {

          if (addGroupOptionsData?.add_groups_addons.length > 0) {
            await addGroupOptionsData?.add_groups_addons.forEach(element => {
              var flag = false
              if (this.addOnItemAry == undefined) {
                this.addOnItemAry = [];
              }
              if (this.fromEdit == 1 && this.addOnItemAry.length > 0) {
                var iSindex = this.addOnItemAry.findIndex(x => x.id == element.id)
                if (iSindex != -1) {
                  var flag = true
                }
              }
              element.isSelected = flag;
            });
          }

          addgroup_option_element.addons = addGroupOptionsData.add_groups_addons.filter((x) => x.group_id == addgroup_option_element.id);
          addgroup_option_element.selectedFilter = addgroup_option_element.addons.filter(x => x.isSelected == true);
          if (addgroup_option_element?.pivot?.is_multi_select == 0) {
            if (addgroup_option_element?.pivot?.is_maximum_select == 1 && addgroup_option_element?.pivot?.is_minimum_select == 1) { // max
              addgroup_option_element.description = "Select min-of " + addgroup_option_element?.pivot?.minimum_selection + " & max-of  " + addgroup_option_element?.pivot?.maximum_selection + " options"
            } else if (addgroup_option_element?.pivot?.is_minimum_select == 1) {
              addgroup_option_element.description = "Select " + addgroup_option_element?.pivot?.minimum_selection + " out of " + addgroup_option_element.addons.length + " options"
            } else if (addgroup_option_element?.pivot?.is_maximum_select == 1) {
              addgroup_option_element.description = "Select " + addgroup_option_element.addons.length + " out of " + addgroup_option_element.addons.length + " options "
            } else {
              addgroup_option_element.description = "Select up to " + addgroup_option_element.addons.length + " options"
            }
          } else if (addgroup_option_element?.pivot?.is_multi_select == 1) {
            // addgroup_option_element.description = "Select 1 out of " + addgroup_option_element.addons.length + " options"
            addgroup_option_element.description = "Min: 1"
          }
          selectProductadd_groups_addons.push(addgroup_option_element);
        });

        this.selectedProduct.add_groups_addons = selectProductadd_groups_addons;
      }
      if (typeof addGroupOptionsData.remove_groups_addons === 'string') {
        addGroupOptionsData.remove_groups_addons = JSON.parse(addGroupOptionsData.remove_groups_addons);
      }
      var selectProductadd_groups_removeaddons = []
      if (addGroupOptionsData.remove_groups_addons != undefined) {
        if (addGroupOptionsData.remove_groups_addons.length > 0) {
          await addGroupOptionsData.remove_groups_addons.forEach(element => {
            var flag = false
            if (this.removeItemAry == undefined) {
              this.removeItemAry = [];
            }
            if (this.fromEdit == 1 && this.removeItemAry.length > 0) {
              var iSindex = this.removeItemAry.findIndex(x => x.id == element.id)
              if (iSindex != -1) {
                var flag = true
              }
            }
            element.isSelected = flag;
          });
          selectProductadd_groups_removeaddons.push({
            'name': "Remove",
            "addons": addGroupOptionsData.remove_groups_addons
          })
        }
      }

      this.selectedProduct.remove_groups_addons = selectProductadd_groups_removeaddons;
      if (this.selectedProduct.remove_groups_addons.length == 0 && this.selectedProduct.add_groups_addons.length == 0) {
        this.addBtn = true;
      }
      this.addOnData = this.selectedProduct.add_groups_addons
      this.addOnData.forEach(element => {
        element.state = false
      });
      this.removeaddOnData = this.selectedProduct.remove_groups_addons
      this.removeaddOnData.forEach(element => {
        element.state = false
      });
    }
  }

  async addOnsDataWithoutParent(selectedProduct) {
    setTimeout(() => {
      if (selectedProduct?.addgroup_option?.length > 0) {
        if (selectedProduct?.addgroup_option[0]?.pivot?.is_multi_select == 0) {
          if (selectedProduct?.addgroup_option[0]?.pivot?.is_maximum_select == 1 && selectedProduct?.addgroup_option[0]?.pivot?.is_minimum_select == 1) {
            selectedProduct.description = "Select min-of " + selectedProduct?.addgroup_option[0]?.pivot?.minimum_selection + " & max-of " + selectedProduct?.addgroup_option[0]?.pivot?.maximum_selection + " options"
          } else if (selectedProduct?.addgroup_option[0]?.pivot?.is_minimum_select == 1) {
            selectedProduct.description = "Select " + selectedProduct?.addgroup_option[0]?.pivot?.minimum_selection + " out of " + selectedProduct.add_groups_addons.length + " options"
          } else if (selectedProduct?.addgroup_option[0]?.pivot?.is_maximum_select == 1) {
            selectedProduct.description = "Select " + selectedProduct.add_groups_addons.length + " out of " + selectedProduct.add_groups_addons.addons.length + " options "
          } else {
            selectedProduct.description = "Select up to " + selectedProduct.add_groups_addons.length + " options"
          }
        } else if (selectedProduct?.addgroup_option[0]?.pivot?.is_multi_select == 1) {
          selectedProduct.description = "Select 1 out of " + selectedProduct.add_groups_addons.length + " options"
        }
      }
    }, 500);
  }

  closeAddOnModal() {
    this.selectedProduct.addOnItemAry = []
    this.selectedProduct.removeItemAry = []
    this.selectedProduct = {}
    this.finalCalPrice = this.selectedProduct.standard_price;
  }

  // is_multi_select = 0 //checkbox
  // is_multi_select = 1 //radio

  async addOnDetail(addon, is_multi_select) {

    if (is_multi_select == 1) {
      this.addOnItemAry = this.addOnItemAry.filter(item => item.group_id !== addon.group_id);
    }
    var addOnItemAry = []

    await this.selectedProduct.add_groups_addons.forEach(eleAddon => {

      if (eleAddon.id === addon.group_id) {
        eleAddon.addons.forEach(element => {
          if (is_multi_select == 1) {
            element.isSelected = false;
          }
          if (element.id === addon.id) {
            var matched_index = this.addOnItemAry.findIndex(x => x.id == element.id)
            if (this.selectedProduct.parent_group.length == 0 || this.selectedProduct.parent_group.length == undefined) {
              if (element.isSelected == true) {
                this.selectedProduct.calPrice = (Number(this.selectedProduct.calPrice) - Number(addon.price)).toFixed(2)
                this.selectedProduct.pricelookup_item_price = parseFloat(this.selectedProduct.standard_price).toFixed(2);
                this.finalCalPrice = this.selectedProduct.calPrice
                this.addOnItemAry.splice(matched_index, 1)
                addOnItemAry = this.addOnItemAry
                element.isSelected = false;
              } else {
                this.selectedProduct.calPrice = (Number(this.selectedProduct.calPrice) + Number(addon.price)).toFixed(2)
                this.selectedProduct.pricelookup_item_price = parseFloat(this.selectedProduct.standard_price).toFixed(2);
                this.finalCalPrice = this.selectedProduct.calPrice
                this.addOnItemAry.push(element)
                element.isSelected = true;
                addOnItemAry = this.addOnItemAry
              }
            } else {
              if (this.productFirstLevelData.secondLeveldata == undefined) {
                if (this.productFirstLevelData) {
                  let tender_profile = JSON.parse(localStorage.getItem('tender_profile'))
                  let price;
                  if (this.productFirstLevelData) {
                    if (tender_profile) {
                      let findTender = this.productFirstLevelData.tender_profiles.find(x => x.id === tender_profile.id && Number(x.pivot.price) > 0);
                      if (findTender) {
                        price = parseFloat(findTender.pivot.price).toFixed(2);
                      } else {
                        price = parseFloat(this.productFirstLevelData.standard_price).toFixed(2);
                      }
                    } else {
                      price = parseFloat(this.productFirstLevelData.standard_price).toFixed(2);
                    }
                  }
                  if (element.isSelected == true) {
                    this.selectedProduct.calPrice = (Number(price) - Number(addon.price)).toFixed(2)
                    if (this.selectedProduct.calPrice < Number(price)) {
                      this.selectedProduct.calPrice = Number(price).toFixed(2)
                    }
                    this.selectedProduct.pricelookup_item_price = parseFloat(price).toFixed(2);
                    //this.finalCalPrice = this.selectedProduct.calPrice;
                    //this.showFinalPrice = this.finalCalPrice;
                    this.addOnItemAry.splice(matched_index, 1)
                    addOnItemAry = this.addOnItemAry
                    element.isSelected = false;
                  } else {
                    this.selectedProduct.calPrice = (Number(price) + Number(addon.price)).toFixed(2)
                    this.selectedProduct.pricelookup_item_price = parseFloat(price).toFixed(2);
                    //this.finalCalPrice = this.selectedProduct.calPrice;
                    //this.showFinalPrice = this.finalCalPrice;
                    this.addOnItemAry.push(element)
                    element.isSelected = true;
                    addOnItemAry = this.addOnItemAry
                  }
                }
              } else {
                if (this.productSecondLevelData) {
                  let price;
                  let tender_profile = JSON.parse(localStorage.getItem('tender_profile'))
                  if (this.productSecondLevelData) {
                    if (tender_profile) {
                      let findTender = this.productSecondLevelData.tender_profiles.find(x => x.id === tender_profile.id && Number(x.pivot.price) > 0);
                      if (findTender) {
                        price = parseFloat(findTender.pivot.price).toFixed(2);
                      } else {
                        price = parseFloat(this.productSecondLevelData.standard_price).toFixed(2);
                      }
                    } else {
                      price = parseFloat(this.productSecondLevelData.standard_price).toFixed(2);
                    }
                  }
                  if (element.isSelected == true) {
                    this.selectedProduct.calPrice = (Number(price) - Number(addon.price)).toFixed(2)
                    if (this.selectedProduct.calPrice < Number(price)) {
                      this.selectedProduct.calPrice = Number(price).toFixed(2)
                    }
                    this.selectedProduct.pricelookup_item_price = parseFloat(price).toFixed(2);
                    //this.finalCalPrice = this.selectedProduct.calPrice;
                    //this.showFinalPrice = this.finalCalPrice;
                    this.addOnItemAry.splice(matched_index, 1)
                    addOnItemAry = this.addOnItemAry
                    element.isSelected = false;
                  } else {
                    this.selectedProduct.calPrice = (Number(price) + Number(addon.price)).toFixed(2)
                    this.selectedProduct.pricelookup_item_price = parseFloat(price).toFixed(2);
                    // this.finalCalPrice = this.selectedProduct.calPrice;
                    // this.showFinalPrice = this.finalCalPrice;
                    this.addOnItemAry.push(element)
                    element.isSelected = true;
                    addOnItemAry = this.addOnItemAry
                  }
                }
              }
            }
          }
        });
        if (this.selectedProduct.add_groups_addons.length == 0) {
          this.selectedProduct.add_group_id = 0
        } else {
          this.selectedProduct.add_group_id = (this.selectedProduct.add_groups_addons[0].id || this.selectedProduct.add_groups_addons[0].group_id)
        }
        this.selectedProduct.addOnItemAry = addOnItemAry
        this.addOnsCal();
      }
    });
  }

  addOnDetailWithoutParent(addon) {
    this.selectedProduct.add_groups_addons.forEach(eleAddon => {
      if (eleAddon.id === addon.id) {
        if (eleAddon.isSelected == true) {
          eleAddon.isSelected = false;
          this.selectedProduct.calPrice = (Number(this.selectedProduct.calPrice) - Number(addon.price)).toFixed(2)
          this.selectedProduct.pricelookup_item_price = parseFloat(this.selectedProduct.standard_price).toFixed(2);
          this.finalCalPrice = this.selectedProduct.calPrice;
        } else {
          eleAddon.isSelected = true;
          this.selectedProduct.calPrice = (Number(this.selectedProduct.calPrice) + Number(addon.price)).toFixed(2)
          this.selectedProduct.pricelookup_item_price = parseFloat(this.selectedProduct.standard_price).toFixed(2);
          this.finalCalPrice = this.selectedProduct.calPrice;
        }
      }
    });
    if (this.selectedProduct.add_groups_addons.length == 0) {
      this.selectedProduct.add_group_id = 0
    } else {
      this.selectedProduct.add_group_id = this.selectedProduct.add_groups_addons[0].group_id
    }
    this.selectedProduct.addOnItemAry = this.selectedProduct.add_groups_addons.filter(x => x.isSelected == true);
    this.addOnsCal();
  }

  removeDetailWithoutParent(rmv) {
    this.selectedProduct.remove_groups_addons.forEach(eleRmv => {
      if (eleRmv.id === rmv.id) {
        if (eleRmv.isSelected == true) {
          eleRmv.isSelected = false;
        } else {
          eleRmv.isSelected = true;

        }
      }
    });
    if (this.selectedProduct.remove_groups_addons.length == 0) {
      this.selectedProduct.remove_group_id = 0
    } else {
      this.selectedProduct.remove_group_id = (this.selectedProduct.remove_groups_addons[0].id || this.selectedProduct.remove_groups_addons[0].group_id)
    }
    this.selectedProduct.removeItemAry = this.selectedProduct.remove_groups_addons.filter(x => x.isSelected == true);
    this.addOnsCal();
  }

  removeDetail(rmv) {
    var removeItemAry = []
    this.selectedProduct.remove_groups_addons.forEach(eleRmv => {
      eleRmv.addons.forEach(element => {
        if (element.id === rmv.id) {
          var matched_index = this.removeItemAry.findIndex(x => x.id == element.id)
          if (element.isSelected == true) {
            this.removeItemAry.splice(matched_index, 1)
            removeItemAry = this.removeItemAry
            element.isSelected = false;
          } else {
            this.removeItemAry.push(element)
            removeItemAry = this.removeItemAry
            element.isSelected = true;
          }
        }
      })
      if (this.selectedProduct.remove_groups_addons.length == 0) {
        this.selectedProduct.remove_group_id = 0
      } else {
        this.selectedProduct.remove_group_id = (this.selectedProduct.remove_groups_addons[0].group_id || this.selectedProduct.remove_groups_addons[0].id)
      }
      this.selectedProduct.removeItemAry = removeItemAry;
      this.addOnsCal();
    });
  }

  getItemPrice(item) {
    let tender_profile = JSON.parse(localStorage.getItem('tender_profile'))
    let price;
    if (item) {
      if (tender_profile) {
        let findTender = item.tender_profiles.find(x => x.id === tender_profile.id && Number(x.pivot.price) > 0);
        if (findTender) {
          price = parseFloat(findTender.pivot.price).toFixed(2);
        } else {
          price = parseFloat(item.standard_price).toFixed(2);
        }
      } else {
        price = parseFloat(item.standard_price).toFixed(2);
      }
    }

    return price;
  }

  async finalConfirmStructure() {

    if (this.selectedfirstlevelData.secondLeveldata != undefined) {
      if (this.selectedfirstlevelData.secondLeveldata.length > 0) {
        this.selectedProduct = this.selectedsecondlevelData
      }
    } else {
      this.selectedProduct = this.selectedfirstlevelData
    }
    if (typeof this.selectedProduct.store_tax != 'string') {
      this.selectedProduct.store_tax = JSON.stringify(this.selectedProduct?.store_tax)
    }
    if (typeof this.selectedProduct.tender_profiles != 'string') {
      this.selectedProduct.tender_profiles = JSON.stringify(this.selectedProduct?.tender_profiles)
    }
    this.selectedProduct.pricelookup_qty = 1;
    this.selectedProduct.pricelookup_id = this.selectedProduct.id;
    this.selectedProduct.is_variation_pricelookup = 0;//0=No,1=Yes
    this.indexCart = this.indexCart + 1
    this.selectedProduct.addOnprice = 0.00;
    this.selectedProduct.pricelookup_name = this.selectedProduct.name;
    this.selectedProduct.store_tax = JSON.parse(this.selectedProduct?.store_tax)
    this.selectedProduct.tender_profiles = JSON.parse(this.selectedProduct?.tender_profiles)
    this.addOnsTotal = 0;
    this.selectedProduct.price_override_item_status = 0;
    this.selectedProduct.price_override_item_price = 0;
    this.selectedProduct.price_override_item_id = 0;
    this.selectedProduct.price_override_item_comment = "";
    this.selectedProduct.selectionColor = false;
    this.selectedProduct.is_substitute = 0;
    this.selectedProduct.isCouponItem = false;
    this.selectedProduct.calPrice = this.selectedProduct.standard_price
    this.selectedProduct.Price = this.selectedProduct.standard_price
    this.selectedProduct.addOnItemAry = this.addOnItemAry
    this.selectedProduct.removeItemAry = this.removeItemAry
    await this.addOnsCal()
    await this.addToCart(this.selectedProduct)
  }

  addOnsCal() {

    let product = this.selectedProduct;
    let cal = 0;
    let updated_add_group_id = 0
    let updated_remove_group_id = 0
    if (this.selectedProduct?.addOnItemAry?.length > 0) {
      if (product.add_group_id == undefined) {
        product.add_group_id = this.selectedProduct?.addOnItemAry[0].group_id
      }
      this.selectedProduct?.addOnItemAry.forEach(element => {
        cal += parseFloat(element.price);
        updated_add_group_id = product.add_group_id
      });

    } else {
      cal = 0;
      updated_add_group_id = 0
    }
    if (this.selectedProduct?.removeItemAry?.length > 0) {
      this.selectedProduct?.removeItemAry.forEach(element => {
        updated_remove_group_id = product.remove_group_id
      });
    } else {
      updated_remove_group_id = 0
    }
    product.addOnprice = cal;
    let products = JSON.parse(localStorage.getItem('cartItems'));
    if (products?.length > 0) {
      products.forEach((item, index) => {
        if (this.selectedProduct.pricelookup_id == item.pricelookup_id && (this.selectedProduct?.addOnItemAry?.length >= 0) && item.index == product.index) {
          products[index].addOnprice = cal;
          products[index].updated_add_group_id = updated_add_group_id;
          products[index].updated_remove_group_id = updated_remove_group_id
        }
      });
      localStorage.setItem('cartItems', JSON.stringify(products));
    }
    this.selectedProduct = product
    var tempfinalCalPrice = Number(this.selectedProduct.pricelookup_item_price) + Number(this.selectedProduct.addOnprice);
    this.finalCalPrice = tempfinalCalPrice.toFixed(2)
    this.showFinalPrice = this.finalCalPrice
    // }
  }

  countryList() {
    var obj = {
      business_id: localStorage.getItem('business_id')
    }
    this.mainService.countryList(obj)
      .subscribe(
        res => {
          if (res.status == 1) {
            this.countryListData = res.data
            localStorage.setItem('countryList', JSON.stringify(this.countryListData))
          } else {
            this.countryListData = []
          }
        },
        err => {
          console.log(err)
        })
  }

  changeStore() {
    localStorage.removeItem('table_id')
    localStorage.removeItem('table_name')
    localStorage.removeItem('cartItems')
    localStorage.removeItem('store_id')
    localStorage.removeItem('is_store_closed')
    localStorage.removeItem('pos_header_message_color')
    // localStorage.removeItem('storeLogo')
    localStorage.removeItem('currency_code')
    localStorage.removeItem('currency_symbol')
    localStorage.removeItem('store_name')
    localStorage.removeItem('plumenuItem')
    localStorage.removeItem('store_detail')
    localStorage.removeItem('order_no')
    localStorage.removeItem('payment_status')
    localStorage.removeItem('store_order_id')
    this.allItems = []
    this.temppluMenuData = []
    this.pluMenuItems = []
    this.storeDetailData = {}
    this.homeData = {}
    this.bannerList = []
    this.tempFeaturedList = []
    this.searchMenuItems = []
    this.router.navigate(['/store'])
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

  getQtyById(value) {
    var count = 0;
    var cartData = JSON.parse(localStorage.getItem('cartItems'))
    if (cartData != null && cartData.length > 0) {
      cartData.map(x => {
        // if (x.pricelookup_id == value.pricelookup_id || x.main_parent_id == value.id) {
        //   count = count + x.quantity
        // }
        if (x.id == value.id || x.main_parent_id == value.id) {
          count = count + x.quantity
        }
      })
      return count
    }

  }

  delay(ms: number) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  checkAllAddonCondition() {
    //console.log('tempSelectedProduct',this.tempSelectedProduct);
    //this.selectedProduct = this.tempSelectedProduct
    if (this.selectedProduct?.addgroup_option?.length == 0) {
      this.selectedProduct.addgroup_option = this.tempSelectedProduct.addgroup_option;
    }
    // console.log('this.selectedProduct',this.selectedProduct);
    // true - not valid, false - valid
    let validate = 0;
    if (!this.isEmpty(this.selectedProduct)) {
      if (this.selectedProduct.addgroup_option != undefined) {
        this.selectedProduct.addgroup_option.forEach(addonGroup => {
          if (this.checkAddOnGroupCondition(addonGroup) == true) {
            validate++;
          }
        });
        if (validate == 0) {
          return false;
        } else {
          return true;
        }
      }
    }
  }

  checkAddOnGroupCondition(addonGroup) {
    let validate = false;
    if (addonGroup.addons != undefined) {
      if (addonGroup.addons.length > 0) {
        const selectedAddOns = addonGroup.addons.filter(x => x.isSelected);
        if (addonGroup.is_multi_select === 1) { // Radio
          if (selectedAddOns.length !== 1) {
            validate = true;
          }
        } else if (addonGroup.is_multi_select === 0) { // Checkbox
          if (addonGroup.is_maximum_select === 1) { // Max selection
            if (selectedAddOns.length > addonGroup.maximum_selection) {
              validate = true;
            }
          }
          if (addonGroup.is_minimum_select === 1) { // Min selection
            if (selectedAddOns.length < addonGroup.minimum_selection) {
              validate = true;
            }
          }
        }
      }
    } else {
    }
    return validate;
  }

  closeMyModal() {
    const appModalButton = document.getElementById('myModal');
    if (appModalButton) {
      appModalButton.click(); // Trigger a click event on the button
    }
  }

  openMyModal(template: TemplateRef<any>) {
    this.modalRef = this.modalService.show(template, {
      ignoreBackdropClick: true,
      keyboard: false
    });
    this.modalRef.setClass('modal-dialog-centered modal-lg');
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

  defaultLanguage() {
    let browserLang = localStorage.getItem('language');
    let htmlTag = this.document.getElementsByTagName('html')[0] as HTMLHtmlElement;
    this.translate.use(browserLang);
    if (browserLang == "arabic") {
      htmlTag.dir = 'rtl';
    } else {
      htmlTag.dir = 'ltr';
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

  getstoreList() {
    var data = new FormData();
    data.append('business_id', localStorage.getItem('business_id'));
    this.mainService.getstoreList(data)
      .subscribe(
        res => {
          if (res.status == 1) {
            this.storeData = res.data;
            localStorage.setItem('storeList', JSON.stringify(this.storeData))
            // console.log('this.storeData',this.storeData);
            this.bannerList = res.business_banners;
            this.businessData = res.business_data;
            if (this.businessData) {
              localStorage.setItem('businessLogo', this.businessData.logo_url)
              localStorage.setItem('businessName', this.businessData.name)
              setTimeout(() => {
                this.changeFavicon(this.businessData.logo_url);
              }, 500);
            }
            this.selectStore(this.storeData[0])
            this._seoService.set_mea();
          } else {
            this.storeData = []
            this.bannerList = []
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
    var totalQuantity = 0
    this.selectedStore = this.store.id
    localStorage.setItem('selectedStore', this.selectedStore)
    let cartItem = JSON.parse(localStorage.getItem('cartItems'))
    if (cartItem) {
      localStorage.removeItem('cartItems')
    }
    localStorage.removeItem('language')
    this.dataPassService.updateCartData(totalQuantity);
    localStorage.setItem('store_id', this.store.id);
    localStorage.setItem('store_name', this.store.name);
    localStorage.setItem('store_address', this.store.address);
    this.dataPassService.updateDataStore(this.store)
    this.storeDetail()
  }

  onSelectChange(event: any) {
    this.store = event;
    var totalQuantity = 0
    let cartItem = JSON.parse(localStorage.getItem('cartItems'))
    this.cartData = []
    if (cartItem) {
      localStorage.removeItem('cartItems')
    }
    localStorage.removeItem('language')
    this.dataPassService.updateCartData(totalQuantity);
    localStorage.setItem('store_id', this.store.id);
    localStorage.setItem('store_name', this.store.name);
    localStorage.setItem('store_address', this.store.address);
    this.dataPassService.updateDataStore(this.store)
    this.storeDetail()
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
              //alert("Permission for geolocation was denied. Please enable it to use this feature.");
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

  getstoreListLocationWise() {
    // console.log('call location');
    var data = new FormData();
    data.append('business_id', localStorage.getItem('business_id'));
    data.append('latitude', this.latitude);
    data.append('longitude', this.longitude);
    // data.append('latitude', '26.263613625612848');
    // data.append('longitude', '50.20434140184956');
    this.mainService.getstoreListLocation(data)
      .subscribe(
        res => {
          if (res.status == 1) {
            this.storeData = res.data;
            localStorage.setItem('storeList', JSON.stringify(this.storeData))
            this.bannerList = res.business_banners;
            this.businessData = res.business_data;
            if (this.businessData) {
              localStorage.setItem('businessLogo', this.businessData.logo_url)
              localStorage.setItem('businessName', this.businessData.name)
              setTimeout(() => {
                this.changeFavicon(this.businessData.logo_url);
              }, 500);
            }
            this.selectStore(this.storeData[0])
            this._seoService.set_mea();
          } else {
            this.storeData = []
            this.bannerList = []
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


}
