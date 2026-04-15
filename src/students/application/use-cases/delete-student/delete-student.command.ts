export class DeleteStudentCommand {
  constructor(
    public readonly id: string,
    public readonly updatedBy?: string,
  ) {}
}
