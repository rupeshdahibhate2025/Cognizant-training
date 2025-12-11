import { Component } from '@angular/core';

@Component({
  selector: 'app-dynamic-style',
  imports: [],
  templateUrl: './dynamic-style.component.html',
  styleUrl: './dynamic-style.component.css'
})
export class DynamicStyleComponent {

  bgColor = "";
  fontsize = '10px';

  bigHeading ="100px";
  smallHeading ="30px"
  zoom = false;

  toggle(){
    this.zoom =!this.zoom;
    if(this.zoom){
      this.bgColor='red'
    }else{
      this.bgColor='blue'
    }

  }

}
