import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DataPassingService {
  private content = new BehaviorSubject<any>({});
  public share = this.content.asObservable()

  private contentOfCart = new BehaviorSubject<any>([]);
  public shareCart = this.contentOfCart.asObservable();

  private contentOfCartLength = new BehaviorSubject<any>([]);
  public shareCartLength = this.contentOfCartLength.asObservable();

  private filterContent = new BehaviorSubject<any>({});
  public filterShare = this.filterContent.asObservable()

  private qrcodeRestData = new BehaviorSubject<any>({});
  public qrcodeRestDataShare = this.qrcodeRestData.asObservable()

  private contentStore = new BehaviorSubject<any>({});
  public shareStore = this.contentStore.asObservable()

  private contentDeliveryBtn = new BehaviorSubject<any>({});
  public shareDeliveryBtn = this.contentDeliveryBtn.asObservable()

  private contentBGColor = new BehaviorSubject<any>({});
  public shareBackGroundColor = this.contentBGColor.asObservable()

  private contentTenderTypeData = new BehaviorSubject<any>([]);
  public shareTenderTypeData = this.contentTenderTypeData.asObservable()

  private contentlogo = new BehaviorSubject<any>({});
  public sharelogo = this.contentlogo.asObservable()

  constructor() {

  }
  
  updateData(text) {
    this.content.next(text)
  }

  updateCartData(text) {
    this.contentOfCart.next(text)
  }

  updateCartDataLength(text) {
    this.contentOfCartLength.next(text)
  }

  updateFilterData(text) {
    this.filterContent.next(text)
  }
  qrcodeRestaurant(text) {
    this.qrcodeRestData.next(text)
  }

  updateDataStore(text) {
    this.contentStore.next(text)
  }

  updateDeliveryButton(text) {
    this.contentDeliveryBtn.next(text)
  }

  updateBackgroundColor(text) {
    this.contentBGColor.next(text)
  }

  updateTenderTypeData(text) {
    this.contentTenderTypeData.next(text)
  }

  updateStoreLogo(text) {
    this.contentlogo.next(text)
  }

  getLanguageData(primary, secondary) {
    if(localStorage.getItem('languageType') == "0") {
      return primary
    } else {
      if(secondary == "" || secondary == undefined || secondary == null) {
        return primary
      } else {
        return secondary
      }
    }
  }
  
}
