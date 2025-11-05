
import React, { useState } from 'react';
import { Project, Employee, Assignment } from '../types';
import Modal from './Modal';
import Button from './Button';

interface AssignEmployeeModalProps {
  isOpen: boolean;
  onClose: () => void;
  project: Project;
  employees: Employee[];
  assignments: Assignment[];
  onAssign: (projectId: number, employeeId: number) => void;
}

const AssignEmployeeModal: React.FC<AssignEmployeeModalProps> = ({ isOpen, onClose, project, employees, assignments, onAssign }) => {
  const [selectedEmployeeId, setSelectedEmployeeId] = useState<number | null>(null);

  const assignedEmployeeIds = assignments
    .filter(a => a.projectId === project.id)
    .map(a => a.employeeId);

  const availableEmployees = employees.filter(e => !assignedEmployeeIds.includes(e.id));

  const handleAssign = () => {
    if (selectedEmployeeId) {
      onAssign(project.id, selectedEmployeeId);
      setSelectedEmployeeId(null);
      onClose();
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Assign to ${project.name}`}>
      <div className="space-y-4">
        <p className="text-gray-300">Select an employee to assign to this project.</p>
        <div className="max-h-60 overflow-y-auto space-y-2 pr-2">
          {availableEmployees.length > 0 ? (
            availableEmployees.map(employee => (
              <div
                key={employee.id}
                onClick={() => setSelectedEmployeeId(employee.id)}
                className={`p-3 rounded-lg cursor-pointer transition-colors ${selectedEmployeeId === employee.id ? 'bg-indigo-600' : 'bg-gray-700 hover:bg-gray-600'}`}
              >
                <p className="font-semibold text-white">{employee.name}</p>
                <p className="text-sm text-gray-300">{employee.role}</p>
              </div>
            ))
          ) : (
            <p className="text-gray-500 text-center py-4">All employees are already assigned to this project.</p>
          )}
        </div>
        <div className="flex justify-end space-x-3 pt-4">
          <Button variant="secondary" onClick={onClose}>Cancel</Button>
          <Button onClick={handleAssign} disabled={!selectedEmployeeId}>
            Assign Employee
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default AssignEmployeeModal;
