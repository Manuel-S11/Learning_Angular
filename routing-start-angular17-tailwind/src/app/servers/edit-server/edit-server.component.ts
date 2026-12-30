import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Server, ServersService } from '../servers.service';
import {ActivatedRoute, Router} from "@angular/router";

@Component({
  selector: 'app-edit-server',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './edit-server.component.html',
  styleUrl: './edit-server.component.css',
})
export class EditServerComponent implements OnInit {
  private serversService = inject(ServersService);
  private route:ActivatedRoute = inject(ActivatedRoute);

  server?: Server;
  serverName = '';
  serverStatus = '';

  ngOnInit(): void {
    // console.error(this.route.snapshot.queryParams);
    // console.error(this.route.snapshot.fragment);
    this.route.queryParams.subscribe();
    this.route.fragment.subscribe();
    this.server = this.serversService.getServerById(1);
    if (this.server) {
      this.serverName = this.server.name;
      this.serverStatus = this.server.status;
    }
  }

  onUpdateServer() {
    if (!this.server) {
      return;
    }
    this.serversService.updateServer(this.server.id, {
      name: this.serverName,
      status: this.serverStatus,
    });
  }
}
