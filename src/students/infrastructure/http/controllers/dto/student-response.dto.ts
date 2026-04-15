import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class StudentResponseDto {
  @ApiProperty()
  id!: string;

  @ApiProperty()
  name!: string;

  @ApiProperty()
  enrollment!: string;

  @ApiProperty()
  grade!: string;

  @ApiProperty()
  group!: string;

  @ApiPropertyOptional({ type: String, format: 'date-time', nullable: true })
  createdAt?: Date;

  @ApiPropertyOptional({ type: String, format: 'date-time', nullable: true })
  updatedAt?: Date;

  @ApiPropertyOptional({ type: String, format: 'date-time', nullable: true })
  deletedAt?: Date | null;

  @ApiPropertyOptional({ nullable: true })
  createdBy?: string | null;

  @ApiPropertyOptional({ nullable: true })
  updatedBy?: string | null;
}
