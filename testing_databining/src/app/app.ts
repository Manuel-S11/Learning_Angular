import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Server } from './server/server';
import { Servers } from './servers/servers';

@Component({
  imports: [Server, Servers],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('testing_databining');
}
