import { ChangeDetectionStrategy, Component } from '@angular/core';
import { StudentService } from '../../core/services/student-service';
import { CourseService } from '../../core/services/course-service';

@Component({
  imports: [],
  selector: 'app-dashboard',
  styleUrl: './dashboard.css',
  templateUrl: './dashboard.html',
  changeDetection:ChangeDetectionStrategy.Eager
})
export class Dashboard {

  constructor(
    public studentService: StudentService,
    public courseService:CourseService,
  ) {
  }
}
