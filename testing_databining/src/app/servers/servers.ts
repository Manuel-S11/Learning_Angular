import { ChangeDetectionStrategy, ChangeDetectorRef, Component, computed, signal } from '@angular/core';
import { FormsModule, NgForm, NgModel } from '@angular/forms';
import { NgIf } from '@angular/common';

@Component({
  imports: [FormsModule, NgIf],
  selector: 'app-servers',
  styleUrl: './servers.css',
  templateUrl: './servers.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Servers {
  constructor(private cdr: ChangeDetectorRef) {
    setTimeout(() => {
      console.log('Server load');
      this.isLoading = false;
      this.cdr.markForCheck();
    }, 2000);
  }

  isLoading = true;
  isCreated = false;
  private isCount = signal(0);
  renderServerName = '';
  renderServerConnectionText = computed(() => {
    // if (this.isCount() === 0) {
    //   return 'Server is offline';
    // }
    // return this.isCount() % 2 === 1 ? 'Server is online' : 'Server is offline';
    return this.isServerOffline() ? 'Server is offline' : 'Server is online';
  });
  setIsLoadingTrueAndConnectServer() {
    if (this.renderServerConnectionText !== null) {
      this.isLoading = true;
      this.isCount.update((count) => count + 1);

      if (this.isServerOffline()) {
        console.log('Server connection button is clicked count:', this.isCount());
        this.isLoading = false;
        this.renderServerName = '';
        this.isCreated = true;
      } else {
        this.isCreated = false;
      }
    }
  }
  // this.isCount() !==1 &&
  isServerOffline = () => {
    return this.isCount() === 1 || this.isCount() % 2 === 1;
  };
  //event binding with $Event
  onupdateServerName(event: Event) {
    this.renderServerName = (event.target as HTMLInputElement).value;
  }
  // showConnectionDetails = false;
  // showConnectionMessage = computed(() => {
  //   return `Your inputted Server: ${this.renderServerName} is successfully connected`;
  // });
}
