import { booleanAttribute, Component, Input } from '@angular/core';
import {
  ServerElement,
  ServerElementComponent,
} from '../server-element/server-element.component';
import { NgIf } from '@angular/common';

@Component({
  imports: [],
  selector: 'app-server-element-17',
  styleUrl: './server-element-17.css',
  templateUrl: './server-element-17.html',
})
export class ServerElement17 {
  // Build-time enforced required input
  @Input({ required: true }) element!: ServerElement;

  // Built-in attribute transform (Angular 16.1+)
  @Input({ transform: booleanAttribute }) highlighted = false;
  protected readonly event = event;
}
