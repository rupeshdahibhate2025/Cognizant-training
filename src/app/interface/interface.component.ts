import { Component } from '@angular/core';

// class emp{
//   name:String=''
//   age :number=0
//   DOB:Date = new Date('')
// }

interface emp{
  name:string ,
  age:number,
  DOB:Date,
}


@Component({
  selector: 'app-interface',
  imports: [],
  templateUrl: './interface.component.html',
  styleUrl: './interface.component.css'
})
export class InterfaceComponent {

  emps:emp[]=[
    {name:'Pravin',age:20,DOB:new Date('20/10/2024')},
    {name:'Samant',age:20,DOB:new Date('20/10/2024')},
    {name:'Sai',age:20,DOB:new Date('20/10/2024')}
  ]

}
