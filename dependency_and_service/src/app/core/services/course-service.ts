import { Injectable, Service } from '@angular/core';
import { Course } from '../../features/model/course';

@Injectable({
  providedIn: 'root',
})
export class CourseService {
  courses: Course[] = [
    {
      id: 1,
      code: 'CS101',
      title: 'Java Programming',
      description: 'feel the enterprise ',
      instructors: ['David'],
    },
    {
      id: 2,
      code: 'CS102',
      title: 'Database Management',
      description: 'touch the data',
      instructors: ['John', 'Mary'],
    },
  ];
  private nextId = 3;

  addCourse(code: string, title: string, description: string, instructors: string[] | null) {
    const newCourse: Course = {
      id: this.nextId++,
      code: code,
      title: title,
      description: description,
      instructors: instructors,
    };

    this.courses.push(newCourse);
    console.log('New Course:: ' + newCourse);
  }

  getCourses() {
    return this.courses;
  }

  updateCourse(
    id: number,
    code: string,
    title: string,
    description: string,
    instructors: string[] | null,
  ) {
    const currentCourse = this.courses.find((course) => course.id === id);

    if (!currentCourse) {
      console.log('Course not found', currentCourse);
      return;
    }

    currentCourse.code = code;
    currentCourse.title = title;
    currentCourse.description = description;
    currentCourse.instructors = instructors;

    console.log('Course Updated:', currentCourse);
  }

  deleteCourse(id: number): void {
    const index = this.courses.findIndex((course) => course.id === id);

    if (index === -1) {
      console.error('Course not found:', id);
      return;
    }

    this.courses.splice(index, 1);

    console.log('Course Deleted:', id);
  }
}
