import { Component } from '@angular/core';
import { BIGBComponent } from "../bigb/bigb.component";

@Component({
  selector: 'app-biga',
  imports: [BIGBComponent],
  templateUrl: './biga.component.html',
  styleUrl: './biga.component.scss'
})
export class BIGAComponent {

formData={
name:'',
email:'',
address:'',
}



getData(data:{name:string,address:string,email:string}){
  console.log(data);
  this.formData=data;
}
}
