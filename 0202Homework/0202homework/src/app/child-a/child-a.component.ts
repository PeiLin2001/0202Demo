import { Component} from '@angular/core';

@Component({
  selector: 'app-child-a',
  imports: [],
  templateUrl: './child-a.component.html',
  styleUrl: './child-a.component.scss'
})
export class ChildAComponent {

  ngOnInit(): void {
    //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
    //Add 'implements OnInit' to the class.
 let arr=[1,2,3];

 for (let i = 0; i<arr.length; i++) {
  console.log(arr[i]) ;

 } }


}
