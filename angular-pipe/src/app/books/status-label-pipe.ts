import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'statusLabel',
})
export class StatusLabelPipe implements PipeTransform {
  transform(status:string): string {
    const statusLabels:Record<string,string> = {
      available: 'Available',
      borrowed: 'Borrowed',
      reserved: 'Reserved',
      lost: 'Lost'
    }
    return statusLabels[status.toLocaleLowerCase()] ?? 'unknown';
  }
}
