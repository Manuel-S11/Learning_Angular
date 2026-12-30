import { Component, OnInit, inject } from '@angular/core';
import { Server, ServersService } from '../servers.service';
import {ActivatedRoute, Params, Router} from "@angular/router";

@Component({
  selector: 'app-server',
  standalone: true,
  templateUrl: './server.component.html',
  styleUrl: './server.component.css',
})
export class ServerComponent implements OnInit {
  private serversService = inject(ServersService);
  private route:ActivatedRoute =  inject(ActivatedRoute);
  private router:Router =  inject(Router);
  server?: Server;

  ngOnInit(): void {
    const id:number = this.route.snapshot.params['id'];
    this.server = this.serversService.getServerById(id);
    this.route.params.subscribe((params:Params) =>
          this.server = this.serversService.getServerById(Number(params['id'])));
  }

  onServerEdit() {
      this.router.navigate(['edit'], {
        relativeTo: this.route,
        queryParamsHandling: "merge",
      });
  }

}
