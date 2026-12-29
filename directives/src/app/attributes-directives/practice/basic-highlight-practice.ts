import {
  AfterContentInit,
  Directive,
  ElementRef,
  HostBinding,
  HostListener, Input,
  OnInit,
  Renderer2,
} from '@angular/core';

@Directive({
  selector: '[basic-highlight-practice]',
  host: {
    '(mouseenter)': 'onMouseEnter()',
    '(mouseleave)': 'onMouseLeave()',
  },
})
export class BasicHighlightPractice implements OnInit {
  // constructor(private elementRef: ElementRef) {
  //   this.elementRef.nativeElement.style.backgroundColor = 'purple';
  //   this.elementRef.nativeElement.style.color = 'white'
  // }

  constructor(
    private elementRef: ElementRef,
    private renderer: Renderer2,
  ) {
    console.log('BasicHighlightPractice constructor is initialized');
    // this.renderer.setStyle(this.elementRef.nativeElement, 'backgroundColor', 'green');
    // this.renderer.setStyle(this.elementRef.nativeElement, 'color', 'white');
    // this.renderer.setStyle(this.elementRef.nativeElement, 'font-weight', 'bold');
  }

  ngOnInit() {
    // this.elementRef.nativeElement.style.backgroundColor = 'yellow';
  }
  @HostBinding('style.backgroundColor')
  backgroundColor: string = 'green';

  @Input() defaultColor!: string;
  @Input() highlightColor!: string;

  onMouseEnter() {
    this.backgroundColor = this.defaultColor;
  }
  onMouseLeave() {
    this.backgroundColor = this.highlightColor;
    setTimeout(() => {
      this.elementRef.nativeElement.style.backgroundColor = 'green'
    }, 1000);
  }
  // @HostListener('mouseenter', ['$event'])
  // onMouseEnter(event: MouseEvent) {
  //   this.elementRef.nativeElement.style.backgroundColor = 'red';
  // }
  //
  // @HostListener('mouseleave', ['$event'])
  // onMouseLeave(event: MouseEvent) {
  //   this.backGroundColor = 'yellow';
  //     setTimeout(() => {
  //    this.backGroundColor = 'green';
  //     }, 500);
  // }
}
