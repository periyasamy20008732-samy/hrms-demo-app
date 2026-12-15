export interface Employee {
  id: number;
  company_id?: number;
  name: string;
  first_name?: string;
  last_name?: string;
  email: string;
  employeeCode?: string;
  department?: string;
  designation?: string;
  status: 'Active' | 'Inactive' | 'On Leave' | string;
  phone?: string;
  joiningDate?: string;
}
