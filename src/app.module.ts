import { Module } from '@nestjs/common';
import { InfrastructureModule } from 'ia-local-package/shared/infrastructure/infrastructure.module';
import { StudentsModule } from './students/students.module';

@Module({
  imports: [InfrastructureModule, StudentsModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
