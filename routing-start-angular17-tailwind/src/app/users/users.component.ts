import { Component } from '@angular/core';
import { UserComponent } from './user/user.component';
import {RouterLink, RouterOutlet} from "@angular/router";

export interface User {
  id: number | string;
  name: string;
}

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [UserComponent, RouterOutlet, RouterLink],
  templateUrl: './users.component.html',
  styleUrl: './users.component.css',
})
export class UsersComponent {
  users: User[] = [
    {
      id: 1,
      name: 'Max',
    },
    {
      id: 2,
      name: 'Anna',
    },
    {
      id: 3,
      name: 'Chris',
    },
  ];
}
