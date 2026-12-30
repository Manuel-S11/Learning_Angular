import {Component, inject, OnDestroy, OnInit} from '@angular/core';
import { User } from '../users.component';
import {ActivatedRoute, Params, RouterLink} from "@angular/router";
import {filter, map, Subscription} from "rxjs";

@Component({
  selector: 'app-user',
  standalone: true,
  templateUrl: './user.component.html',
  styleUrl: './user.component.css',
  imports: [
    RouterLink
  ]
})
export class UserComponent implements OnInit,OnDestroy {

  user?: User;
  private route:ActivatedRoute = inject(ActivatedRoute);

  private paramsSubscription!:Subscription;

  user1?:{id:number, name:string};

  ngOnInit() {
    this.user = {
          id:this.route.snapshot.params['id'],
          name:this.route.snapshot.params['name'],
    }

    this.route.params.subscribe(
      params => {
        this.user1 = {
          id:params['id'],
          name:params['name'],
        }
      }
    );
     this.paramsSubscription = this.route.params.pipe(
      map(user => ({
        id:String(user['id']+1),
        name:String(user['name']),
      }))
    ).subscribe({
      next: (user) => this.user = user
    })

  }

  ngOnDestroy() {
    this.paramsSubscription.unsubscribe();
  }

}
