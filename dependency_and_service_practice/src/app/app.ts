import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Dashboard } from './features/dashboard/dashboard';
import { StudentManager } from './features/student-manager/student-manager';
import { CourseManager } from './features/course-manager/course-manager';

@Component({
  imports: [RouterOutlet, Dashboard, StudentManager, CourseManager],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {}
