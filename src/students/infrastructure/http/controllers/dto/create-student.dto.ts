import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';

export class CreateStudentDto {
  @ApiProperty()
  @IsString()
  name!: string;

  @ApiProperty()
  @IsString()
  enrollment!: string;

  @ApiProperty()
  @IsString()
  grade!: string;

  @ApiProperty()
  @IsString()
  group!: string;

  @ApiPropertyOptional({ nullable: true })
  @IsOptional()
  @IsString()
  createdBy?: string;
}
