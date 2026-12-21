import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-cockpit',
  styleUrl: './cockpit.component.css',
  templateUrl: './cockpit.component.html',
})
export class CockpitComponent {
  newServerName = '';
  newServerContent = '';

  @Output()
  serverCreated = new EventEmitter<{ serverName: string; serverContent: string }>();
  @Output()
  blueprintCreated = new EventEmitter<{ serverName: string; serverContent: string }>();
  constructor() {}
  ngOnInit() {}

  onAddServer() {
    this.serverCreated.emit({
      serverName: this.newServerName,
      serverContent: this.newServerContent,
    });
  }
  onAddBlueprint() {
    this.blueprintCreated.emit({
      serverName: this.newServerName,
      serverContent: this.newServerContent,
    });
  }
}
