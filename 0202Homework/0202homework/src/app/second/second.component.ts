import { ExampleService } from './../@service/example.service';
import { Component } from '@angular/core';

@Component({
  selector: 'app-second',
  imports: [],
  templateUrl: './second.component.html',
  styleUrl: './second.component.scss'
})
export class SecondComponent {
  constructor(private ExampleService:ExampleService){}

  // getData!:string;

  getFirstData!:{
    account:string,
    password:string
  }

  ngOnInit():void{
    this.getFirstData=this.ExampleService.globalData
    // this.getData=this.ExampleService.globalData;
  }

}
