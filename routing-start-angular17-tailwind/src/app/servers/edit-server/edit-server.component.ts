import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Server, ServersService } from '../servers.service';

@Component({
  selector: 'app-edit-server',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './edit-server.component.html',
  styleUrl: './edit-server.component.css',
})
export class EditServerComponent implements OnInit {
  private serversService = inject(ServersService);
  server?: Server;
  serverName = '';
  serverStatus = '';

  ngOnInit(): void {
    this.server = this.serversService.getServer(1);
    if (this.server) {
      this.serverName = this.server.name;
      this.serverStatus = this.server.status;
    }
  }

  onUpdateServer(): void {
    if (!this.server) {
      return;
    }
    this.serversService.updateServer(this.server.id, {
      name: this.serverName,
      status: this.serverStatus,
    });
  }
}
