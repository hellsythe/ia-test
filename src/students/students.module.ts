import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import {
  StudentSchema,
  StudentSchemaClass,
} from './infrastructure/persistence/mongo/student.schema';
import { StudentsController } from './infrastructure/http/controllers/students.controller';
import { CreateStudentUseCase } from './application/use-cases/create-student/create-student.use-case';
import { DeleteStudentUseCase } from './application/use-cases/delete-student/delete-student.use-case';
import { GetStudentByIdUseCase } from './application/use-cases/get-student-by-id/get-student-by-id.use-case';
import { GetStudentsUseCase } from './application/use-cases/get-students/get-students.use-case';
import { UpdateStudentUseCase } from './application/use-cases/update-student/update-student.use-case';
import {
  STUDENT_REPOSITORY,
} from './domain/student.repository';
import { MongoStudentRepository } from './infrastructure/persistence/mongo/student.mongo.repository';
import { StudentMapper } from './infrastructure/mappers/student.mapper';
import { StudentPresenter } from './infrastructure/http/presenters/student.presenter';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: StudentSchemaClass.name,
        schema: StudentSchema,
      },
    ]),
  ],
  controllers: [StudentsController],
  providers: [
    StudentMapper,
    StudentPresenter,
    CreateStudentUseCase,
    DeleteStudentUseCase,
    GetStudentByIdUseCase,
    GetStudentsUseCase,
    UpdateStudentUseCase,
    MongoStudentRepository,
    {
      provide: STUDENT_REPOSITORY,
      useExisting: MongoStudentRepository,
    },
  ],
  exports: [
    CreateStudentUseCase,
    DeleteStudentUseCase,
    GetStudentByIdUseCase,
    GetStudentsUseCase,
    UpdateStudentUseCase,
    STUDENT_REPOSITORY,
  ],
})
export class StudentsModule {}
