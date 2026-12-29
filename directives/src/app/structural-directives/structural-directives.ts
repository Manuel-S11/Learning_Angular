import {
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  signal,
  ViewChild,
} from '@angular/core';
import { NgClass, NgForOf, NgIf, NgStyle, NgSwitch } from '@angular/common';
import { UnlessDirective } from '../attributes-directives/basic-highlight/unless-directive';
import { CustomLegacyStyle } from '../attributes-directives/basic-highlight/custom-legacy-style';

@Component({
  imports: [NgIf, NgForOf, NgStyle, NgClass, UnlessDirective, NgSwitch, CustomLegacyStyle],
  selector: 'app-structural-directives',
  styleUrls: ['./structural-directives.css', './forExternal.css'],
  templateUrl: './structural-directives.html',
  changeDetection: ChangeDetectionStrategy.Eager,
})
export class StructuralDirectives {

  //Version 9 above
  onlyOddForV9 = false;
  oddNumbers: number[] = [1, 3, 5, 7, 9, 11];
  evenNumbers: number[] = [2, 4, 6, 8, 10];
  textData = 'Change Odd';

  trackByNumber(index: number, item: number): number {
    return item;
  }
  dataChanger() {
    if (this.onlyOddForV9 && this.textData === 'Change Even') {
      this.onlyOddForV9 = false;
      this.textData = 'Change Odd';
    } else {
      this.onlyOddForV9 = true;
      this.textData = 'Change Even';
    }
  }

  //version 19 above
  readonly numbers = signal([1, 2, 3, 4, 5]);
  readonly onlyOdd = signal(false);
  readonly visibleNumbers = computed(() =>
    this.onlyOdd()
      ? this.numbers().filter((n) => n % 2 !== 0)
      : this.numbers().filter((n) => n % 2 === 0),
  );

  // ng Class and ngStyle
  isActive = signal(true);
  hasError = signal(false);
  fontSize = signal(16);

  //for ngClass
  boxClasses = computed(() => ({
    'bg-green': this.isActive() && !this.hasError(),
    'bg-red': this.hasError(),
    'text-muted': !this.isActive(),
  }));

  //for ngStyle
  boxStyles = computed(() => ({
    'font-size.px': this.fontSize(),
    'border-width': this.hasError() ? '2px' : '1px',
    opacity: this.isActive() ? '1' : '0.6',
  }));

  toggleActive() {
    this.isActive.update((val) => !val);
  }

  toggleError() {
    this.hasError.update((val) => !val);
  }

  increaseFont() {
    this.fontSize.update((size) => size + 2);
  }

  value = 10;
}
