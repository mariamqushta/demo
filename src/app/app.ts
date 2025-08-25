import { Component, signal } from '@angular/core';
import { Home } from '../component/home/home';
import { Footer } from '../component/footer/footer';
@Component({
  selector: 'app-root',
  imports: [Home,Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Demo1');
}
