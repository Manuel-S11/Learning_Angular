import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, delay, Observable, of, Subscription } from 'rxjs';
import { AsyncPipe } from '@angular/common';
import { PipeAsyncPipe } from './pipe-async-pipe';

@Component({
  imports: [RouterOutlet, AsyncPipe, PipeAsyncPipe],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  private num$ = new BehaviorSubject<number>(1);
  numUI = this.num$.asObservable();

  sub!: Subscription;
  constructor() {
    this.sub = this.num$.pipe().subscribe((x) => console.log('num', x));
  }

  onEmitted() {
    // console.log('onEmitted');
    this.num$.next(Math.random() * 100);
  }

  onUnSubscribe() {
    // console.log('onUnSubscribe');
    this.sub.unsubscribe();
    // this.num$.
  }
}
