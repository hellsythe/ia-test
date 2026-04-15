import { Inject, Injectable } from '@nestjs/common';

import { Student } from '../../../domain/student.entity';
import { STUDENT_REPOSITORY } from '../../../domain/student.repository';
import type { StudentRepository } from '../../../domain/student.repository';
import { GetStudentsQuery } from './get-students.query';

@Injectable()
export class GetStudentsUseCase {
  constructor(
    @Inject(STUDENT_REPOSITORY)
    private readonly studentRepository: StudentRepository,
  ) {}

  async execute(_query: GetStudentsQuery): Promise<Student[]> {
    return this.studentRepository.findAll();
  }
}
