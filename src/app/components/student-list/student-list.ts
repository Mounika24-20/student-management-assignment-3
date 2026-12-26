import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Student } from '../../models/student';
import { StudentService } from '../../services/student.service';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css'
})
export class StudentList implements OnInit {

  students: Student[] = [];
  searchText = '';

  constructor(private studentService: StudentService) {}

  ngOnInit(): void {
    this.loadStudents();
  }

  loadStudents(): void {
    this.studentService.getAllStudents().subscribe({
      next: (data) => {
        this.students = data;
      },
      error: (error) => {
        console.error('Error loading students:', error);
      }
    });
  }

  searchStudents(): void {
    const search = this.searchText.toLowerCase().trim();

    this.studentService.getAllStudents().subscribe({
      next: (data) => {
        this.students = data.filter(student =>
          student.fullName.toLowerCase().includes(search) ||
          student.email.toLowerCase().includes(search) ||
          student.course.toLowerCase().includes(search)
        );
      },
      error: (error) => console.error(error)
    });
  }

  editStudent(student: Student): void {
    if (student.id === undefined) return;

    const name = prompt('Enter new name:', student.fullName);

    if (name && name.trim()) {
      const updatedStudent: Student = {
        ...student,
        fullName: name.trim()
      };

      this.studentService.updateStudent(student.id, updatedStudent)
        .subscribe({
          next: () => this.loadStudents(),
          error: (error) => console.error(error)
        });
    }
  }

 deleteStudent(id: number | undefined): void {
  if (id === undefined) return;

  if (confirm('Delete this student?')) {
    this.studentService.deleteStudent(id).subscribe({
      next: () => this.loadStudents(),
      error: (error) => console.error(error)
    });
  }
}
}