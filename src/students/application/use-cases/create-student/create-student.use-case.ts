import { Inject, Injectable, ConflictException } from '@nestjs/common';

import { Student } from '../../../domain/student.entity';
import { STUDENT_REPOSITORY } from '../../../domain/student.repository';
import type { StudentRepository } from '../../../domain/student.repository';
import { CreateStudentCommand } from './create-student.command';

@Injectable()
export class CreateStudentUseCase {
  constructor(
    @Inject(STUDENT_REPOSITORY)
    private readonly studentRepository: StudentRepository,
  ) {}

  async execute(command: CreateStudentCommand): Promise<Student> {
    const existing = await this.studentRepository.findByEnrollment(
      command.enrollment,
    );

    if (existing) {
      throw new ConflictException(
        `Student with enrollment '${command.enrollment}' already exists`,
      );
    }

    const student = new Student({
      name: command.name,
      enrollment: command.enrollment,
      grade: command.grade,
      group: command.group,
      deletedAt: null,
      createdBy: command.createdBy ?? null,
      updatedBy: command.createdBy ?? null,
    });

    return this.studentRepository.save(student);
  }
}
