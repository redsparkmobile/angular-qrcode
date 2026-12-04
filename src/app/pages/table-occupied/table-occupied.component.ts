import { Component, ElementRef, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-table-occupied',
  templateUrl: './table-occupied.component.html',
  styleUrls: ['./table-occupied.component.css']
})
export class TableOccupiedComponent implements OnInit {

  msg:any;
  pos_header_message_color:any;

  constructor(public router: Router,) { 
    this.msg = localStorage.getItem('occupied-message');
    this.pos_header_message_color = localStorage.getItem('pos_header_message_color')

  }
  

  ngOnInit(): void {
  }

}
