export interface Employee {
  _id: string;
  employeeId: string;
  fullName: string;
  gender: 'Male' | 'Female' | 'Other';
  dateOfBirth: string;
  state: string;
  profileImage?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface EmployeeFormValues {
  fullName: string;
  gender: 'Male' | 'Female' | 'Other' | '';
  dateOfBirth: string;
  state: string;
  profileImage?: File | null;
  isActive: boolean;
}

export interface EmployeeStats {
  total: number;
  active: number;
  inactive: number;
  genderStats: Array<{
    _id: string;
    count: number;
  }>;
}

export interface EmployeeFilters {
  search: string;
  gender: string;
  isActive: string;
}

export interface EmployeeResponse {
  success: boolean;
  message: string;
  data: {
    employees: Employee[];
    pagination: {
      total: number;
      page: number;
      limit: number;
      pages: number;
    };
  };
}

export interface EmployeeStatsResponse {
  success: boolean;
  message: string;
  data: EmployeeStats;
}