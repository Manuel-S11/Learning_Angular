import {
  Directive,
  ElementRef,
  HostBinding,
  HostListener,
  inject,
  Input,
  OnInit,
  Renderer2,
  signal,
} from '@angular/core';

@Directive({
  selector: '[appBetterHighlightDirective]',
  host: {
    '[style.backgroundColor]': 'bgColor()',
    '[class.highlighted]': 'isHighlighted()',
    '(mouseenter)': 'onMouseEnter1()',
    '(mouseleave)': 'onMouseLeave2()',
  },
})
export class BetterHighlightDirective implements OnInit {
  private el = inject(ElementRef);
  private render = inject(Renderer2);

  ngOnInit() {
    // this.render.setStyle(this.el.nativeElement, 'background-color', 'yellow');
  }

  @Input() defaultColor!: string;
  @Input() highlightColor!: string;
  @HostBinding('style.backgroundColor') backgroundColor: string = 'transparent';

  @HostListener('mouseenter', ['$event']) onMouseEnter(eventData: Event) {
    // this.render.setStyle(this.el.nativeElement, 'background-color', 'yellow');
    this.backgroundColor = this.defaultColor;
  }
  @HostListener('mouseleave', ['$event']) onMouseLeave(eventData: Event) {
    // this.render.setStyle(this.el.nativeElement, 'background-color', 'blue');
    this.backgroundColor = this.highlightColor;
  }

  bgColor = signal('transparent');
  isHighlighted = signal(false);
  @HostListener('mouseenter') onMouseEnter1() {
    // this.render.setStyle(this.el.nativeElement, 'background-color', 'yellow');
    this.backgroundColor = this.defaultColor;
  }
  @HostListener('mouseleave') onMouseLeave2() {
    // this.render.setStyle(this.el.nativeElement, 'background-color', 'blue');
    this.backgroundColor = this.highlightColor;
  }
}
