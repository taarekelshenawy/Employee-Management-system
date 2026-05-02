export type EmployeeStatus = "Active" | "Inactive";

export interface Employee {
  id: number;
  firstname: string;
  lastname: string;
  department: string;
  bio: string;
  joinDate: string;
  deductions: number;
  allowances: number;
  phoneNumber: string;
  salary: number;
  position: string;
  email: string;
  status: EmployeeStatus;
}
