import { Component } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from "@angular/router";
import { ThirdComponent } from "../third/third.component";



@Component({
  selector: 'app-second',
  imports: [RouterLink, ThirdComponent],
  templateUrl: './second.component.html',
  styleUrl: './second.component.scss'
})
export class SecondComponent {
  constructor(
    private router:Router,

  ){}


  Toapp(){
    this.router.navigateByUrl('');
  }
    Tofirst(){
    this.router.navigateByUrl('/first');
  }
    Tosecond(){
    this.router.navigateByUrl('/second');
  }



}
