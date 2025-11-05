
import React from 'react';
import { Assignment, Employee, Project } from '../types';
import Card from './Card';
import { BriefcaseIcon } from './icons/BriefcaseIcon';
import Button from './Button';
import { XIcon } from './icons/XIcon';

interface AssignmentDashboardProps {
  assignments: Assignment[];
  employees: Employee[];
  projects: Project[];
  onUnassign: (assignmentId: number) => void;
}

const AssignmentDashboard: React.FC<AssignmentDashboardProps> = ({ assignments, employees, projects, onUnassign }) => {
  const employeeMap = new Map(employees.map(e => [e.id, e]));
  
  const assignmentsByProject = projects.map(project => ({
    ...project,
    assignments: assignments
      .filter(a => a.projectId === project.id)
      .map(a => ({
        ...a,
        employee: employeeMap.get(a.employeeId)
      }))
      .filter(a => a.employee) // Filter out any assignments with no matching employee
  }));

  return (
    <Card className="p-6">
      <div className="flex items-center mb-6">
        <BriefcaseIcon className="h-8 w-8 text-indigo-400" />
        <h2 className="text-2xl font-bold ml-3 text-white">Project Assignments</h2>
      </div>
      <div className="space-y-6">
        {assignmentsByProject.map(project => (
          <div key={project.id}>
            <h3 className="text-xl font-semibold text-indigo-300">{project.name}</h3>
            <div className="mt-3 bg-gray-900/50 rounded-lg p-4 space-y-3">
              {project.assignments.length > 0 ? (
                project.assignments.map(assignment => (
                  <div key={assignment.id} className="flex justify-between items-center bg-gray-700 p-3 rounded-md">
                    <div>
                      <p className="font-medium text-white">{assignment.employee?.name}</p>
                      <p className="text-sm text-gray-400">{assignment.employee?.role}</p>
                    </div>
                    <Button variant="danger" onClick={() => onUnassign(assignment.id)} className="px-2 py-1">
                      <XIcon className="h-4 w-4" />
                    </Button>
                  </div>
                ))
              ) : (
                <p className="text-gray-500 italic">No employees assigned to this project.</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};

export default AssignmentDashboard;
