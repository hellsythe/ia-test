import { Inject, Injectable, NotFoundException } from '@nestjs/common';

import { Student } from '../../../domain/student.entity';
import { STUDENT_REPOSITORY } from '../../../domain/student.repository';
import type { StudentRepository } from '../../../domain/student.repository';
import { GetStudentByIdQuery } from './get-student-by-id.query';

@Injectable()
export class GetStudentByIdUseCase {
  constructor(
    @Inject(STUDENT_REPOSITORY)
    private readonly studentRepository: StudentRepository,
  ) {}

  async execute(query: GetStudentByIdQuery): Promise<Student> {
    const student = await this.studentRepository.findById(query.id);

    if (!student) {
      throw new NotFoundException(`Student with id '${query.id}' was not found`);
    }

    return student;
  }
}
