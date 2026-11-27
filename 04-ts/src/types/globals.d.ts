type User = {
  firstName: string;
  lastName: string;
  auth: () => Promise<{ userid: number }>;
  readonly email?: string;
};

type Supervisor = User & { permissions: Permit[] };
type Admin = User & { permissions: Permit[]; keyToken: string };

type Permit = "READ" | "WRITE" | "OVERWRITE" | "DELETE";
type Departments = "DEV" | "QA" | "DEVOPS" | "AUDIT" | "INNOVATION";

type subject =
  | "BIOLOGY"
  | "CHEMISTRY"
  | "PHYSICS"
  | "COMPUTER SCIENCE"
  | "MATHEMATICS";

type subjectInfo = {
  code: number;
  total: number;
};

type subjectDetails = Partial<Record<subject, subjectInfo>>;
