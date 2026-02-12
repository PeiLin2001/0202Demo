import { Component, Input, output } from '@angular/core';


@Component({
  selector: 'app-child',
  imports: [],
  templateUrl: './child.component.html',
  styleUrl: './child.component.scss'
})
export class ChildComponent {
  @Input() message!:string;

  notify=output<string>();
  send(){this.notify.emit('hello World');};
}
