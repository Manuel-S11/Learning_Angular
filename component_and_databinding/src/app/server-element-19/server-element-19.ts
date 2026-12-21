import { booleanAttribute, Component, computed, effect, input } from '@angular/core';
import { ServerElement } from '../server-element/server-element.component';

@Component({
  imports: [],
  selector: 'app-server-element-19',
  styleUrl: './server-element-19.css',
  templateUrl: './server-element-19.html',
})
export class ServerElement19 {
  readonly element = input.required<ServerElement>();

  readonly highlighted = input(false, { transform: booleanAttribute });
  readonly label = input<string>('Default Node', { alias: 'srvLabel' });

  readonly displayTitle = computed(() => {
    const el = this.element();
    return `[${el.type.toUpperCase()}] ${el.name} ${this.label}`;
  });

  constructor() {
    effect(() => {
      console.log('Bound ServerElement Updated', this.element());
    });
  }
}
