import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { DataPassingService } from 'src/app/services/data-passing.service';
import { MainService } from 'src/app/services/main.service';
import { LocalService } from 'src/app/services/local.service';
import * as dayjs from 'dayjs'
import { CartcalculationService } from 'src/app/services/cartcalculation.service';
import { ToastrService } from 'ngx-toastr';
import { Invoice } from '@axenda/zatca';
import { DatePipe, DecimalPipe } from '@angular/common';
global.Buffer = global.Buffer || require('buffer').Buffer;

@Component({
  selector: 'app-orderdetail',
  templateUrl: './orderdetail.component.html',
  styleUrls: ['./orderdetail.component.css']
})
export class OrderdetailComponent implements OnInit {

  order_id: any;
  id: any;
  orderdetail: any = {};
  addressDetail: any = {};
  customerDetail: any = {};
  riderDetail: any = {};
  restaurantDetail: any = {};
  cartItem: any = [];
  currency_symbol: any;
  public lat = 24.799448;
  public lng = 120.979021;
  public origin: any;
  public destination: any;
  store: any;
  order_Data: any = {}
  loaded: Boolean = false;
  pos_header_message_color: any;
  table_id: any;
  table_name: any;
  createdDateTime: any;
  addOnItemAry: any = [];
  removeItemAry: any = [];
  taxList: any = [];
  add_groups_addons: any = [];
  remove_groups_addons: any = [];
  addonsTotal = 0
  decodeData: any = {};
  itemTotal: any
  storeDetailData: any = {};
  customerAddress:any = {}
  qrCodeImage: string;

  // Order tracking steps configuration
  trackingSteps = [
    { id: 1, label: 'Order Placed', icon: 'feather-shopping-bag', statusCodes: [3, 4, 5, 6, 7, 1] },
    { id: 2, label: 'Confirmed', icon: 'feather-check-square', statusCodes: [4, 5, 6, 7, 1] },
    { id: 3, label: 'Order Processing', icon: 'feather-settings', statusCodes: [6, 5, 7, 1] },
    { id: 4, label: 'On The Way', icon: 'feather-truck', statusCodes: [5, 1] },
    { id: 5, label: 'Delivered', icon: 'feather-package', statusCodes: [1] }
  ];

  constructor(
    public dataService: DataPassingService,
    private _Activatedroute: ActivatedRoute,
    public cartService: CartcalculationService,
    public router: Router,
    public mainService: MainService,
    public localService: LocalService,
    private _datePipe: DatePipe,
    private _decimalPipe: DecimalPipe,
    public toastr: ToastrService) 
    {
    this.currency_symbol = localStorage.getItem('currency_symbol');
    this.pos_header_message_color = localStorage.getItem('pos_header_message_color')
    this.table_id = localStorage.getItem('table_id')
    this.table_name = localStorage.getItem('table_name')
    var data = JSON.parse(localStorage.getItem('decodeStoreData'))
    this.decodeData = data
    this.storeDetailData = JSON.parse(localStorage.getItem('store_detail'))
    this._Activatedroute.params.subscribe(params => {
      this.order_id = params.id
      this.getOrderDetail()
    })
  }

  ngOnInit(): void {
    this.getstore()
  }

