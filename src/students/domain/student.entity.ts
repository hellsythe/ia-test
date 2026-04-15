export interface StudentAuditFields {
  createdAt?: Date;
  updatedAt?: Date;
  deletedAt?: Date | null;
  createdBy?: string | null;
  updatedBy?: string | null;
}

export interface StudentPrimitives extends StudentAuditFields {
  id?: string;
  name: string;
  enrollment: string;
  grade: string;
  group: string;
}

export class Student {
  constructor(private readonly attributes: StudentPrimitives) {}

  get id(): string | undefined {
    return this.attributes.id;
  }

  get name(): string {
    return this.attributes.name;
  }

  get enrollment(): string {
    return this.attributes.enrollment;
  }

  get grade(): string {
    return this.attributes.grade;
  }

  get group(): string {
    return this.attributes.group;
  }

  get createdAt(): Date | undefined {
    return this.attributes.createdAt;
  }

  get updatedAt(): Date | undefined {
    return this.attributes.updatedAt;
  }

  get deletedAt(): Date | null | undefined {
    return this.attributes.deletedAt;
  }

  get createdBy(): string | null | undefined {
    return this.attributes.createdBy;
  }

  get updatedBy(): string | null | undefined {
    return this.attributes.updatedBy;
  }

  toPrimitives(): StudentPrimitives {
    return { ...this.attributes };
  }
}
