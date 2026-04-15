import {
  ConflictException,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { Student } from '../../../domain/student.entity';
import { STUDENT_REPOSITORY } from '../../../domain/student.repository';
import type { StudentRepository } from '../../../domain/student.repository';
import { UpdateStudentCommand } from './update-student.command';

@Injectable()
export class UpdateStudentUseCase {
  constructor(
    @Inject(STUDENT_REPOSITORY)
    private readonly studentRepository: StudentRepository,
  ) {}

  async execute(command: UpdateStudentCommand): Promise<Student> {
    const existing = await this.studentRepository.findById(command.id);

    if (!existing) {
      throw new NotFoundException(`Student with id '${command.id}' was not found`);
    }

    if (command.enrollment && command.enrollment !== existing.enrollment) {
      const studentWithEnrollment = await this.studentRepository.findByEnrollment(
        command.enrollment,
      );
      if (studentWithEnrollment && studentWithEnrollment.id !== existing.id) {
        throw new ConflictException(
          `Student with enrollment '${command.enrollment}' already exists`,
        );
      }
    }

    const updatedEntity = new Student({
      id: existing.id,
      name: command.name ?? existing.name,
      enrollment: command.enrollment ?? existing.enrollment,
      grade: command.grade ?? existing.grade,
      group: command.group ?? existing.group,
      createdAt: existing.createdAt,
      updatedAt: new Date(),
      deletedAt: existing.deletedAt,
      createdBy: existing.createdBy ?? null,
      updatedBy: command.updatedBy ?? existing.updatedBy ?? null,
    });

    const updated = await this.studentRepository.update(updatedEntity);

    if (!updated) {
      throw new NotFoundException(`Student with id '${command.id}' was not found`);
    }

    return updated;
  }
}
