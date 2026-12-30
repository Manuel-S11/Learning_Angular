import {Component, inject} from '@angular/core';
import {Router} from "@angular/router";

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {

  private readonly router  =  inject(Router);

  onLoadServers(id:number) {
        // this.router.navigate(['/servers']);
    this.router.navigate(['/servers/server',id,'edit'],
      {
        queryParams:{allowEdit: '1'},
        fragment:'loading',
      });
  }

}
