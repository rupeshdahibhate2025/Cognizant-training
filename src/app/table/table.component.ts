import { Component } from '@angular/core';

@Component({
  selector: 'app-table',
  imports: [],
  templateUrl: './table.component.html',
  styleUrl: './table.component.css'
})
export class TableComponent {

  employee = [
    {name:'Rupesh',age:20,class:1},
    {name:'Aditya',age:22,class:2},
    {name:'Prachi',age:24,class:3},
    {name:'Samant',age:29,class:4},
  ]

}
