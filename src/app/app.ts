import { Component, signal } from '@angular/core';
// import { RouterOutlet } from '@angular/router';
import { MyList } from './my-list/my-list';

@Component({
  selector: 'app-root',
  imports: [MyList],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  // protected readonly title = signal('angular-app-project');
  city = 'Kolkata';
}
