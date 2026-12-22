import { Component } from '@angular/core';
import { BasicHighlightDirectives } from './basic-highlight/basic-highlight-directives';
import { BetterHighlightDirective } from './basic-highlight/better-highlight-directive';

@Component({
  imports: [BasicHighlightDirectives, BetterHighlightDirective, BetterHighlightDirective],
  selector: 'app-attributes-directives',
  styleUrl: './attributes-directives.css',
  templateUrl: './attributes-directives.html',

})
export class AttributesDirectives {}
