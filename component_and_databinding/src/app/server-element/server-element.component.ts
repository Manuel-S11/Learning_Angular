import { Component, OnInit,Input } from '@angular/core';
import { NgIf } from '@angular/common';

@Component({
  imports: [NgIf],
  selector: 'app-server-element',
  styleUrl: './server-element.component.css',
  templateUrl: './server-element.component.html',
})
export class ServerElementComponent implements OnInit {
  // Pattern B: Optional Property (?) — template တွင် optional chaining (element?.name) သုံးရန်လိုသည်
  // @Input() element?: ServerElement;

  // Pattern C: Default Fallback Initializer — runtime undefined error ကို အကာအကွယ်ပေးသည်
  // @Input() element: ServerElement = { type: 'server', name: '', content: '' };

  // Input Aliasing Example (ပြင်ပ template တွင် [srvElement] ဟုခေါ်ပြီး အတွင်းတွင် this.element ဟုသုံးခြင်း)
  @Input('srvElement') element!: ServerElement;

  // @Input() // PatternA: ! Definite Assignment Assertion(!)  angular 12 and 10 strict model
  // element!: { type: string; name: String; content: string };

  ngOnInit(): void {}

  constructor() {}
}
// function parseElement(value: string | { type: string; name: string; content: string }) {
//   return typeof value === 'string' ? JSON.parse(value) : value;
// }


// export type ServerElementType = 'Server' | 'Fruit';
export interface ServerElement {

  type:string;
  name: string;
  content: string;

}
