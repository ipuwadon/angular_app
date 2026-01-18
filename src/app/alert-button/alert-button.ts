import { Component } from '@angular/core';

@Component({
  selector: 'app-alert-button',
  standalone: true,
  templateUrl: './alert-button.html',
  styleUrl: './alert-button.css',
})
export class AlertButton {
  showAlert(){
    alert('Hello! This is an alert message.')
  }
}
