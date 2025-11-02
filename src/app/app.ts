import { Component, signal } from '@angular/core';
import { Template } from './core/layout/template/template';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Template],
  templateUrl: './app.html',
  styleUrls: ['./app.scss'],
})
export class App {
  protected readonly title = signal('WEB-noticias');
}
