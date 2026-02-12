import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { ExampleService } from '../../@service/example.service';
import { FormsModule } from '@angular/forms';



@Component({
  selector: 'app-first',
  imports: [ FormsModule,RouterModule,],
  templateUrl: './first.component.html',
  styleUrl: './first.component.scss'
})
export class FirstComponent {
  constructor(
    private router:Router,
    private exampleService:ExampleService
  ){}

  account!:string;
  password!:string;

  sendData(){
    this.exampleService.globalData={
      account:this.account,
      password:this.password
    }
    this.router.navigate(['second'])
  }



  firstData:string="firstDatafile";

  // gotosecond(){
  //   this.exampleService.globalData=this.firstData;
  //   this.router.navigate(['/second']);
  // }
}
