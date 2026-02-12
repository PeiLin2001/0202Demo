import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-first',
  imports: [],
  templateUrl: './first.component.html',
  styleUrl: './first.component.scss'
})
export class FirstComponent {
  constructor(
    private router:Router,
    private activateRoute:ActivatedRoute,

  ){}

  ngOnInit():void{
    console.log(this.activateRoute.snapshot.paramMap.get('name'));
    console.log(this.activateRoute.snapshot.queryParamMap.get('name2'));
  }


  // goToSecond(){
  //   // this.router.navigate(['/second']);
  //   this.router.navigateByUrl('/second');
  // }

}
