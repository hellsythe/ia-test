import { Student } from './student.entity';

export const STUDENT_REPOSITORY = Symbol('STUDENT_REPOSITORY');

export interface StudentRepository {
  save(student: Student): Promise<Student>;
  findAll(): Promise<Student[]>;
  findById(id: string): Promise<Student | null>;
  findByEnrollment(enrollment: string): Promise<Student | null>;
  update(student: Student): Promise<Student | null>;
  delete(id: string, updatedBy?: string | null): Promise<boolean>;
}
