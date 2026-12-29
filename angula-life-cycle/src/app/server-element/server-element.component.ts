import {
  Component,
  OnInit,
  Input,
  OnChanges,
  SimpleChanges,
  input,
  DoCheck,
  AfterContentInit,
  AfterContentChecked,
  AfterViewInit,
  AfterViewChecked,
  OnDestroy,
  ViewChild,
  ElementRef,
  ContentChild,
} from '@angular/core';
import { NgIf } from '@angular/common';

@Component({
  imports: [],
  selector: 'app-server-element',
  styleUrl: './server-element.component.css',
  templateUrl: './server-element.component.html',
})
export class ServerElementComponent
  implements
    OnInit,
    OnChanges,
    DoCheck,
    AfterContentInit,
    AfterContentChecked,
    AfterViewInit,
    AfterViewChecked,
    OnDestroy
{
  // Pattern B: Optional Property (?) — template တွင် optional chaining (element?.name) သုံးရန်လိုသည်
  // @Input() element?: ServerElement;

  // Pattern C: Default Fallback Initializer — runtime undefined error ကို အကာအကွယ်ပေးသည်
  // @Input() element: ServerElement = { type: 'server', name: '', content: '' };

  // Input Aliasing Example (ပြင်ပ template တွင် [srvElement] ဟုခေါ်ပြီး အတွင်းတွင် this.element ဟုသုံးခြင်း)
  @Input('srvElement') element!: ServerElement;
  @Input() name!: string;

  @ViewChild('viewChildData') viewChildData?: ElementRef;
  @ContentChild('contentChild') contentChild?: ElementRef;

  // @Input() // PatternA: ! Definite Assignment Assertion(!)  angular 12 and 10 strict model
  // element!: { type: string; name: String; content: string };

  constructor() {
    console.log('Constructor is called');
  }
  ngOnChanges(changes: SimpleChanges) {
    console.log('ngOnChanges is called ');
    console.log(changes);
  }
  ngOnInit(): void {
    console.log('ngOnInit is called ');
    console.error('View Child Data::' + this.viewChildData?.nativeElement.textContent);
  }

  ngDoCheck() {
    console.log('ngDoCheck is called ');
  }
  ngAfterContentInit() {
    console.error('Content Child:: ' + this.contentChild?.nativeElement.textContent);
    console.log('ngAfterContentInit is called ');
  }
  ngAfterContentChecked() {
    console.log('ngAfterContentChecked is called:: ');
  }
  ngAfterViewInit() {
    console.log('ngAfterViewInit is called ');
    console.error('View Child Data::' + this.viewChildData?.nativeElement.textContent);
  }
  ngAfterViewChecked() {
    console.log('ngAfterViewChecked is called ');
  }
  ngOnDestroy() {
    console.log('ngOnDestroy is called');
  }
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
