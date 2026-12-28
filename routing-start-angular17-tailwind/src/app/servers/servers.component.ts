import { Component, OnInit, inject } from '@angular/core';
import { Server, ServersService } from './servers.service';
import { EditServerComponent } from './edit-server/edit-server.component';
import { ServerComponent } from './server/server.component';

@Component({
  selector: 'app-servers',
  standalone: true,
  imports: [EditServerComponent, ServerComponent],
  templateUrl: './servers.component.html',
  styleUrl: './servers.component.css',
})
export class ServersComponent implements OnInit {
  private serversService = inject(ServersService);
  servers: Server[] = [];

  ngOnInit(): void {
    this.servers = this.serversService.getServers();
  }
}
