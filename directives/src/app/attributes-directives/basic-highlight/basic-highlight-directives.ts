import { Directive, ElementRef, inject } from '@angular/core';

@Directive({
  selector: '[basic-highlight]',
})
export class BasicHighlightDirectives {
  private el = inject(ElementRef);

  constructor() {
    this.el.nativeElement.style.backgroundColor = 'purple';
  }

  // constructor(private elementRef: ElementRef) {
  //   this.elementRef.nativeElement.style.backgroundColor = 'purple';
  // }
}
