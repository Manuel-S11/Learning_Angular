import { ChangeDetectionStrategy, Component } from '@angular/core';
import { StudentService } from '../../core/services/student-service';
import { Student } from '../model/student';
import { FormsModule } from '@angular/forms';
import { NgFor, NgForOf, NgIf } from '@angular/common';

@Component({
  imports: [FormsModule, NgFor, NgIf],
  selector: 'app-student-manager',
  styleUrl: './student-manager.css',
  templateUrl: './student-manager.html',
  changeDetection: ChangeDetectionStrategy.Eager
  // providers: [StudentService]
})
export class StudentManager {
  newName: string = '';
  newEmail: string = '';

  editingStudentId: number | null = null;
  editName: string = '';
  editEmail: string = '';

  constructor(private studentService: StudentService) {}

  onRenderStudent():Student[] {
    return this.studentService.getStudents();
  }

  onAddStudent(): void {
    if (!this.newName.trim() || !this.newEmail.trim()) {
      return;
    }

    this.studentService.addStudent(this.newName.trim(), this.newEmail.trim());

    this.newName = '';
    this.newEmail = '';
  }

  onStartEdit(student: Student): void {
    this.editingStudentId = student.id;
    this.editName = student.name;
    this.editEmail = student.email;
  }

  onSaveEdit(): void {
    if (this.editingStudentId === null) {
      return;
    }

    if (!this.editName.trim() || !this.editEmail.trim()) {
      return;
    }

    this.studentService.updateStudent(this.editingStudentId, this.editName, this.editEmail);
    this.onCancelEdit();
  }
  onCancelEdit(): void {
    this.editingStudentId = null;
    this.editName = '';
    this.editEmail = '';
  }

  onDeleteStudent(id: number): void {
    this.studentService.deleteStudent(id);
  }
}
