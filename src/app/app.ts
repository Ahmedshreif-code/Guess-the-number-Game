import { Component, signal } from '@angular/core';
import { GessTheNumber } from './gess-the-number/gess-the-number';


@Component({
  selector: 'app-root',
  imports: [GessTheNumber],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('Guess-theNunber');
}
