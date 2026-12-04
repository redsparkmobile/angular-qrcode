import { Injectable } from '@angular/core';
import { DataPassingService } from './data-passing.service';
import { LocalService } from './local.service';

@Injectable({
  providedIn: 'root'
})
export class CartcalculationService {
  
  cartData: any = [];
  subTotal: any = 0;
  itemTotal: any = 0;
  deliveryFees: any = 0;
  roundedValue: any = 0
  paymentAmount: any;
  taxDisplay: any = 0;
  totalQuantity: any;
  addOnItemAry: any = [];
  removeItemAry: any = [];
  finalTax: any = [];

  constructor(public localService: LocalService, public dataService: DataPassingService,
  ) {
    this.cartData = this.getcartData();
  }

  public getcartData() {
    return JSON.parse(localStorage.getItem('cartItems')) ? JSON.parse(localStorage.getItem('cartItems')) : [];
  }


  inc(index) {
    this.cartData = this.getcartData();
    this.cartData[index].quantity = this.cartData[index].quantity + 1;
    //this.cartData[index].old_quantity = this.cartData[index].old_quantity + 1;
    //console.log(this.cartData[index].quantity)
    // this.cartData[index].calDiscount = this.cartData[index].discount * this.cartData[index].quantity;
    this.changeQnt(this.cartData[index].quantity, index);
  }

  dec(index) {
    this.cartData = this.getcartData();
    if (this.cartData[index].quantity > 1) {
      this.cartData[index].quantity = this.cartData[index].quantity - 1;
     // this.cartData[index].old_quantity = this.cartData[index].old_quantity - 1;
      // this.cartData[index].calDiscount = this.cartData[index].discount * this.cartData[index].quantity;
      this.changeQnt(this.cartData[index].quantity, index)
    } else {
      // alert()
      this.cartData.splice(index, 1);
      this.localService.setCartJsonValue("cartItems", JSON.stringify(this.cartData));
      this.dataService.updateCartData(this.cartData);
      this.dataService.updateCartDataLength(this.cartData.length);
      this.finalCalculation()
    }
  }

  changeQnt(qnt, index) {
    // console.log(this.cartData)
    var tp = this.cartData[index].standard_price;
    // var tp = this.cartData[index].standard_price;

    // var splitted = this.cartData[index].tabTotal.split("₹", 1)
    // console.log(splitted)
    var num = Number(qnt) * Number(tp);
    this.cartData[index].calPrice = num.toFixed(2);
    this.localService.setCartJsonValue("cartItems", JSON.stringify(this.cartData));
    this.dataService.updateCartData(this.cartData);
    this.finalCalculation();
  }

  //   finalCalculation() {
  //   var taxList = []
  //   if (this.cartData.length > 0) {
  //     var price = 0;
  //     this.cartData = JSON.parse(this.localService.getCartJsonValue('cartItems'))
  //     this.cartData.forEach(cartItem => {
  //       if (cartItem.tender_profiles.length > 0) {
  //         cartItem.tender_profiles.forEach(tender => {
  //           // 13
  //           // if (tender.id == 13 || tender.id == 468) {
  //             // if (tender.pivot.price == "0" || tender.pivot.price == "0.0" || tender.pivot.price == "0.00" || tender.pivot.price == "") {
  //             //   price = price + (Number(cartItem.standard_price) * cartItem.quantity);
  //             // } else {
  //             //   price = price + (Number(tender.pivot.price) * cartItem.quantity);
  //             // }
  //           // } else {
  //           // }
  //         });


  //       }
  //       this.addOnItemAry = this.cartData.addOnItemAry ? JSON.stringify(this.cartData.addOnItemAry) : '[]';
  //       this.removeItemAry = this.cartData.removeItemAry ? JSON.stringify(this.cartData.removeItemAry) : '[]';
  //       if(this.addOnItemAry) {
  //         price = price + (Number(cartItem.calPrice) * cartItem.quantity);
  //       } else{
  //         price = price + (Number(cartItem.standard_price) * cartItem.quantity);

  //       }
  //       // price = price + (Number(cartItem.standard_price) * cartItem.quantity);
  //       console.log('cartItem', cartItem)
  //       if (cartItem?.store_tax?.length > 0) {
  //         cartItem.store_tax.forEach(element => {
  //           let cal = 0;
  //           if (parseInt(element.tax_type) == 1) {
  //             if (parseInt(cartItem.addon_variation_combine) != 1) {
  //               let per = 0;
  //               let findTender = undefined
  //               if (findTender) {
  //                 let taxPrice = Number(findTender.pivot.tax_include_price) * cartItem.quantity;
  //                 per = (taxPrice * parseFloat(element.tax_value)) / 100;

