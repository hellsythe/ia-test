import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';

export class DeleteStudentDto {
  @ApiPropertyOptional({ nullable: true })
  @IsOptional()
  @IsString()
  updatedBy?: string;
}
