import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { StructuralDirectives } from './structural-directives/structural-directives';
import { AttributesDirectives } from './attributes-directives/attributes-directives';

@Component({
  imports: [StructuralDirectives,AttributesDirectives],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {

}
