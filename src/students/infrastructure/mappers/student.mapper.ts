import { Injectable } from '@nestjs/common';

import { Student } from '../../domain/student.entity';

export interface StudentPersistence {
  _id?: unknown;
  name: string;
  enrollment: string;
  grade: string;
  group: string;
  createdAt?: Date;
  updatedAt?: Date;
  deletedAt?: Date | null;
  createdBy?: string | null;
  updatedBy?: string | null;
}

@Injectable()
export class StudentMapper {
  toDomain(raw: StudentPersistence): Student {
    const id = raw._id ? String(raw._id) : undefined;

    return new Student({
      id,
      name: raw.name,
      enrollment: raw.enrollment,
      grade: raw.grade,
      group: raw.group,
      createdAt: raw.createdAt,
      updatedAt: raw.updatedAt,
      deletedAt: raw.deletedAt ?? null,
      createdBy: raw.createdBy ?? null,
      updatedBy: raw.updatedBy ?? null,
    });
  }

  toPersistence(entity: Student): StudentPersistence {
    const primitives = entity.toPrimitives();

    return {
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
