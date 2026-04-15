import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { Student } from '../../../domain/student.entity';
import { StudentRepository } from '../../../domain/student.repository';
import { StudentMapper, StudentPersistence } from '../../mappers/student.mapper';
import {
  StudentDocument,
  StudentSchemaClass,
} from './student.schema';

@Injectable()
export class MongoStudentRepository implements StudentRepository {
  constructor(
    @InjectModel(StudentSchemaClass.name)
    private readonly studentModel: Model<StudentDocument>,
    private readonly studentMapper: StudentMapper,
  ) {}

  async save(student: Student): Promise<Student> {
    const persistence = this.studentMapper.toPersistence(student);
    const created = await this.studentModel.create(persistence);

    return this.studentMapper.toDomain(
      created.toObject<StudentPersistence>({
        flattenObjectIds: false,
      }),
    );
  }

  async findAll(): Promise<Student[]> {
    const raw = await this.studentModel
      .find({ deletedAt: null })
      .sort({ name: 1 })
      .lean<StudentPersistence[]>();

    return raw.map((item) => this.studentMapper.toDomain(item));
  }

  async findById(id: string): Promise<Student | null> {
    const raw = await this.studentModel
      .findOne({ _id: id, deletedAt: null })
      .lean<StudentPersistence | null>();

    if (!raw) {
      return null;
    }

    return this.studentMapper.toDomain(raw);
  }

  async findByEnrollment(enrollment: string): Promise<Student | null> {
    const raw = await this.studentModel
      .findOne({ enrollment, deletedAt: null })
      .lean<StudentPersistence | null>();

    if (!raw) {
      return null;
    }

    return this.studentMapper.toDomain(raw);
  }

  async update(student: Student): Promise<Student | null> {
    if (!student.id) {
      return null;
    }

    const persistence = this.studentMapper.toPersistence(student);
    const updated = await this.studentModel
      .findOneAndUpdate(
        { _id: student.id, deletedAt: null },
        { $set: persistence },
        { new: true },
      )
      .lean<StudentPersistence | null>();

    if (!updated) {
      return null;
    }

    return this.studentMapper.toDomain(updated);
  }

  async delete(id: string, updatedBy?: string | null): Promise<boolean> {
    const result = await this.studentModel.updateOne(
      { _id: id, deletedAt: null },
      {
        $set: {
          deletedAt: new Date(),
          updatedAt: new Date(),
          updatedBy: updatedBy ?? null,
        },
      },
    );

    return result.modifiedCount > 0;
  }
}
