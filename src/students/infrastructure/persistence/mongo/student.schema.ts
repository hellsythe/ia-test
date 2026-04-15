import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

@Schema({
  collection: 'students',
  versionKey: false,
  timestamps: true,
})
export class StudentSchemaClass {
  @Prop({ required: true, trim: true })
  name!: string;

  @Prop({ required: true, trim: true, unique: true, index: true })
  enrollment!: string;

  @Prop({ required: true, trim: true })
  grade!: string;

  @Prop({ required: true, trim: true })
  group!: string;

  @Prop({ default: null })
  deletedAt!: Date | null;

  @Prop({ default: null, trim: true })
  createdBy!: string | null;

  @Prop({ default: null, trim: true })
  updatedBy!: string | null;

  createdAt!: Date;
  updatedAt!: Date;
}

export type StudentDocument = HydratedDocument<StudentSchemaClass>;

export const StudentSchema = SchemaFactory.createForClass(StudentSchemaClass);

StudentSchema.index({ deletedAt: 1 });
