import { Component, OnInit, inject } from '@angular/core';
import { Server, ServersService } from './servers.service';
import { EditServerComponent } from './edit-server/edit-server.component';
import { ServerComponent } from './server/server.component';
import {ActivatedRoute, Router, RouterLink} from "@angular/router";

@Component({
  selector: 'app-servers',
  standalone: true,
  imports: [EditServerComponent, ServerComponent, RouterLink],
  templateUrl: './servers.component.html',
  styleUrl: './servers.component.css',
})
export class ServersComponent implements OnInit {
  private serversService = inject(ServersService);
  private router:Router = inject(Router);
  private route:ActivatedRoute = inject(ActivatedRoute)
  servers: Server[] = [];

  ngOnInit(): void {
    this.servers = this.serversService.getServers();
  }


  onLoadServer() {
    // navigate method will be go staring the root ur, if do not initialized the relitaveTo: currentRoute
    this.router.navigate(['servers'],
      {
        relativeTo: this.route,
      });
    this.router.navigate(['/servers','servers']);
  }


}
