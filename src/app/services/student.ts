
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { Student } from '../models/student';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  private apiUrl = 'http://localhost:8080/api/students';

  private studentsSubject = new BehaviorSubject<Student[]>([]);
  students$ = this.studentsSubject.asObservable();

  constructor(private http: HttpClient) {}

  getStudents(): Student[] {
    return this.studentsSubject.value;
  }

  loadStudents(): void {
    this.http.get<Student[]>(this.apiUrl).subscribe({
      next: (data) => this.studentsSubject.next(data),
      error: (error) => console.error('Error loading students:', error)
    });
  }

  addStudent(student: Student): void {
    this.http.post<Student>(this.apiUrl, student).subscribe({
      next: () => this.loadStudents(),
      error: (error) => console.error('Error adding student:', error)
    });
  }

  updateStudent(student: Student): void {
    this.http.put<Student>(`${this.apiUrl}/${student.id}`, student).subscribe({
      next: () => this.loadStudents(),
      error: (error) => console.error('Error updating student:', error)
    });
  }

  deleteStudent(id: number): void {
    this.http.delete(`${this.apiUrl}/${id}`).subscribe({
      next: () => this.loadStudents(),
      error: (error) => console.error('Error deleting student:', error)
    });
  }

  searchStudents(value: string): Student[] {
    const search = value.toLowerCase();

    return this.studentsSubject.value.filter(s =>
      s.fullName.toLowerCase().includes(search) ||
      s.email.toLowerCase().includes(search) ||
      s.course.toLowerCase().includes(search)
    );
  }
}
