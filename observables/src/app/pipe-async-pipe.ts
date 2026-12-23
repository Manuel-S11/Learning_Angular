import { ChangeDetectorRef, inject, Pipe, PipeTransform } from '@angular/core';
import { Observable } from 'rxjs';

@Pipe({
  name: 'pipeAsync',
  pure: false,
})
export class PipeAsyncPipe implements PipeTransform {

  private  cdr = inject(ChangeDetectorRef);


  transform(data:Observable<any>): any {
    let result:any;
    const sub = data.subscribe((data) => {
      result = data;
      console.log("PipeAsyncPipe ===> ", result);
      this.cdr.markForCheck();
    });
    return result;
  }
}
