import { Component, OnInit, NgZone } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { DataPassingService } from 'src/app/services/data-passing.service';
import { MainService } from 'src/app/services/main.service';
import { LocalService } from 'src/app/services/local.service';
import { appConfig } from 'src/app/app-config';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css']
})
export class FooterComponent implements OnInit {

  cartLength: any = 0;
  pos_header_message_color: any;
  is_store_closed: any;
  storeDetailData: any = {};
  cartData: any = [];
  totalQuantity = 0;
  code: any;
  storeDataLive: any = {}
  currentYear: number = new Date().getFullYear();
  public tender_types: any = []


  constructor(private localService: LocalService, public toastr: ToastrService, public router: Router,
    public mainService: MainService, public dataService: DataPassingService, private zone: NgZone,) {
    this.pos_header_message_color = localStorage.getItem('pos_header_message_color')
    var str = location.pathname;
    var newStr = str.replace('/', '');
    this.code = (newStr);
    var localstorageCode = localStorage.getItem('code')
    if (appConfig.myRoutes.findIndex(item => item === this.code) != -1) {
    } else {
      if (!localStorage.getItem('store_id') || this.code != localstorageCode) {
        this.totalQuantity = 0
        //localStorage.removeItem('cartItems')
      }
    }
    this.dataService.shareCart
      .subscribe(
        data => {
          this.cartData = JSON.parse(localService.getCartJsonValue('cartItems')) ? JSON.parse(localService.getCartJsonValue('cartItems')) : [];
          this.totalQuantity = 0
          for (var i in this.cartData) {
            this.totalQuantity = this.totalQuantity + this.cartData[i].quantity;
          }
          if (this.cartData.length > 0) {
            this.cartLength = this.totalQuantity
          } else {
            this.cartLength = 0
            this.totalQuantity = 0
          }
        })

    this.getstore()
  }

  ngOnInit(): void {
    this.dataService.shareBackGroundColor.subscribe(data => {
      if (this.isEmpty(data)) {
        this.storeDetailData.background_color = '#000000'
      } else {
        this.storeDetailData.background_color = data
      }
    })

    this.dataService.shareTenderTypeData.subscribe(data => {
      if (this.isEmpty(data)) {
        if(data.length != 0) {
          this.tender_types = data;
        }
      } else {
        this.tender_types = data;
      }
    })

  }

  getstore() {
    var storeData = localStorage.getItem('store_detail')
    if (storeData) {
      this.storeDetailData = JSON.parse(localStorage.getItem('store_detail'))
      this.tender_types = this.storeDetailData.ternder_types;
    }
  }

  // storeDetail() {
  //   var data = new FormData();
  //   data.append('store_id', localStorage.getItem('store_id'));
  //   data.append('profile_type', ' 2');
  //   data.append('app_type', ' 0');
  //   this.mainService.storeDetail(data)
  //     .subscribe(
  //       res => {
  //         if (res.status == 1) {
  //           this.storeDetailData = res.data;
  //         }
  //       },
  //       err => {
  //       })
  // }

  isEmpty(obj) {
    for (var key in obj) {
      if (obj.hasOwnProperty(key))
        return false;
    }
    return true;
  }

  checkProfile() {
    var token = localStorage.getItem('user_token')
    // if (token) {
    this.zone.run(() => {
      this.router.navigate(['/profile'])
    })
    // }
    //  else {
    //   this.zone.run(() => {
    //     this.router.navigate(['/login'])
    //   })
    // }
  }


  goToCheckout() {
    var is_store_closed = localStorage.getItem('is_store_closed')
    var token = localStorage.getItem('user_token')
    if (token) {
      if (is_store_closed == "1") {
        this.toastr.error("Store is closed")
      } else {
        if (this.totalQuantity > 0) {
          this.zone.run(() => {
            this.router.navigate(['/checkout'])
          })
        }
      }
    } else {
      this.zone.run(() => {
        this.router.navigate(['/login'])
      })
    }
  }


  goToHome() {
    this.zone.run(() => {
      this.router.navigate(['/home']);
    });
  }

  updateUrl(event) {
    if (localStorage.getItem('storeLogo')) {
      event.target.src = localStorage.getItem('storeLogo')
    }
  }

  checkMyOrder() {
    var token = localStorage.getItem('user_token')
    if (token) {
      this.zone.run(() => {
        this.router.navigate(['/myorder'])
      });
      if(localStorage.getItem('order_id')) {
        localStorage.removeItem('order_id')
      }
      if(localStorage.getItem('local_insert_order_number')) {
        localStorage.removeItem('local_insert_order_number')
      }
      if(localStorage.getItem('order_no')) {
        localStorage.removeItem('order_no')
      }
      if(localStorage.getItem('store_order_id')) {
        localStorage.removeItem('store_order_id')
      }
      if(localStorage.getItem('payment_status')) {
        localStorage.removeItem('payment_status')
      }
    } else {
      this.zone.run(() => {
        this.router.navigate(['/login'])
      })
    }
  }

  checkMyAddress() {
    var token = localStorage.getItem('user_token')
    if (token) {
      this.zone.run(() => {
        this.router.navigate(['/address'])
      })
    } else {
      this.zone.run(() => {
        this.router.navigate(['/login'])
      })
    }
  }

}
