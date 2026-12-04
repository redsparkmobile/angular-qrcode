import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { appConfig } from '../app-config';
import { map } from 'rxjs/operators'
import { LocalService } from './local.service';
@Injectable({
  providedIn: 'root'
})
export class MainService {
  public mheaders;
  baseURL = 'https://apitest.myfatoorah.com';

  constructor(private http: HttpClient, public localService: LocalService) {
    this.mheaders = { 'Authorization': 'Bearer ' + JSON.parse(localStorage.getItem('user_token')) };
  }

  getstoreList(data) {
    return this.http.post<any>(appConfig.apiUrl + '/storelist', data)
      .pipe(map(res => {
        return res;
      }))
  }

  getstoreListLocation(data) {
    return this.http.post<any>(appConfig.apiUrl + '/store_list', data)
      .pipe(map(res => {
        return res;
      }))
  }

  storeDetail(data) {
    return this.http.post<any>(appConfig.apiUrl + '/getstore', data)
      .pipe(map(res => {
        return res;
      }))
  }

  homeData(data) {
    // var token = JSON.parse(localStorage.getItem('user_token'))
    // this.mheaders =  { 'Authorization': 'Bearer ' + token };
    return this.http.post<any>(appConfig.apiUrl + '/home', data)
      .pipe(map(res => {
        return res;
      }))
  }

  plucategorylist(data) {
    return this.http.post<any>(appConfig.apiUrl + '/plucategorylist', data)
      .pipe(map(res => {
        return res;
      }))
  }

  decodetable(data) {
    return this.http.post<any>(appConfig.apiUrl + '/qr-decode', data)
      .pipe(map(res => {
        return res;
      }))
  }

  encodetable() {
    return this.http.post<any>(appConfig.apiUrl + '/qr-t', '')
      .pipe(map(res => {
        return res;
      }))
  }

  plumenuitem(data) {
    //menu_items
    return this.http.post<any>(appConfig.apiUrl + '/plumenuitem', data)
      .pipe(map(res => {
        return res;
      }))
  }

  menu_items(data) {
    return this.http.post<any>(appConfig.apiUrl + '/menu_items', data)
      .pipe(map(res => {
        return res;
      }))
  }

  sendOTPForCustomer(data) {
    return this.http.post<any>(appConfig.apiUrl + '/customersendopt', data)
      .pipe(map(res => {
        return res;
      }));
  }

  countryList(data) {
    return this.http.post<any>(appConfig.apiUrl + '/allcountrylist', data)
      .pipe(map(res => {
        return res;
      }));
  }

  verifyOTPForCustomer(data) {
    return this.http.post<any>(appConfig.apiUrl + '/customerlogin', data)
      .pipe(map(res => {
        return res;
      }));
  }

  mamonipay_charge(data) {
    var token = JSON.parse(localStorage.getItem('user_token'))
    this.mheaders = { 'Authorization': 'Bearer ' + token };
    return this.http.post<any>(appConfig.apiUrl + '/payment-gateways/mamonipay/charge', data, { headers: this.mheaders })
      .pipe(map(res => {
        return res;
      }));
  }

  mamonipay_payment_status(data) {
    var token = JSON.parse(localStorage.getItem('user_token'))
    this.mheaders = { 'Authorization': 'Bearer ' + token };
    return this.http.post<any>(appConfig.apiUrl + '/payment-gateways/mamonipay/payment-status', data, { headers: this.mheaders })
      .pipe(map(res => {
        return res;
      }));
  }

  customerAddressList(data) {
    var token = JSON.parse(localStorage.getItem('user_token'))
    this.mheaders = { 'Authorization': 'Bearer ' + token };
    return this.http.post<any>(appConfig.apiUrl + '/customer-address-list', data, { headers: this.mheaders })
      .pipe(map(res => {
        return res;
      }));
  }

  saveAddressForCustomer(data) {
    var token = JSON.parse(localStorage.getItem('user_token'))
    this.mheaders = { 'Authorization': 'Bearer ' + token };
    return this.http.post<any>(appConfig.apiUrl + '/customer-address-addupdate', data, { headers: this.mheaders })
      .pipe(map(res => {
        return res;
      }));
  }

