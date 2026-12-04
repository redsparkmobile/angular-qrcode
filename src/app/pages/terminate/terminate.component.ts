import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-terminate',
  templateUrl: './terminate.component.html',
  styleUrls: ['./terminate.component.css']
})
export class TerminateComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
    localStorage.clear()
  }

}
