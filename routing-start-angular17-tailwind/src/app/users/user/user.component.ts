import {Component, inject, OnInit} from '@angular/core';
import { User } from '../users.component';
import {ActivatedRoute} from "@angular/router";

@Component({
  selector: 'app-user',
  standalone: true,
  templateUrl: './user.component.html',
  styleUrl: './user.component.css',
})
export class UserComponent implements OnInit {

  user?: User;
  private route:ActivatedRoute = inject(ActivatedRoute);

  ngOnInit() {
    this.user = {
          id:this.route.snapshot.params['id'],
          name:this.route.snapshot.params['name'],
    }
  }

}