  addItem() {
    localStorage.removeItem('cartItems');
    let cart_item_detail = this.order_Data.order_detail;
    // console.log('cart_item_detail',cart_item_detail);
    var plumenuItemData = []
    var cart_item_data = []
    var plumenuItem = JSON.parse(localStorage.getItem('plumenuItem'))
    plumenuItem.forEach(element => {
      if (element.items.length > 0) {
        plumenuItemData.push(...element.items)
        // console.log('plumenuItemData',plumenuItemData);
      }
    });
    cart_item_detail.forEach(async element1 => {
      var status = await plumenuItemData.find(x => x.id === element1.pricelookup_id);
      if (status != undefined) {
        cart_item_data.push(status)
      }
    });
    let order_detail = this.order_Data.order_detail;
    this.addonsTotal = 0
    let order_items = order_detail;
    order_items.forEach((element2, index) => {
      // console.log('element2---',element2);
      var status = cart_item_data.find(x => x.id === element2.pricelookup_id);
      element2.index = index;
      element2.order_detail_database_id = element2?.id
      element2.id = element2?.pricelookup_id;
      element2.business_id = status?.business_id
      element2.state_id = status?.state_id
      element2.backgound_color = status?.backgound_color
      element2.store_id = status?.store_id
      element2.pricelookup_id = element2?.id
      element2.main_parent_id = element2?.pricelookup_main_id
      element2.tax_include = status?.tax_include
      element2.name = element2?.pricelookup_name
      element2.stockqty = status?.stockqty
      // element2.standard_price = status?.standard_price
      element2.background_image = status?.background_image
      element2.is_featured = status?.is_featured
      element2.status = status?.status
      element2.mobile_status = status?.mobile_status
      element2.description = status?.description
      element2.description_app = status?.description_app
      element2.addons_min_limit = status?.addons_min_limit
      element2.addons_max_limit = status?.addons_max_limit
      element2.extra_operation = status?.extra_operation
      element2.tax_include_price = element2?.pricelookup_store?.tax_include_price
      element2.delivery_plateforms_status = element2?.pricelookup_store?.delivery_plateforms_status
      element2.pivot = status?.pivot
      // element2.store_tax = status?.store_tax
      element2.store_tax = element2?.pricelookup_store?.store_tax
      element2.standard_price = element2?.pricelookup_store?.standard_price
      element2.tender_profiles = element2?.pricelookup_store?.tender_profiles
      element2.addgroup_option = element2?.pricelookup_store?.addgroup_option
      element2.add_groups_addons = element2?.pricelookup_store?.add_groups_addons
      element2.remove_groups_addons =  element2?.pricelookup_store?.remove_groups_addons
      element2.store_ingredients = status?.store_ingredients
      element2.parent_group = status?.parent_group
      element2.quantity = element2.pricelookup_qty
      element2.old_quantity = element2.pricelookup_qty
      var tempaddOnItemAry = [];
      this.addOnItemAry = [];
      var addOnPrice = 0
      this.addOnItemAry = element2.order_detail_add_add_ons;
      if (this.addOnItemAry) {
        this.addOnItemAry.forEach((elementaddon) => {
          // console.log('elementaddon',elementaddon);
          addOnPrice = addOnPrice + Number(elementaddon.price)
          var data = {
            id : elementaddon.addons_id,
            addons_id: elementaddon.addons_id,
            ingredient_id: elementaddon.ingredient_id,
            group_id: elementaddon.group_id,
            name: elementaddon.addons_name,
            addons_name: elementaddon.addons_name,
            price: elementaddon.price,
            addons_price: elementaddon.price,
            uom: 1,
            uom_value: elementaddon.uom,
            tax_include_price: elementaddon.tax_include_price,
            pricelookup_id: elementaddon.pricelookup_id,
            pricelookup_variation_id: elementaddon.pricelookup_id,
            isSelected: true
          };
          tempaddOnItemAry.push(data);
        });
      }
      this.addOnItemAry = tempaddOnItemAry;
      element2.addOnItemAry = tempaddOnItemAry;
      var tempremoveItemAry = [];
      this.removeItemAry = [];
      // console.log('this.removeItemAry',this.removeItemAry);
      if(this.removeItemAry.length > 0) {
        element2.remove_group_id = this.removeItemAry[0].group_id
      } else {
        delete element2.remove_group_id
      }
      // if (element2?.removeItemAry?.length > 0) {
      //   (element2.remove_group_id = 1), (element2.is_advance_ingredient = 1);
      // }
      this.removeItemAry = element2.order_detail_remove_add_ons;
      if (this.removeItemAry) {
        this.removeItemAry.forEach((elementremoveaddon) => {
          // console.log('elementremoveaddon',elementremoveaddon);
          var data = {
            id : elementremoveaddon.addons_id,
            addons_id: elementremoveaddon.addons_id,
            ingredient_id: elementremoveaddon.ingredient_id,
            group_id: elementremoveaddon.group_id,
            name: elementremoveaddon.addons_name,
            addons_name: elementremoveaddon.addons_name,
            price: elementremoveaddon.price,
            addons_price: elementremoveaddon.price,
            uom: 1,
            uom_value: elementremoveaddon.uom,
            tax_include_price: elementremoveaddon.tax_include_price,
            pricelookup_id: elementremoveaddon.pricelookup_id,
            pricelookup_variation_id: elementremoveaddon.pricelookup_id,
          };
          tempremoveItemAry.push(data);
        });
      }
      this.removeItemAry = tempremoveItemAry;
      element2.removeItemAry = tempremoveItemAry;
      element2.addOnprice = addOnPrice
      element2.add_group_id = 0;
      if (this.addOnItemAry.length > 0) {
        element2.add_group_id = this.addOnItemAry[0].group_id
      }

      // var tempadd_groups_addons = [];
      // this.add_groups_addons = [];
      // this.add_groups_addons = status?.add_groups_addons;
      // console.log('this.add_groups_addons',this.add_groups_addons);
      // if (this.add_groups_addons) {
      //   this.add_groups_addons.forEach(element_add_ons => {
      //     console.log('element_add_ons',element_add_ons);
      //     var selectedAddOns = this.addOnItemAry.findIndex(x => (x.name) == element_add_ons.name);
      //     var selected = false
      //     if (selectedAddOns != -1) {
      //       selected = true
      //     }
      //     var data = {
      //       id: element_add_ons.id,
      //       pricelookup_id: element_add_ons.pricelookup_id,
      //       pricelookup_variation_id: element_add_ons.pricelookup_variation_id,
      //       standardaddons_id: element_add_ons.standardaddons_id,
      //       group_id: element_add_ons.group_id,
      //       ingredient_id: element_add_ons.ingredient_id,
      //       name: element_add_ons.name,
      //       price: element_add_ons.price,
      //       uom: element_add_ons.uom,
      //       uom_value: element_add_ons.uom_value,
      //       tax_include_price: element_add_ons.tax_include_price,
      //       isSelected: selected
      //     }
      //     tempadd_groups_addons.push(data);
      //   });
      // }
      // this.add_groups_addons = tempadd_groups_addons;
      // element2.add_groups_addons = tempadd_groups_addons;
      // var tempremove_groups_addons = [];
      // this.remove_groups_addons = [];
      // this.remove_groups_addons = status?.remove_groups_addons;
      // if (this.remove_groups_addons) {
      //   this.remove_groups_addons.forEach(element_add_ons => {
      //     console.log('element_add_ons---222-->',element_add_ons);
      //     var selectedAddOns = this.removeItemAry.findIndex(x => (x.name) == element_add_ons.name);
      //     var selected = false
      //     if (selectedAddOns != -1) {
      //       selected = true
      //     }
      //     var data = {
      //       id: element_add_ons.id,
      //       pricelookup_id: element_add_ons.pricelookup_id,
      //       pricelookup_variation_id: element_add_ons.pricelookup_variation_id,
      //       standardaddons_id: element_add_ons.standardaddons_id,
      //       group_id: element_add_ons.group_id,
      //       ingredient_id: element_add_ons.ingredient_id,
      //       name: element_add_ons.name,
      //       price: element_add_ons.price,
      //       uom: element_add_ons.uom,
      //       uom_value: element_add_ons.uom_value,
      //       tax_include_price: element_add_ons.tax_include_price,
      //       isSelected: selected
      //     }
      //     tempremove_groups_addons.push(data);
      //   });
      // }
      // this.remove_groups_addons = tempremove_groups_addons;
      // element2.remove_groups_addons = tempremove_groups_addons;
    });
    order_detail = this.getCartData(order_items);
    this.order_Data.order_details = order_detail;
    localStorage.setItem('order_id', this.order_Data.id)
    localStorage.setItem('local_insert_order_number',this.order_Data.local_insert_order_number)
    localStorage.setItem("cartItems", JSON.stringify(order_detail));
    this.router.navigate(['/restaurant'])
  }

