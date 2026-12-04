import { Component, ElementRef, OnInit } from '@angular/core';

@Component({
  selector: 'app-terms',
  templateUrl: './terms.component.html',
  styleUrls: ['./terms.component.css']
})
export class TermsComponent implements OnInit {

  pos_header_message_color:any;
  loaded: Boolean = false;
  
  constructor(
    private elementRef: ElementRef,
  ) {
    var s21 = document.createElement("script");
    s21.type = "text/javascript";
    s21.src = "assets/js/osahan.js";
    this.elementRef.nativeElement.appendChild(s21);
    this.pos_header_message_color = localStorage.getItem('pos_header_message_color')
    this.loaded = true;
   }

  ngOnInit(): void {
  }

}
