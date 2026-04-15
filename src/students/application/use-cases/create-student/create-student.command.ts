export class CreateStudentCommand {
  constructor(
    public readonly name: string,
    public readonly enrollment: string,
    public readonly grade: string,
    public readonly group: string,
    public readonly createdBy?: string,
  ) {}
}
