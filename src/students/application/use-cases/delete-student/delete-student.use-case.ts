import { Inject, Injectable, NotFoundException } from '@nestjs/common';

import { STUDENT_REPOSITORY } from '../../../domain/student.repository';
import type { StudentRepository } from '../../../domain/student.repository';
import { DeleteStudentCommand } from './delete-student.command';

@Injectable()
export class DeleteStudentUseCase {
  constructor(
    @Inject(STUDENT_REPOSITORY)
    private readonly studentRepository: StudentRepository,
  ) {}

  async execute(command: DeleteStudentCommand): Promise<void> {
    const deleted = await this.studentRepository.delete(
      command.id,
      command.updatedBy,
    );

    if (!deleted) {
      throw new NotFoundException(`Student with id '${command.id}' was not found`);
    }
  }
}
