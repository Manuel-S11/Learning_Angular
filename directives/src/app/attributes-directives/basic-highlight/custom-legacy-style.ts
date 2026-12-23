import { Directive, Input, TemplateRef, ViewContainerRef } from '@angular/core';

@Directive({
  selector: '[appCustomLegacyStyle]',

})
export class CustomLegacyStyle {

  private hasView = false;

  @Input() set appCustomLegacyStyle(condition:boolean) {
    if(!condition && !this.hasView) {
      this.viewRef.createEmbeddedView(
        this.templateRef
      );
      this.hasView = true;
    } else if(condition && this.hasView) {
      this.viewRef.clear();
      this.hasView = false;
    }
  }

  constructor(
    private templateRef:TemplateRef<unknown>,
    private viewRef:ViewContainerRef
  ) {
  }
}
