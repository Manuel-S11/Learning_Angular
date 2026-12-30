import { Injectable } from '@angular/core';

export interface Server {
  id: number;
  name: string;
  status: string;
}

@Injectable({
  providedIn: 'root',
})
export class ServersService {
  private servers: Server[] = [
    {
      id: 1,
      name: 'Productionserver',
      status: 'online',
    },
    {
      id: 2,
      name: 'Testserver',
      status: 'offline',
    },
    {
      id: 3,
      name: 'Devserver',
      status: 'offline',
    },
  ];

  getServers(): Server[] {
    return this.servers;
  }

  getServerById(id: number): Server | undefined {
    return this.servers.find((s) => s.id === id);
  }

  updateServer(id: number, serverInfo: { name: string; status: string }): void {
    const server = this.servers.find((s) => s.id === id);
    if (server) {
      server.name = serverInfo.name;
      server.status = serverInfo.status;
    }
  }
}
