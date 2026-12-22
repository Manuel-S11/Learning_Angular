import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { NgForOf, NgIf } from '@angular/common';

@Component({
  imports: [NgIf, NgForOf],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
  changeDetection: ChangeDetectionStrategy.Eager
})
export class App {

}
