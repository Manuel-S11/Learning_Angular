import { Component, OnInit, inject } from '@angular/core';
import { Server, ServersService } from '../servers.service';

@Component({
  selector: 'app-server',
  standalone: true,
  templateUrl: './server.component.html',
  styleUrl: './server.component.css',
})
export class ServerComponent implements OnInit {
  private serversService = inject(ServersService);
  server?: Server;

  ngOnInit(): void {
    this.server = this.serversService.getServer(1);
  }
}
