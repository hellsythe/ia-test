export class UpdateStudentCommand {
  constructor(
    public readonly id: string,
    public readonly name?: string,
    public readonly enrollment?: string,
    public readonly grade?: string,
    public readonly group?: string,
    public readonly updatedBy?: string,
  ) {}
}
