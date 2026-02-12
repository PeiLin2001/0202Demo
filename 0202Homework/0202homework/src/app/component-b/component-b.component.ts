import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-component-b',
  imports: [],
  templateUrl: './component-b.component.html',
  styleUrl: './component-b.component.scss'
})
export class ComponentBComponent {
@Input() Username!:string;
@Input() Email!:string;
@Input() Address!:string;

}
