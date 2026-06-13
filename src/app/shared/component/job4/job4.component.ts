import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-job4',
  templateUrl: './job4.component.html',
  styleUrls: ['./job4.component.scss']
})
export class Job4Component implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

   OnSubForm(form:NgForm){
      console.log(form.value);

      
    
  }

}
