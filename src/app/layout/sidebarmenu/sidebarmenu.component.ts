import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { LocalService } from 'src/app/services/local.service';
import { MainService } from 'src/app/services/main.service';

@Component({
  selector: 'app-sidebarmenu',
  templateUrl: './sidebarmenu.component.html',
  styleUrls: ['./sidebarmenu.component.css']
})
export class SidebarmenuComponent implements OnInit {

  token: any;

  constructor(public toastr: ToastrService, public router: Router, public mainService: MainService, public localService: LocalService,) {
    this.token = localStorage.getItem('user_token');
  }

  ngOnInit(): void {
  }

  checkProfile() {
    var token = localStorage.getItem('user_token')
    if (token) {
      this.toastr.error("Plese login first")
    } else {
      this.router.navigate(['/profile'])
    }
  }

  logout() {
    let data = {
      id: '1'
    }
    this.mainService.logout(data)
      .subscribe(
        res => {
          if (res.status == 1) {
            this.router.navigate(['/home'])
            this.localService.clearParticularKey('user_token');
            this.localService.clearParticularKey('userData');
            localStorage.removeItem('user_token');
            localStorage.removeItem('userData');
            localStorage.removeItem('store_id');
            localStorage.removeItem('cartItems');
            localStorage.removeItem('device_token');
            localStorage.removeItem('phone');
            localStorage.removeItem('store_name');
            localStorage.removeItem('store_address');
          }
        },
        err => {
        })
  }

}
