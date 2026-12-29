import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CourseService } from '../../core/services/course-service';
import { Course } from '../model/course';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-course-manager',
  styleUrl: './course-manager.css',
  templateUrl: './course-manager.html',
})
export class CourseManager {
  newCode = '';
  newTitle = '';
  newDescription = '';
  newInstructor: string[] | null = [];

  editingCourseId: number | null = null;

  editCode = '';
  editTitle = '';
  editDescription = '';
  editInstructor: string[] | null = [];

  constructor(public courseService: CourseService) {}

  onRenderCourse(): Course[] {
    return this.courseService.getCourses();
  }
  onAddCourse(): void {
    if (
      !this.newCode.trim() ||
      !this.newTitle.trim() ||
      !this.newDescription ||
      !this.newInstructor
    ) {
      return;
    }

    this.courseService.addCourse(
      this.newCode.trim(),
      this.newTitle.trim(),
      this.newDescription.trim(),
      this.newInstructor,
    );

    this.newCode = '';
    this.newTitle = '';
    this.newDescription = '';
    this.newInstructor = [];
  }

  onStartEdit(course: Course): void {
    this.editingCourseId = course.id;
    this.editCode = course.code;
    this.editTitle = course.title;
    this.newDescription = course.description;
    this.newInstructor = course.instructors;
  }

  onSaveEdit(): void {
    if (this.editingCourseId === null) {
      return;
    }

    if (!this.editCode.trim() || !this.editTitle.trim()) {
      return;
    }

    this.courseService.updateCourse(
      this.editingCourseId,
      this.editCode.trim(),
      this.editTitle.trim(),
      this.editDescription.trim(),
      this.editInstructor,
    );

    this.onCancelEdit();
  }

  onCancelEdit(): void {
    this.editingCourseId = null;
    this.editCode = '';
    this.editTitle = '';
    this.newDescription = '';
    this.newInstructor = [];
  }

  // Delete
  onDeleteCourse(id: number): void {
    this.courseService.deleteCourse(id);
  }
}
