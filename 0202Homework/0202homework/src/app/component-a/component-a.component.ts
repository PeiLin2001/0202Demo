import { Component } from '@angular/core';
import { ComponentBComponent } from "../component-b/component-b.component";
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-component-a',
  imports: [ComponentBComponent, FormsModule],
  templateUrl: './component-a.component.html',
  styleUrl: './component-a.component.scss'
})
export class ComponentAComponent {
 UsersAccount:string='';
 UsersEmail:string='';
 UsersAddresst:string='';
}