  getCartData(data) {
    data.forEach(element5 => {
      if (parseInt(element5.price_override_item_status) == 0) {
        element5.calPrice = (parseFloat(element5.pricelookup_item_price) * parseInt(element5.pricelookup_qty)).toFixed(2);
      } else {
        let price = parseFloat(element5.price_override_item_price) * parseInt(element5.pricelookup_qty);
        element5.calPrice = price.toFixed(2)
      }
      let addCal: any = 0;
      let is_substitute = element5.is_substitute;
      let addAddOnsvalid = element5.order_detail_add_add_ons;
      if (addAddOnsvalid?.length > 0) {
        if (addAddOnsvalid?.length > 0 && is_substitute == 0 && parseInt(element5.price_override_item_status) != 1) {
          addAddOnsvalid.forEach(addons_element => {

            addCal += parseFloat(addons_element.price) * parseInt(element5.pricelookup_qty);
          });
        }
        if (addCal > 0) {
          element5.calPrice = parseFloat(element5.calPrice) + parseFloat(addCal);
          element5.calPrice = element5.calPrice.toFixed(2)
        }
      }
      element5.price = element5.pricelookup_item_price;
      element5.Price = element5.pricelookup_item_price;
      // element.standard_price = element.pricelookup_item_price;
    });
    return data;
  }

