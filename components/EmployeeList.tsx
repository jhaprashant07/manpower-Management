
import React from 'react';
import { Employee } from '../types';
import Card from './Card';
import AddEmployeeForm from './AddEmployeeForm';
import { UserGroupIcon } from './icons/UserGroupIcon';
import Button from './Button';
import { XIcon } from './icons/XIcon';

interface EmployeeListProps {
  employees: Employee[];
  onAddEmployee: (employee: Omit<Employee, 'id'>) => void;
  onDeleteEmployee: (employeeId: number) => void;
}

const EmployeeList: React.FC<EmployeeListProps> = ({ employees, onAddEmployee, onDeleteEmployee }) => {
  return (
    <Card className="p-6 h-full flex flex-col">
      <div className="flex items-center mb-4">
        <UserGroupIcon className="h-8 w-8 text-indigo-400" />
        <h2 className="text-2xl font-bold ml-3 text-white">Employees</h2>
      </div>
      <div className="space-y-4 flex-grow overflow-y-auto pr-2 max-h-[400px]">
        {employees.map(employee => (
          <div key={employee.id} className="bg-gray-700/50 p-4 rounded-lg flex justify-between items-center">
            <div>
              <h3 className="font-semibold text-lg text-white">{employee.name}</h3>
              <p className="text-indigo-300 text-sm">{employee.role}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {employee.skills.map(skill => (
                  <span key={skill} className="bg-gray-600 text-gray-200 text-xs font-medium px-2.5 py-1 rounded-full">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <Button variant="danger" onClick={() => onDeleteEmployee(employee.id)} className="px-2 py-1 !ml-2 flex-shrink-0" aria-label={`Delete ${employee.name}`}>
                <XIcon className="h-4 w-4" />
            </Button>
          </div>
        ))}
      </div>
      <div className="mt-6 pt-6 border-t border-gray-700">
        <AddEmployeeForm onAddEmployee={onAddEmployee} />
      </div>
    </Card>
  );
};

export default EmployeeList;
