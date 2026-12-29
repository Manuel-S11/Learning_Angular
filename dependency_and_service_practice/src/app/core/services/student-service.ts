import { Injectable, Service } from '@angular/core';
import { Student } from '../../features/model/student';

@Injectable({
    providedIn: 'root'
})
export class StudentService {

  student: Student[] =[
    {
      id:1,
      name:"Manuel",
      email:"manuel@gmail.com"
    },
    {
      id:2,
      name:"Haruto",
      email:"haruto@gmail.com"
    },
    {
      id:3,
      name:"lina",
      email:"lina@gmail.com"
    },
    {
      id:4,
      name:"dike",
      email:"dike@gmail.com"
    },
    {
      id:5,
      name:"thet",
      email:"thet@gmail.com"
    }

  ]

  private nextId = 6;

  addStudent(name:string, email:string) {

   const newStudent:Student = {
     id: this.nextId++,
     name,
     email,
   }
   this.student.push(newStudent);
   console.log('New Student', newStudent);
  }

  updateStudent(id:number,
               name:string,
               email:string,) {

    const currentStudent = this.student.find(
      (student) => student.id === id
    );
    if(!currentStudent) {
      console.error('Student not found:', id);
      return;
    }
    currentStudent.name= name;
    currentStudent.email=email;
    console.log('Student Updated:', currentStudent);
  }

  deleteStudent(id:number) {

    const findStudentId = this.student.findIndex(
      (student) => student.id === id
    );

    if(!findStudentId) {
      console.error('Student not found:', id);
      return;
    }

    this.student.splice(findStudentId,1);
  }

  getStudents() {
    return this.student;
  }

}
