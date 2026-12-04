import { Injectable } from '@angular/core';
import { AngularFireMessaging } from '@angular/fire/messaging';
import { ToastrService } from 'ngx-toastr';
import { BehaviorSubject } from 'rxjs'

@Injectable()
export class MessagingService {

  currentMessage = new BehaviorSubject(null);
  public notificationAry = [];
  list = []


  constructor(private angularFireMessaging: AngularFireMessaging, private toastr: ToastrService,) {
    this.angularFireMessaging.messaging.subscribe(
      (_messaging) => {
        _messaging.onMessage = _messaging.onMessage.bind(_messaging);
        _messaging.onTokenRefresh = _messaging.onTokenRefresh.bind(_messaging);
      }
    )
  }

  requestPermission() {
    this.angularFireMessaging.requestToken.subscribe(
      (token) => {
        console.log('fcm_token', token)
        localStorage.setItem('fcm_token', JSON.stringify(token));
      },
      (err) => {
        console.error('Unable to get permission to notify.', err);
      }
    );
  }

  receiveMessage() {
    this.angularFireMessaging.messages.subscribe(
      (payload: any) => {
        // console.log("new message received. ", payload);
        // this.toastr.success(payload?.notification?.body, payload?.notification?.title)
        // console.log('order ID ', payload.data.id)
        // console.log('message.data.id ' + payload.data.id + ' Index OF' + this.list.indexOf(payload.data.id))
        // if (this.list.indexOf(payload.data.id) == -1) {
        //   this.list.push(payload.data.id);
        // }
        // console.log('list push ', this.list)
        // localStorage.setItem("notification", JSON.stringify(this.list))
        // this.currentMessage.next(payload);
      })
  }
}