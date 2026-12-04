import { Component, ElementRef, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-successful',
  templateUrl: './successful.component.html',
  styleUrls: ['./successful.component.css']
})
export class SuccessfulComponent implements OnInit {

  pos_header_message_color: any;
  order_no: any;
  name: any;
  store_order_id: any;
  payment_status: any;

  constructor(
    private elementRef: ElementRef, public router: Router,
  ) {
    this.payment_status = localStorage.getItem('payment_status')
    var s21 = document.createElement("script");
    s21.type = "text/javascript";
    s21.src = "assets/js/osahan.js";
    this.elementRef.nativeElement.appendChild(s21);
    this.pos_header_message_color = localStorage.getItem('pos_header_message_color')
    this.name = localStorage.getItem('store_name')
    this.order_no = localStorage.getItem('order_no')
    this.store_order_id = localStorage.getItem('store_order_id')
  }

  ngOnInit(): void {
    localStorage.removeItem('fatoorahObj')
    localStorage.removeItem('fatoorah_invoiceId')
    localStorage.removeItem('fatoorah_id')
    localStorage.removeItem('stripeObj')
  }

  viewDetail(order) {
    var url = '/orderdetail/' + order;
    this.router.navigate([url])
  }


}
