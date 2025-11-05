
export interface Employee {
  id: number;
  name: string;
  role: string;
  skills: string[];
}

export interface Project {
  id: number;
  name: string;
  description: string;
}

export interface Assignment {
  id: number;
  projectId: number;
  employeeId: number;
}
