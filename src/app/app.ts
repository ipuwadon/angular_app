import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Content } from './content/content';
import { AlertButton } from './alert-button/alert-button';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Content, AlertButton],
  templateUrl: './app.html',
  styleUrl: './app.css',
  standalone: true,
  template: '<app-alert-button></app-alert-button>',

})
export class App {
  protected readonly title = signal('My Angular App');
  my_message = "My message from app component";
  currentDate: Date = new Date(); 
}