  getOrderDetail() {
    var data = new FormData();
    data.append('business_id', localStorage.getItem('business_id'));
    data.append('store_id', localStorage.getItem('store_id'));
    data.append('order_id', this.order_id)
    this.mainService.getOrderDetailForCustomer(data)
      .subscribe(
        res => {
          if (res.status == 1) {
            var allData = res.data;
            this.order_Data = allData;
            if (this.order_Data.delivery_charge > 0) {
              this.order_Data.grand_total = Number(this.order_Data.grand_total) + Number(this.order_Data.delivery_charge)
            } else {
              this.order_Data.grand_total = Number(this.order_Data.grand_total)
            }
            //this.order_Data.created_at = dayjs(this.order_Data.created_at, { utc: true, }).format("DD-MM-YYYY hh:mm a")
            this.orderdetail = allData.order_type;
            this.customerDetail = allData.customer;
            this.riderDetail = allData.order_rider;
            this.addressDetail = allData.customer_address;
            this.customerAddress = this.addressDetail
            //console.log('this.addressDetail',this.addressDetail);
            this.cartItem = allData.order_detail;
            this.restaurantDetail = allData.order_store;
            if (this.addressDetail! = null) {
              this.destination = { lat: Number(this.addressDetail.lat), lng: Number(this.addressDetail.lng) };
            }
            let item_total = 0;
            this.cartItem.forEach(element4 => {
              element4.addonsTotal = 0
              element4.item_total = 0
              this.addonsTotal = 0
              element4.pricelookup_qty = element4.pricelookup_qty
              element4.pricelookup_name = element4.pricelookup_name
              element4.pricelookup_item_price = element4.pricelookup_item_price
              element4.order_id = element4.order_id
              this.addOnItemAry = element4.order_detail_add_add_ons;
              this.removeItemAry = element4.order_detail_remove_add_ons;
              this.taxList = element4.order_detail_tax
              this.addOnItemAry.forEach(addOnItemAryelement => {
                element4.addonsTotal = Number(element4.addonsTotal) + Number(addOnItemAryelement.price)
              });
              item_total += parseFloat(element4.pricelookup_item_price) * parseInt(element4.pricelookup_qty) + parseFloat(element4.addonsTotal);
              element4.item_total = (Number(element4.addonsTotal) + Number(element4.pricelookup_item_price)) * Number(element4.pricelookup_qty)
            });
            this.itemTotal = item_total.toFixed(2);
            if(this.storeDetailData.country_short_name == "SAU") {
              this.generteQrForOrderdetails()
            }
            this.loaded = true;
          } else {
            console.log('status = 0');
          }
        },
        error => {
          console.log(error)
          if (error.status == 0 || error.status == 504) { //Http failure response // 504 Gateway Timeout
            this.toastr.warning('You are offline! Please check your internet connection.');
          } else if (error.status == 404) {
            this.toastr.error('failed to connect');
          }
          
        }
      )
  }

  getstore() {
    var storeData = localStorage.getItem('store_detail')
    if (storeData) {
      this.storeDetailData = JSON.parse(localStorage.getItem('store_detail'))
    }
  }

  // Check if a tracking step is completed based on order status
  isStepCompleted(step: any): boolean {
    if (!this.order_Data || this.order_Data.order_status === 2) {
      return false; // Cancelled order
    }
    return step.statusCodes.includes(this.order_Data.order_status);
  }

  // Check if a tracking step is the current active step
  isCurrentStep(step: any): boolean {
    if (!this.order_Data || this.order_Data.order_status === 2) {
      return false;
    }
    const currentIndex = this.trackingSteps.findIndex(s => 
      s.statusCodes.includes(this.order_Data.order_status) && 
      !this.trackingSteps[this.trackingSteps.indexOf(s) + 1]?.statusCodes.includes(this.order_Data.order_status)
    );
    return this.trackingSteps.indexOf(step) === currentIndex;
  }

  // Get the index of current active step
  getCurrentStepIndex(): number {
    if (!this.order_Data || this.order_Data.order_status === 2) {
      return -1;
    }
    for (let i = this.trackingSteps.length - 1; i >= 0; i--) {
      if (this.trackingSteps[i].statusCodes.includes(this.order_Data.order_status)) {
        return i;
      }
    }
    return 0;
  }

  async generteQrForOrderdetails() {
    var date = this._datePipe.transform(new Date(), "yyyy-MM-dd hh:mm:ss")
    let grand_total: any = 0;
    if (this.order_Data?.delivery_charges > 0) {
      grand_total = this._decimalPipe.transform(this.order_Data?.grand_total + this.order_Data?.delivery_charges, '1.2-2')
    } else {
      grand_total = this._decimalPipe.transform(this.order_Data?.grand_total, '1.2-2')
    }
    let total_tax: any = 0
    this.taxList.forEach(tax => {
      total_tax = (parseFloat(total_tax) + parseFloat(tax.tax_amount));
    });
    const invoice = new Invoice({
      sellerName: this.storeDetailData.name,
      vatRegistrationNumber: this.storeDetailData.gst_number,
      invoiceTimestamp: date,
      invoiceTotal: grand_total,
      invoiceVatTotal: total_tax.toString(),
    });
    const imageData = await invoice.render();
    this.qrCodeImage = imageData
    return imageData
  }

  

}
