import { Component, OnInit } from '@angular/core';
// import { Router } from '@angular/router';
// import { NgxSpinnerService } from 'ngx-spinner';
// import { appConfig } from 'src/app/app-config';
// import { CartcalculationService } from 'src/app/services/cartcalculation.service';
// import { DataPassingService } from 'src/app/services/data-passing.service';
// import { LocalService } from 'src/app/services/local.service';
// import { MainService } from 'src/app/services/main.service';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit {

  // cartData: any = [];
  // subTotal: any = 0;
  // currency_symbol: any;
  // appConfig = appConfig;
  // addonItems = [];
  // finalTax: any = [];
  // store_address;
  // store_name;
  // storeDetailData: any = {}
  // taxDisplay: any = 0;
  // itemTotal: any = 0;
  // deliveryFees: any = 0;
  // roundedValue: any = 0
  // paymentAmount: any;
  // userData: any
  // table_id: any;
  // totalQuantity = 0;
  // loaded: Boolean = false;
  // addOnItemAry: any = [];
  // removeItemAry: any = [];
  // deliveryBtn: any = 2;
  // distance_total: any = 0;
  // temp_distance_total: any = 0;
  // addressList: any = [];
  // tempList: any = [];
  // decodeData: any = {}
  // homeData: any = {}
  // token: any;
  // pickupBtn: any = 0

  // constructor(public localService: LocalService, public dataService: DataPassingService,
  //   public cartService: CartcalculationService, public dataPassService: DataPassingService,
  //   public mainService: MainService, private spinner: NgxSpinnerService, public router: Router) {
  //   this.currency_symbol = localStorage.getItem('currency_symbol');
  //   this.store_name = localStorage.getItem('store_name');
  //   this.store_address = localStorage.getItem('store_address');
  //   this.userData = JSON.parse(localStorage.getItem('userData'));
  //   // this.loaded = true;

  //   this.table_id = localStorage.getItem('table_id')
  //   this.token = localService.getJsonValue('user_token');
  //   this.storeDetailData = JSON.parse(localStorage.getItem('store_detail'))
  //   this.getHomeData();
  //   //  this.storeDetail();
  //   var data = JSON.parse(localStorage.getItem('decodeStoreData'))
  //   this.decodeData = data

  //   //  setTimeout(() => {
  //   //   this.storeDetail();
  //   //  }, 2000);
  //   this.dataService.shareCart
  //     .subscribe(
  //       data => {
  //         this.getHomeData();
  //         this.currency_symbol = localStorage.getItem('currency_symbol');
  //         //  this.cartData = JSON.parse(localStorage.getItem('cartItems')) ? JSON.parse(localStorage.getItem('cartItems')) : [];
  //         this.cartData = JSON.parse(localService.getCartJsonValue('cartItems')) ? JSON.parse(localService.getCartJsonValue('cartItems')) : [];
  //         this.finalCalculation();

  //         // this.loaded = true;
  //         if (this.deliveryBtn == 2 && this.decodeData.type == 0 ) {
  //           setTimeout(() => {
  //             this.deliveryBtn = 2
  //             // console.log(this.deliveryBtn)
  //           }, 1000);
  //         }

  //         //console.log(this.deliveryBtn)
  //         setTimeout(() => {
  //           if (this.token) {
  //             if (this.decodeData.type == 0 && this.deliveryBtn == 2 && this.homeData.delivery_status == 1) {
  //               this.getAddressList()
  //               console.log('cart constructor getAddressList')
  //             }
  //           }
  //         }, 1000);
  //       })

  // }

  // isEmpty(obj) {
  //   for (var key in obj) {
  //     if (obj.hasOwnProperty(key))
  //       return false;
  //   }
  //   return true;
  // }

  ngOnInit(): void {

    // this.dataService.shareDeliveryBtn
    //   .subscribe(
    //     data => {
    //       if (this.isEmpty(data)) {
    //         //(data)
    //         this.deliveryBtn = data
    //         // console.log(this.deliveryBtn)
    //         if (this.token) {
    //           if (this.decodeData.type == 0 && this.deliveryBtn == 2 && this.homeData.delivery_status == 1) {
    //             this.getAddressList()
    //             console.log('cart ngOnInit getAddressList')
    //           }
    //         }
    //         this.finalCalculation()

    //       }

    //     })
  }

  // storeDetail() {
  //   var data = new FormData();
  //   data.append('store_id', localStorage.getItem('store_id'));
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

  // getHomeData() {
  //   var data = new FormData();
  //   data.append('store_id', localStorage.getItem('store_id'));
  //   this.mainService.homeData(data)
  //     .subscribe(
  //       res => {
  //         if (res.status == 1) {
  //           this.homeData = res.data
  //           localStorage.setItem('is_store_closed', this.homeData.is_store_closed)
  //           if (this.homeData.pickup_status == 1 && this.homeData.delivery_status == 0)
  //             this.pickupBtn = 1
  //           // console.log(this.pickupBtn)
  //         } else {
  //           this.pickupBtn = 0
  //           // console.log(this.pickupBtn)
  //         }
  //       },
  //       err => {
  //       })
  // }

  // inc(index) {
  //   //  
  //   this.cartData.forEach(cartItem => {
  //     this.totalQuantity = cartItem.quantity + 1;
  //     this.dataPassService.updateCartDataLength(this.totalQuantity);
  //   });
  //   if (this.homeData.delivery_status == 1) {
  //     this.deliveryBtn == 2
  //   }
  //   this.cartService.inc(index);
  //   this.finalCalculation()
  // }

  // dec(index) {
  //   //  
  //   this.cartData.forEach(cartItem => {
  //     this.totalQuantity = cartItem.quantity - 1;
  //     this.dataPassService.updateCartDataLength(this.totalQuantity);

  //   });
  //   if (this.cartData.length > 0) {
  //     this.itemTotal = 0
  //     this.taxDisplay = 0
  //     this.subTotal = 0
  //     this.deliveryFees = 0
  //     this.roundedValue = 0
  //     this.distance_total = 0
  //     this.finalTax = [];
  //   } else {
  //   }
  //   this.cartService.dec(index);
  //   this.finalCalculation();
  // }

  // removeCartItem(index) {
  //   this.cartService.removeCartItem(index);
  //   this.subTotal = ""
  //   this.itemTotal = ""
  //   this.taxDisplay = ""
  //   this.deliveryFees = ""
  //   this.distance_total = ""
  //   this.finalCalculation();
  //   this.finalTax = []
  // }

  // getAddressList() {
  //   let data = {
  //     user_id: this.userData.id
  //   }
  //   this.mainService.customerAddressList(data)
  //     .subscribe(
  //       res => {
  //         if (res.status == 1) {
  //           let tempaddressList = res.data;
  //           tempaddressList.forEach((address, index) => {
  //             if (address.set_default == 1) {
  //               //   
  //               this.tempList = tempaddressList[index];
  //               // 
  //               if (this.cartData.length > 0 && this.homeData.delivery_status == 1) {

  //                 this.calcCrow(this.storeDetailData.latitude, this.storeDetailData.longitude, this.tempList.lat, this.tempList.lng).toFixed(1)
  //                 this.distance_total = Number((this.temp_distance_total)) * Number((this.storeDetailData.deliver_charge_km))
  //                 console.log('this.distance_total if', this.distance_total)
  //                 this.finalCalculation()
  //               } else {
  //                 this.distance_total = 0
  //                 console.log('this.distance_total else', this.distance_total)
  //                 this.finalCalculation()
  //               }

  //               //console.log(this.distance_total)
  //             }
  //             this.addressList = tempaddressList;
  //           });
  //           // this.loaded = true;
  //         }
  //         else {
  //           this.addressList = []
  //           // this.loaded = true;
  //         }
  //       },
  //       err => {
  //         // this.loaded = true;
  //         //console.log(err)
  //       })
  // }

  // calcCrow(lat1, lon1, lat2, lon2) {
  //   var R = 6371; // km
  //   var dLat = this.toRad(lat2 - lat1);
  //   var dLon = this.toRad(lon2 - lon1);
  //   var lat12 = this.toRad(lat1);
  //   var lat22 = this.toRad(lat2);

  //   var a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
  //     Math.sin(dLon / 2) * Math.sin(dLon / 2) * Math.cos(lat12) * Math.cos(lat22);
  //   var c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  //   var d = R * c;
  //   this.temp_distance_total = d.toFixed(2)
  //   //console.log(this.temp_distance_total)

  //   return d;

  // }

  // // Converts numeric degrees to radians
  // toRad(Value) {
  //   return Value * Math.PI / 180;
  // }

  // finalCalculation() {
  //   // 
  //   let sub_total = 0;
  //   let item_total = 0;
  //   var taxList = [];
  //   var newstTax = [];
  //   var taxSubList = []
  //   let selectedTender = JSON.parse(localStorage.getItem('tender_profile'));
  //   let tender_profiles = [];
  //   this.cartData = JSON.parse(this.localService.getCartJsonValue('cartItems'))

  //   if (this.cartData) {
  //     if (this.cartData.length > 0) {

  //       var price = 0;
  //       this.cartData.forEach(cartItem => {
  //         // 
  //         if (cartItem.tender_profiles.length > 0) {
  //           let findTender = cartItem.tender_profiles.find(x => x.name === selectedTender.name);
  //           if ((cartItem.add_group_id == 0 && cartItem.remove_group_id == 0) || (cartItem.add_group_id == undefined && cartItem.remove_group_id == undefined)) {
  //             if (findTender) {
  //               cartItem.price = parseFloat(findTender.pivot.price).toFixed(2);
  //               cartItem.pricelookup_cartItem_price = cartItem.price;
  //               let into = cartItem.price * cartItem.quantity;
  //               cartItem.calPrice = into.toFixed(2);
  //             } else {
  //               cartItem.price = parseFloat(cartItem.standard_price).toFixed(2);
  //               cartItem.pricelookup_cartItem_price = parseFloat(cartItem.standard_price).toFixed(2);
  //               let into = cartItem.price * cartItem.quantity;
  //               cartItem.calPrice = into.toFixed(2);
  //             }
  //           } else {
  //             if (findTender) {
  //               cartItem.price = parseFloat(findTender.pivot.price).toFixed(2);
  //               cartItem.pricelookup_cartItem_price = cartItem.price;
  //               let into = (parseFloat(cartItem.price) + parseFloat(cartItem.addOnprice)) * cartItem.quantity;
  //               cartItem.calPrice = into.toFixed(2);
  //             } else {
  //               cartItem.price = parseFloat(cartItem.standard_price).toFixed(2);
  //               cartItem.pricelookup_cartItem_price = parseFloat(cartItem.standard_price).toFixed(2);
  //               // cartItem.pricelookup_item_price = parseFloat(cartItem.standard_price).toFixed(2);
  //               // console.log( cartItem.pricelookup_item_price)

  //               let into = (parseFloat(cartItem.price) + parseFloat(cartItem.addOnprice)) * cartItem.quantity;
  //               cartItem.calPrice = into.toFixed(2);
  //               // console.log("item.cal_price",cartItem.calPrice)
  //               // console.log('else')
  //             }
  //           }
  //         } else {
  //           cartItem.pricelookup_cartItem_price = cartItem.price;
  //           cartItem.pricelookup_item_price = cartItem.price;
  //         }

  //         if ((cartItem.add_group_id == 0 && cartItem.remove_group_id == 0) || (cartItem.add_group_id == undefined && cartItem.remove_group_id == undefined)) {
  //           sub_total += parseFloat(cartItem.price) * parseInt(cartItem.quantity);
  //           item_total += parseFloat(cartItem.price) * parseInt(cartItem.quantity);
  //         } else {
  //           sub_total += parseFloat(cartItem.calPrice)
  //           item_total += parseFloat(cartItem.calPrice)
  //         }

  //         //  
  //         this.addOnItemAry = this.cartData.addOnItemAry ? JSON.stringify(this.cartData.addOnItemAry) : '[]';
  //         this.removeItemAry = this.cartData.removeItemAry ? JSON.stringify(this.cartData.removeItemAry) : '[]';

  //         if (cartItem?.store_tax?.length > 0) {
  //           cartItem.store_tax.forEach(element => {
  //             let cal = 0;
  //             if (parseInt(element.tax_type) == 1) {
  //               if (parseInt(cartItem.addon_variation_combine) != 1) {
  //                 if (parseInt(cartItem.add_group_id) == 0 || parseInt(cartItem.remove_group_id) == 0) {

  //                   let per = 0;
  //                   let findTender = undefined;
  //                   if (findTender) {
  //                     let taxPrice = Number(findTender.pivot.tax_include_price) * cartItem.quantity;
  //                     per = (taxPrice * parseFloat(element.tax_value)) / 100;
  //                   } else {
  //                     let taxPrice = Number(cartItem.tax_include_price) * cartItem.quantity;
  //                     if (findTender) {
  //                       taxPrice = Number(findTender.pivot.tax_include_price) * cartItem.pricelookup_qty;
  //                     }
  //                     per = (taxPrice * parseFloat(element.tax_value)) / 100;
  //                   }
  //                   cal += per;
  //                 } else {

  //                   let per = 0;
  //                   if (cartItem.add_group_id > 0 || cartItem.remove_group_id > 0) {
  //                     // || item?.removeItemAry?.length > 0
  //                     if (cartItem?.addOnItemAry?.length > 0) { // addon and reomve select

  //                       // console.log('item.addOnItemAry ', item.addOnItemAry)
  //                       let cal = 0;

  //                       cartItem.addOnItemAry.forEach(element => {
  //                         cal += parseFloat(element.tax_include_price);

  //                       });

  //                       let findTender = undefined;
  //                       let taxPrice = (Number(cartItem.tax_include_price) + cal) * cartItem.quantity;
  //                       if (findTender) {
  //                         taxPrice = (Number(findTender.pivot.tax_include_price) + cal) * cartItem.quantity;
  //                         //element.tax_include_price = (Number(item.tax_include_price) + cal);
  //                       }
  //                       per = (taxPrice * parseFloat(element.tax_value)) / 100;

  //                     } else { // not select

  //                       let findTender = undefined;
  //                       let taxPrice = Number(cartItem.tax_include_price) * cartItem.quantity;
  //                       if (findTender) {
  //                         taxPrice = Number(findTender.pivot.tax_include_price) * cartItem.quantity;
  //                         //element.tax_include_price = (Number(item.tax_include_price) + cal);
  //                       }
  //                       per = (taxPrice * parseFloat(element.tax_value)) / 100;
  //                     }

  //                   } else {
  //                     let findTender = undefined
  //                     if (findTender) {
  //                       let taxPrice = Number(findTender.pivot.tax_include_price) * cartItem.quantity;
  //                       per = (taxPrice * parseFloat(element.tax_value)) / 100;

  //                     } else {
  //                       let taxPrice = Number(cartItem.tax_include_price) * cartItem.quantity;
  //                       per = (taxPrice * parseFloat(element.tax_value)) / 100;
  //                     }
  //                   }
  //                   cal += per;
  //                 }
  //               } else {
  //                 let size = cartItem.size;
  //                 let sum = 0;
  //                 let per = 0;
  //                 sum += parseFloat(size.tax_include_price);
  //                 cartItem.store_addons.forEach(addon => {
  //                   if (addon.selected) {
  //                     sum += parseFloat(addon.tax_include_price);
  //                   }
  //                 });
  //                 let taxPrice = Number(sum) * cartItem.pricelookup_qty;
  //                 per = (taxPrice * parseFloat(element.tax_value)) / 100;
  //                 cal += per;
  //               }
  //             } else {
  //               let per = parseInt(element.tax_value);
  //               cal = per;
  //             }
  //             element.tax_cal = cal;
  //             element.standard_price = cartItem.standard_price;
  //             element.tax_include_price = cartItem.tax_include_price;
  //             taxList.push(element)
  //           });
  //         }

  //         // if (cartItem?.store_tax?.length > 0) {
  //         //   //let stTax = JSON.parse(cartItem.store_tax)

  //         //   cartItem.store_tax.forEach(element => {

  //         //     let cal = 0;
  //         //     if (parseInt(element.tax_type) == 1) {

  //         //       if (parseInt(cartItem.add_group_id) == 0 || parseInt(cartItem.remove_group_id) == 0) {

  //         //         let per = 0;
  //         //         let findTender = tender_profiles.find(x => x.name === selectedTender.name);
  //         //         if (findTender) {

  //         //             let taxPrice = Number(findTender.pivot.tax_include_price) * cartItem.pricelookup_qty;
  //         //             per = (taxPrice * parseFloat(element.tax_value)) / 100;

  //         //         } else {

  //         //             let taxPrice = Number(cartItem.tax_include_price) * cartItem.pricelookup_qty;
  //         //              if (findTender) {
  //         //               taxPrice = Number(findTender.pivot.tax_include_price) * cartItem.pricelookup_qty;
  //         //             }
  //         //             per = (taxPrice * parseFloat(element.tax_value)) / 100;

  //         //         }
  //         //         cal += per;
  //         //       } else {

  //         //         let per = 0;

  //         //         if (cartItem.add_group_id > 0 || cartItem.remove_group_id > 0) {

  //         //           if (cartItem?.addOnItemAry?.length > 0) { // addon and reomve select

  //         //             let cal = 0;
  //         //             if (cartItem.is_substitute == 0) {
  //         //               cartItem.addOnItemAry.forEach(element => {
  //         //                 cal += parseFloat(element.tax_include_price);
  //         //               });
  //         //             }

  //         //               let taxPrice = (Number(cartItem.tax_include_price) + cal) * cartItem.pricelookup_qty;
  //         //               let findTender = tender_profiles.find(x => x.name === selectedTender.name);
  //         //               if (findTender) {
  //         //                 taxPrice = (Number(findTender.pivot.tax_include_price) + cal) * cartItem.pricelookup_qty;
  //         //                 //element.tax_include_price = (Number(cartItem.tax_include_price) + cal);
  //         //               }
  //         //               per = (taxPrice * parseFloat(element.tax_value)) / 100;

  //         //           } else { // not select

  //         //                 let taxPrice = Number(cartItem.tax_include_price) * cartItem.pricelookup_qty;
  //         //                 let findTender = tender_profiles.find(x => x.name === selectedTender.name);
  //         //               if (findTender) {
  //         //                   taxPrice = Number(findTender.pivot.tax_include_price) * cartItem.pricelookup_qty;
  //         //                   //element.tax_include_price = (Number(cartItem.tax_include_price) + cal);
  //         //                 }
  //         //                 per = (taxPrice * parseFloat(element.tax_value)) / 100;
  //         //               }

  //         //         }

  //         //         cal += per;
  //         //       }

  //         //     } else {
  //         //       let per = parseInt(element.tax_value);
  //         //       cal = per;
  //         //     }

  //         //     element.tax_cal = cal;
  //         //     element.standard_price = cartItem.standard_price;
  //         //     element.tax_include_price = cartItem.tax_include_price;
  //         //     taxList.push(element)
  //         //     //newstTax.push(element)
  //         //     // element.tax_cal = cal;
  //         //     // taxList.push(element)
  //         //     console.log('newstTax',newstTax)
  //         //   });
  //         //   cartItem.taxes = newstTax;//adding new tax to cartItem

  //         // }

  //         let list = [];
  //         let taxC = 0;
  //         let tax_value;
  //         taxList.forEach(tax => {
  //           taxC += tax.tax_cal;
  //           // name = tax.display_name;
  //           if (tax.tax_type == "1") {
  //             tax_value = tax.tax_value + " %"
  //           } else {
  //             tax_value = tax.tax_value + " ₹"
  //           }
  //         });

  //         let mycal = {
  //           //  name: name,
  //           amt: taxC.toFixed(2),
  //           tax_value: tax_value,
  //           //tax_amt: this.getTaxAmt(taxList),
  //         }
  //         this.taxDisplay = mycal.amt;
  //       });
  //       this.taxDisplay = this.finalTax

  //       this.finalTax = [];

  //       taxList.forEach(tax => {
  //         if (this.finalTax) {
  //           let index = this.finalTax.findIndex(x => x.id === tax.id);
  //           if (index != -1) {
  //             this.finalTax[index].tax_cal = this.finalTax[index].tax_cal + tax.tax_cal;
  //             // console.log(this.finalTax)
  //           } else {
  //             this.finalTax.push(tax);
  //             // console.log(this.finalTax)
  //             // this.dataService.updateCartData(this.finalTax);
  //           }
  //         } else {
  //           this.finalTax.push(tax);
  //         }
  //       });
  //       // this.dataService.updateCartData(this.finalTax);


  //       var subTot = price;
  //       this.itemTotal = item_total.toFixed(2);
  //       // 

  //       if (this.deliveryBtn != 2 && this.homeData.delivery_status == 1) {
  //         this.subTotal = sub_total.toFixed(2);
  //         this.distance_total = 0
  //         console.log('distance_total', this.distance_total)
  //       } else {
  //         var data = Number(sub_total) + Number(this.distance_total)
  //         this.subTotal = data.toFixed(2)
  //         console.log('distance_total', this.distance_total)
  //       }
  //       let gt = sub_total.toFixed(2);
  //       let roundvalue = Math.round(parseFloat(gt));
  //       let roundOff: any = Math.abs(roundvalue - parseFloat(gt));
  //       this.paymentAmount = this.subTotal
  //       this.loaded = true;

  //     }
  //   }
  //   else {
  //     this.cartData = []
  //   }
  // }

  // groupBy(taxList, keyGetter) {
  //   const map = new Map();

  //   taxList.forEach((item) => {
  //     const key = keyGetter(item);
  //     const collection = map.get(key);
  //     if (!collection) {
  //       map.set(key, [item]);
  //     } else {
  //       collection.push(item);
  //     }
  //   });
  //   return map;
  // }

  // groupBy(taxList, keyGetter) {
  //   const map = new Map();

  //   taxList.forEach((item) => {
  //     const key = keyGetter(item);
  //     const collection = map.get(key);
  //     if (!collection) {
  //       map.set(key, [item]);
  //     } else {
  //       collection.push(item);
  //     }
  //   });
  //   return map;
  // }
}
