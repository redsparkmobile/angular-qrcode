import { Component, OnInit } from '@angular/core';
import { MainService } from 'src/app/services/main.service';
import { ToastrService } from 'ngx-toastr';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-my-account',
  templateUrl: './my-account.component.html',
  styleUrls: ['./my-account.component.css']
})
export class MyAccountComponent implements OnInit {

  profileData: any = {};
  dataChange: Boolean = false;
  pos_header_message_color: any;
  loaded: Boolean = false;


  constructor(public mainService: MainService, private toastr: ToastrService, public translate: TranslateService) {
    var data = JSON.parse(localStorage.getItem('userData'))
    this.profileData = data
    this.pos_header_message_color = localStorage.getItem('pos_header_message_color')
    this.loaded = true;
  }

  ngOnInit(): void {
  }

  updateProfile() {
    let text = "    " + this.profileData.name;
    let result = text.trim();

    if (result == "" || result == undefined) {
      this.toastr.error(this.translate.instant("Please enter valid firstname"));
      return
    }
    let text1 = "    " + this.profileData.lname;
    let result1 = text1.trim();

    if (result1 == "" || result == undefined) {
      this.toastr.error(this.translate.instant("Please enter valid lastname"));
      return
    }
    var data = {
      store_id: localStorage.getItem('store_id'),
      name: this.profileData.name,
      lname: this.profileData.lname,
      phone: this.profileData.phone,
      email: this.profileData.email,
    }
    this.mainService.updateProfileForCustomer(data)
      .subscribe(
        res => {
          if (res.status == 1) {
            this.toastr.success(res.message);
            this.profileData = res.data;
            localStorage.setItem('userData', JSON.stringify(this.profileData))
            this.dataChange = true;
          } else {
            this.toastr.error(res.message);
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

  validate(event) {
    if (/^\s/.test(event.target.value))
      event.target.value = '';
  }

  keyPress(event: any) {
    const pattern = /[0-9\+\-\ ]/;
    const inputChar = String.fromCharCode(event.charCode);
    if (event.keyCode !== 8 && !pattern.test(inputChar)) {
      event.preventDefault();
    }
  }
}
