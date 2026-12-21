import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {
  ServerElement,
  ServerElementComponent,
} from './server-element/server-element.component';
import { CockpitComponent } from './cockpit/cockpit.component';
import { NgForOf } from '@angular/common';
import { ServerElement17 } from './server-element-17/server-element-17';
import { ServerElement19 } from './server-element-19/server-element-19';

@Component({
  imports: [ServerElementComponent, CockpitComponent, NgForOf, ServerElement17, ServerElement19],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  serverElements: ServerElement[] = [];

// { type: 'Server', name: 'Fruit', content: 'just a test!' }

  // private bookService = inject(BookServie);
  // book:string [] = this.bookService.getAllBooks();

  onServerAdded(serverData:{serverName:string, serverContent:string}) {
    this.serverElements.push({
      type: 'Server',
      name: serverData.serverName,
      content: serverData.serverContent,
    });
  }

  onBlueprintAdded(
   blueprintData:{serverName:string, serverContent:string}
  ) {
     this.serverElements.push({
       type: 'Cool',
       name: blueprintData.serverName,
       content: blueprintData.serverContent,
     });
  }
}

