import { Component } from '@angular/core';

@Component({
  selector: 'my-component',
  standalone: true,
  imports: [],
  templateUrl: './my-component.html',
  styleUrl: './my-component.css'
})
export class MyComponentComponent {
  message: string = 'Initial message';

  changeMessage() {
    this.message = 'New message';
  }
}