  //               } else {
  //                 let taxPrice = Number(cartItem.tax_include_price) * cartItem.quantity;
  //                 per = (taxPrice * parseFloat(element.tax_value)) / 100;
  //               }
  //               cal += per;
  //             } else {
  //               let size = cartItem.size;
  //               let sum = 0;
  //               let per = 0;
  //               sum += parseFloat(size.tax_include_price);
  //               cartItem.store_addons.forEach(addon => {
  //                 if (addon.selected) {
  //                   sum += parseFloat(addon.tax_include_price);
  //                 }
  //               });
  //               let taxPrice = Number(sum) * cartItem.pricelookup_qty;
  //               per = (taxPrice * parseFloat(element.tax_value)) / 100;
  //               cal += per;
  //             }
  //           } else {
  //             let per = parseInt(element.tax_value);
  //             cal = per;
  //           }
  //           element.tax_cal = cal;
  //           element.standard_price = cartItem.standard_price;
  //           element.tax_include_price = cartItem.tax_include_price;
  //           taxList.push(element)
  //         });
  //         console.log(taxList)
  //       }
  //       let list = [];
  //       let taxC = 0;
  //       let tax_value;
  //       taxList.forEach(tax => {

  //         taxC += tax.tax_cal;
  //         // name = tax.display_name;
  //         if (tax.tax_type == "1") {
  //           tax_value = tax.tax_value + " %"
  //         } else {
  //           tax_value = tax.tax_value + " ₹"
  //         }

  //       });
  //       let mycal = {
  //         // name: name,
  //         amt: taxC.toFixed(2),
  //         tax_value: tax_value
  //       }
  //       this.taxDisplay = mycal.amt;
  //     });
  //     var subTot = price;
  //     this.itemTotal = subTot.toFixed(2);
  //     console.log('itemTotal',this.itemTotal)

  //     this.subTotal = subTot.toFixed(2);
  //     console.log('subTotal',this.subTotal)

  //     this.paymentAmount = this.subTotal
  //     console.log('paymentAmount',this.paymentAmount)


  //   } else {
  //     this.cartData = []
  //   }
  // }

