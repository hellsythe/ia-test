import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import {
  ApiCreatedResponse,
  ApiNoContentResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiTags,
} from '@nestjs/swagger';

import { DeleteStudentUseCase } from '../../../application/use-cases/delete-student/delete-student.use-case';
import { DeleteStudentCommand } from '../../../application/use-cases/delete-student/delete-student.command';
import { CreateStudentUseCase } from '../../../application/use-cases/create-student/create-student.use-case';
import { CreateStudentCommand } from '../../../application/use-cases/create-student/create-student.command';
import { GetStudentByIdUseCase } from '../../../application/use-cases/get-student-by-id/get-student-by-id.use-case';
import { GetStudentByIdQuery } from '../../../application/use-cases/get-student-by-id/get-student-by-id.query';
import { GetStudentsUseCase } from '../../../application/use-cases/get-students/get-students.use-case';
import { GetStudentsQuery } from '../../../application/use-cases/get-students/get-students.query';
import { UpdateStudentUseCase } from '../../../application/use-cases/update-student/update-student.use-case';
import { UpdateStudentCommand } from '../../../application/use-cases/update-student/update-student.command';
import { StudentPresenter } from '../presenters/student.presenter';
import { CreateStudentDto } from './dto/create-student.dto';
import { DeleteStudentDto } from './dto/delete-student.dto';
import { StudentResponseDto } from './dto/student-response.dto';
import { UpdateStudentDto } from './dto/update-student.dto';

@ApiTags('students')
@Controller('students')
export class StudentsController {
  constructor(
    private readonly createStudentUseCase: CreateStudentUseCase,
    private readonly getStudentsUseCase: GetStudentsUseCase,
    private readonly getStudentByIdUseCase: GetStudentByIdUseCase,
    private readonly updateStudentUseCase: UpdateStudentUseCase,
    private readonly deleteStudentUseCase: DeleteStudentUseCase,
    private readonly studentPresenter: StudentPresenter,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Create student' })
  @ApiCreatedResponse({ type: StudentResponseDto })
  async create(@Body() dto: CreateStudentDto): Promise<StudentResponseDto> {
    const student = await this.createStudentUseCase.execute(
      new CreateStudentCommand(
        dto.name,
        dto.enrollment,
        dto.grade,
        dto.group,
        dto.createdBy,
      ),
    );

    return this.studentPresenter.toResponse(student);
  }

  @Get()
  @ApiOperation({ summary: 'List students' })
  @ApiOkResponse({ type: StudentResponseDto, isArray: true })
  async findAll(): Promise<StudentResponseDto[]> {
    const students = await this.getStudentsUseCase.execute(new GetStudentsQuery());

    return students.map((student) => this.studentPresenter.toResponse(student));
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get student by id' })
  @ApiParam({ name: 'id' })
  @ApiOkResponse({ type: StudentResponseDto })
  async findById(@Param('id') id: string): Promise<StudentResponseDto> {
    const student = await this.getStudentByIdUseCase.execute(new GetStudentByIdQuery(id));

    return this.studentPresenter.toResponse(student);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update student' })
  @ApiParam({ name: 'id' })
  @ApiOkResponse({ type: StudentResponseDto })
  async update(
    @Param('id') id: string,
    @Body() dto: UpdateStudentDto,
  ): Promise<StudentResponseDto> {
    const student = await this.updateStudentUseCase.execute(
      new UpdateStudentCommand(
        id,
        dto.name,
        dto.enrollment,
        dto.grade,
        dto.group,
        dto.updatedBy,
      ),
    );

    return this.studentPresenter.toResponse(student);
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiOperation({ summary: 'Delete student' })
  @ApiParam({ name: 'id' })
  @ApiNoContentResponse()
  async remove(
    @Param('id') id: string,
    @Body() dto: DeleteStudentDto,
  ): Promise<void> {
    await this.deleteStudentUseCase.execute(
      new DeleteStudentCommand(id, dto?.updatedBy),
    );
  }
}
