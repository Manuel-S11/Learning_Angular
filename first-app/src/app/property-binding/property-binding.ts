import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [
    FormsModule
  ],
  selector: 'app-property-binding',
  styleUrl: './property-binding.css',
  templateUrl: './property-binding.html',
})
export class PropertyBinding implements OnInit {
  constructor() {
    setTimeout(() => {
      this.isLoading.set(true);
    }, 2000);
  }
  ngOnInit(): void {}

  isLoading = signal(false);
  isCreated = signal(false);

  connection = 'create the connection';

  forButton = () => {
    this.isCreated = signal(true)
    this.connection = 'connecting to the' + this.twoWayHandler;
  };

  twoWayHandler = "Fruit.com"
  catchInputEvent = (event: Event) => {
     this.twoWayHandler = (<HTMLInputElement>event.target).value;
  }


  protected readonly isSecureContext = isSecureContext;
}