  finalCalculation() {
    let sub_total = 0;
    let item_total = 0;

    var taxList = [];
    var newstTax = [];
    var taxSubList = []
    let selectedTender = JSON.parse(localStorage.getItem('tender_profile'));
    let tender_profiles = [];
    if (this.cartData.length > 0) {
      var price = 0;
      this.cartData = JSON.parse(this.localService.getCartJsonValue('cartItems'))
      this.cartData.forEach(cartItem => {

        // if (cartItem.tender_profiles.length > 0) {
          let findTender;
          if (cartItem?.tender_profiles?.length > 0 && selectedTender) {
             findTender = cartItem.tender_profiles.find(x => x.name === selectedTender.name && Number(x.pivot.price) > 0);
           }
          if ((cartItem.add_group_id == 0 && cartItem.remove_group_id == 0) || (cartItem.add_group_id == undefined && cartItem.remove_group_id == undefined)) {
            if (findTender) {
              cartItem.price = parseFloat(findTender.pivot.price).toFixed(2);
              cartItem.pricelookup_cartItem_price = cartItem.price;
              let into = cartItem.price * cartItem.quantity;
              cartItem.calPrice = into.toFixed(2);
            } else {
              cartItem.price = parseFloat(cartItem.standard_price).toFixed(2);
              cartItem.pricelookup_cartItem_price = parseFloat(cartItem.standard_price).toFixed(2);
              let into = cartItem.price * cartItem.quantity;
              cartItem.calPrice = into.toFixed(2);
            }
          } else {
            if (findTender) {
              cartItem.price = parseFloat(findTender.pivot.price).toFixed(2);
              cartItem.pricelookup_cartItem_price = cartItem.price;
              let into = (parseFloat(cartItem.price) + parseFloat(cartItem.addOnprice)) * cartItem.quantity;
              cartItem.calPrice = into.toFixed(2);
            } else {
              cartItem.price = parseFloat(cartItem.standard_price).toFixed(2);
              cartItem.pricelookup_cartItem_price = parseFloat(cartItem.standard_price).toFixed(2);
              let into = (parseFloat(cartItem.price) + parseFloat(cartItem.addOnprice)) * cartItem.quantity;
              cartItem.calPrice = into.toFixed(2);
            }
          }
        // } else {
        //   cartItem.pricelookup_cartItem_price = cartItem.price;
        //   cartItem.pricelookup_item_price = cartItem.price;
        // }

        if ((cartItem.add_group_id == 0 && cartItem.remove_group_id == 0) || (cartItem.add_group_id == undefined && cartItem.remove_group_id == undefined)) {
          sub_total += parseFloat(cartItem.price) * parseInt(cartItem.quantity);
          item_total += parseFloat(cartItem.price) * parseInt(cartItem.quantity);
        } else {
          sub_total += parseFloat(cartItem.calPrice)
          item_total += parseFloat(cartItem.calPrice)
          // console.log('sub_total',sub_total)
          // console.log('item_total',item_total)

        }

        this.addOnItemAry = this.cartData.addOnItemAry ? JSON.stringify(this.cartData.addOnItemAry) : '[]';
        this.removeItemAry = this.cartData.removeItemAry ? JSON.stringify(this.cartData.removeItemAry) : '[]';

        // console.log('cartItem', cartItem)
        if (cartItem?.store_tax?.length > 0) {
          cartItem.store_tax.forEach(element => {
            let cal = 0;
            if (parseInt(element.tax_type) == 1) {
              if (parseInt(cartItem.addon_variation_combine) != 1) {
                let per = 0;
                let findTender = undefined
                if (findTender) {
                  let taxPrice = Number(findTender.pivot.tax_include_price) * cartItem.quantity;
                  per = (taxPrice * parseFloat(element.tax_value)) / 100;

                } else {
                  let taxPrice = Number(cartItem.tax_include_price) * cartItem.quantity;
                  per = (taxPrice * parseFloat(element.tax_value)) / 100;
                }
                cal += per;
              } else {
                let size = cartItem.size;
                let sum = 0;
                let per = 0;
                sum += parseFloat(size.tax_include_price);
                cartItem.store_addons.forEach(addon => {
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
            element.tax_cal = cal;
            //console.log("taxcallll", element.tax_cal);
            element.standard_price = cartItem.standard_price;
            element.tax_include_price = cartItem.tax_include_price;
            taxList.push(element)
          });
        }

        let list = [];
        let taxC = 0;
        let tax_value;
        taxList.forEach(tax => {
          //console.log("taxtax",tax)
          taxC += tax.tax_cal;
          // name = tax.display_name;
          if (tax.tax_type == "1") {
            tax_value = tax.tax_value + " %"
          } else {
            tax_value = tax.tax_value + " ₹"
          }
        });

        // console.log("final final" , this.finalTax)
        let mycal = {
          //  name: name,
          amt: taxC.toFixed(2),
          tax_value: tax_value,
          //tax_amt: this.getTaxAmt(taxList),
        }
        //console.log("taxamtttt" , mycal.tax_amt)
        this.taxDisplay = mycal.amt;
      });
      this.taxDisplay = this.finalTax

      this.finalTax = [];
      taxList.forEach(tax => {
        if (this.finalTax) {
          let index = this.finalTax.findIndex(x => x.id === tax.id);
          if (index != -1) {
            //  console.log("this.finalTax[index]",this.finalTax[index]+"/"+index)
            //console.log("tax",tax)
            this.finalTax[index].tax_cal = this.finalTax[index].tax_cal + tax.tax_cal;
          } else {
            this.finalTax.push(tax);
          }
        } else {
          this.finalTax.push(tax);
        }
      });

      // console.log("finalTaxfinalTax",this.finalTax)

      var subTot = price;

      this.itemTotal = item_total.toFixed(2);
      //console.log('itemTotal',this.itemTotal)

      this.subTotal = sub_total.toFixed(2);
      // console.log('subTotal',this.subTotal)

      this.paymentAmount = this.subTotal
      // console.log('paymentAmount',this.paymentAmount)


    } else {
      this.cartData = []
    }
  }

  removeCartItem(index) {
    this.cartData = this.getcartData();
    this.cartData.splice(index, 1);
    this.localService.setCartJsonValue("cartItems", JSON.stringify(this.cartData));
    this.dataService.updateCartData(this.cartData);
    this.dataService.updateCartDataLength(this.cartData.length);
  }

}