  removeAddressForCustomer(data) {
    var token = JSON.parse(localStorage.getItem('user_token'))
    this.mheaders = { 'Authorization': 'Bearer ' + token };
    return this.http.post<any>(appConfig.apiUrl + '/customer-address-delete', data, { headers: this.mheaders })
      .pipe(map(res => {
        return res;
      }));
  }

  get_payment_options(data) {
    var token = JSON.parse(localStorage.getItem('user_token'))
    this.mheaders = { 'Authorization': 'Bearer ' + token };
    return this.http.post<any>(appConfig.apiUrl + '/get_payment_options', data, { headers: this.mheaders })
      .pipe(map(res => {
        return res;
      }));
  }


  execute_payment(data) {
    var token = JSON.parse(localStorage.getItem('user_token'))
    this.mheaders = { 'Authorization': 'Bearer ' + token };
    return this.http.post<any>(appConfig.apiUrl + '/execute_payment', data, { headers: this.mheaders })
      .pipe(map(res => {
        return res;
      }));
  }

  execute_payment_smobile(data) {
    var token = JSON.parse(localStorage.getItem('user_token'))
    this.mheaders = { 'Authorization': 'Bearer ' + token };
    return this.http.post<any>(appConfig.apiUrl + '/smobilpay', data, { headers: this.mheaders })
      .pipe(map(res => {
        return res;
      }));
  }

  merchant() {
    return this.http.post<any>(appConfig.apiUrl + '/getmerchant', "",)
      .pipe(map(res => {
        return res;
      }));
  }

  serviceNumber() {
    return this.http.post<any>(appConfig.apiUrl + '/getSmobilePayTest', "",)
      .pipe(map(res => {
        return res;
      }));
  }



  check_payment_status(data) {
    var token = JSON.parse(localStorage.getItem('user_token'))
    this.mheaders = { 'Authorization': 'Bearer ' + token };
    return this.http.post<any>(appConfig.apiUrl + '/check_payment_status', data, { headers: this.mheaders })
      .pipe(map(res => {
        return res;
      }));
  }

  create_payment_intent_customer(data) {
    var token = JSON.parse(localStorage.getItem('user_token'))
    this.mheaders = { 'Authorization': 'Bearer ' + token };
    return this.http.post<any>(appConfig.apiUrl + '/create_payment_intent_customer', data, { headers: this.mheaders })
      .pipe(map(res => {
        return res;
      }));
  }

  logout(data) {
    var token = JSON.parse(localStorage.getItem('user_token'))
    this.mheaders = { 'Authorization': 'Bearer ' + token };
    return this.http.post<any>(appConfig.apiUrl + '/logout', data, { headers: this.mheaders })
      .pipe(map(res => {
        return res;
      }));
  }

  getOrderListForCustomer(data) {
    var token = JSON.parse(localStorage.getItem('user_token'))
    this.mheaders = { 'Authorization': 'Bearer ' + token };
    return this.http.post<any>(appConfig.apiUrl + '/orderlist', data, { headers: this.mheaders })
      .pipe(map(res => {
        return res;
      }))
  }

  updateProfileForCustomer(data) {
    var token = JSON.parse(localStorage.getItem('user_token'))
    this.mheaders = { 'Authorization': 'Bearer ' + token };
    return this.http.post<any>(appConfig.apiUrl + '/customeraddupdate', data, { headers: this.mheaders })
      .pipe(map(res => {
        return res;
      }))
  }

  placeOrderForCustomer(data) {
    var token = JSON.parse(localStorage.getItem('user_token'))
    this.mheaders = { 'Authorization': 'Bearer ' + token };
    return this.http.post<any>(appConfig.apiUrl + '/orderplace', data, { headers: this.mheaders })
      .pipe(map(res => {
        return res;
      }));
  }

  getOrderDetailForCustomer(data) {
    var token = JSON.parse(localStorage.getItem('user_token'))
    this.mheaders = { 'Authorization': 'Bearer ' + token };
    return this.http.post<any>(appConfig.apiUrl + '/orderdetail', data, { headers: this.mheaders })
      .pipe(map(res => {
        return res;
      }))
  }

  checkTableStatus(data) {
     var token = JSON.parse(localStorage.getItem('user_token'))
    this.mheaders = { 'Authorization': 'Bearer ' + token };
    return this.http.post<any>(appConfig.apiUrl + '/check-table-status', data, { headers: this.mheaders })
      .pipe(map(res => {
        return res;
      }))
  }


}



