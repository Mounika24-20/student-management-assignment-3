import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Student } from '../../models/student';
import { StudentService } from '../../services/student.service';

@Component({
  selector: 'app-student-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './student-form.html',
  styleUrl: './student-form.css'
})
export class StudentForm {

  student: Student = {
    fullName: '',
    email: '',
    course: '',
    age: 0
  };

  message = '';

  constructor(private studentService: StudentService) {}

  addStudent(form: NgForm): void {

    if (form.invalid) {
      this.message = 'Please fill all fields correctly!';
      return;
    }

    const newStudent: Omit<Student, 'id'> = {
      fullName: this.student.fullName,
      email: this.student.email,
      course: this.student.course,
      age: this.student.age
    };

    this.studentService.addStudent(newStudent).subscribe({
      next: (response) => {
        this.message = 'Student added successfully!';
        console.log('Saved student:', response);

        this.student = {
          fullName: '',
          email: '',
          course: '',
          age: 0
        };

        form.resetForm(this.student);
      },
      error: (error) => {
        console.error(error);
        this.message = 'Failed to add student!';
      }
    });
  }
}