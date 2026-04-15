import { Injectable } from '@nestjs/common';

import { StudentResponseDto } from '../controllers/dto/student-response.dto';
import { Student, StudentPrimitives } from '../../../domain/student.entity';

@Injectable()
export class StudentPresenter {
  toResponse(entity: Student): StudentResponseDto {
    const primitives: StudentPrimitives = entity.toPrimitives();

    return {
      id: entity.id ?? '',
      name: primitives.name,
      enrollment: primitives.enrollment,
      grade: primitives.grade,
      group: primitives.group,
      createdAt: primitives.createdAt,
      updatedAt: primitives.updatedAt,
      deletedAt: primitives.deletedAt ?? null,
      createdBy: primitives.createdBy ?? null,
      updatedBy: primitives.updatedBy ?? null,
    };
  }
}
