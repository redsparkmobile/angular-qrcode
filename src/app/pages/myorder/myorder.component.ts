import { HttpUrlEncodingCodec } from '@angular/common/http';
import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { DataPassingService } from 'src/app/services/data-passing.service';
import { LocalService } from 'src/app/services/local.service';
import { MainService } from 'src/app/services/main.service';
import * as dayjs from 'dayjs'
import { ToastrService } from 'ngx-toastr';
import { NgxSpinnerService } from 'ngx-spinner';


@Component({
  selector: 'app-myorder',
  templateUrl: './myorder.component.html',
  styleUrls: ['./myorder.component.css']
})
export class MyorderComponent implements OnInit {

  loggedInUser: any;
  orderList = [];
  codec = new HttpUrlEncodingCodec;
  qrCodeFlag: boolean = false;
  store: any;
  cartItem = [];
  storeData = []
  restaurantDetail: any = {};
  loaded: Boolean = false;
  pendingData: any = []
  acceptData: any = []
  inprogressData: any = []
  indeliveryData: any = []
  completeData: any = []
  canceldData: any = []
  currency_symbol: any;
  pos_header_message_color: any;
  todayDate = Date.now();
  createdDateTime: any;
  decimal_value: any = [];
  pendingData1: any = [];
  order_detail_id: any = [];
  tempDate: any;
  grand_total: any;
  orderlisttotal: any;
  p: number = 1;
  @ViewChild('scrollContainer') scrollContainer!: ElementRef;
  language: any;
  public ternder_types: any = []
  storeDetailData: any = {};

  constructor(
    public mainService: MainService,
    public localService: LocalService,
    public router: Router,
    public dataService: DataPassingService,
    private elementRef: ElementRef,
    private spinner: NgxSpinnerService,
    public toastr: ToastrService) {
    this.store = localStorage.getItem('store_id');
    var s21 = document.createElement("script");
    s21.type = "text/javascript";
    s21.src = "assets/js/osahan.js";
    this.elementRef.nativeElement.appendChild(s21);
    this.qrCodeFlag = true;
    this.currency_symbol = localStorage.getItem('currency_symbol');
    this.pos_header_message_color = localStorage.getItem('pos_header_message_color')
    if (JSON.parse(localStorage.getItem('user_token'))) {
      this.loggedInUser = this.localService.getJsonValue('userData');
      this.getOrderList();
    }
    this.getstore()
  }

  ngOnInit(): void {
  }

  getOrderList() {
    // var data = new FormData();
    // data.append('store_id', localStorage.getItem('store_id'))
    // data.append('business_id', localStorage.getItem('business_id'))
    // data.append('page_no',  this.p)
    this.spinner.show();
    var obj = {
      store_id: localStorage.getItem('store_id'),
      business_id: localStorage.getItem('business_id'),
      page_no: this.p,
    }
    this.mainService.getOrderListForCustomer(obj)
      .subscribe(
        res => {
          if (res.status == 1) {
            this.orderList = res.data;
            this.orderlisttotal = res.orderlisttotal
            this.orderList.forEach(element => {
              element.createdDateTime = dayjs(element.created_at, { utc: true, }).format("DD-MM-YYYY hh:mm a")
              if (element.delivery_charge > 0) {
                element.grand_total = Number(element.grand_total) + Number(element.delivery_charge)
              } else {
                element.grand_total = Number(element.grand_total)
              }
            });
            this.loaded = true;
            this.spinner.hide();
          } else {
            this.orderList = [];
            this.loaded = true;
            this.spinner.hide();
          }
        },
        error => {
          console.log(error);
          if (error.status == 0 || error.status == 504) { //Http failure response // 504 Gateway Timeout
            this.toastr.warning('You are offline! Please check your internet connection.');
          } else if (error.status == 404) {
            this.toastr.error('failed to connect');
          }
          this.spinner.hide();
        })
  }

  viewDetail(order) {
    var url = '/orderdetail/' + order.id;
    this.router.navigate([url])
  }

  getstore() {
    var storeData = localStorage.getItem('store_detail')
    if (storeData) {
      this.storeDetailData = JSON.parse(localStorage.getItem('store_detail'))
      this.ternder_types = this.storeDetailData.ternder_types;
    }
  }

  paginateOrder(event) {
    this.p = event;
    this.getOrderList()
  }

}
