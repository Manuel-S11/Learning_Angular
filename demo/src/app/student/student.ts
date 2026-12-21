import { Component, inject } from '@angular/core';
import { NgForm, NonNullableFormBuilder } from '@angular/forms';

@Component({
  imports: [],
  selector: 'app-student',
  styleUrl: './student.css',
  templateUrl: './student.html',
})
export class StudentComponent {
  private ngf = inject(NonNullableFormBuilder);
  private form = inject(NgForm);

  studentName: string = 'John';

  //method// normal function
  greet() {
    console.log(this.studentName);
  }

  //arrow function // class property
  greetArrow = () => {
    console.log(this.studentName);
  };
}
