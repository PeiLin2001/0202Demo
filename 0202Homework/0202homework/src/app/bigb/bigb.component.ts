import { Component, output } from '@angular/core';
import { FormsModule } from "@angular/forms";

@Component({
  selector: 'app-bigb',
  imports: [FormsModule],
  templateUrl: './bigb.component.html',
  styleUrl: './bigb.component.scss'
})
export class BIGBComponent {

  NAME:string='';
  EMAIL:string='';
  ADDR:string='';


  submitData=output<{
  name:string,
  email:string,
  address:string,

  }>()



  send(){
    this.submitData.emit({
      name:this.NAME,
      address:this.ADDR,
      email:this.EMAIL,

    })
  }
}
