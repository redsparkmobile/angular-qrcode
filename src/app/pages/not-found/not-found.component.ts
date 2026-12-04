import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-not-found',
  templateUrl: './not-found.component.html',
  styleUrls: ['./not-found.component.css']
})
export class NotFoundComponent implements OnInit {

  pos_header_message_color:any;

  constructor() { 
    this.pos_header_message_color = localStorage.getItem('pos_header_message_color')

  }

  ngOnInit(): void {
  }

}
