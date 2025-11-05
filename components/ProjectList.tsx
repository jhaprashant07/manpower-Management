
import React from 'react';
import { Project, Assignment, Employee } from '../types';
import Card from './Card';
import Button from './Button';
import AddProjectForm from './AddProjectForm';
import { ClipboardListIcon } from './icons/ClipboardListIcon';
import { XIcon } from './icons/XIcon';

interface ProjectListProps {
  projects: Project[];
  onAddProject: (project: Omit<Project, 'id'>) => void;
  onAssignClick: (project: Project) => void;
  assignments: Assignment[];
  employees: Employee[];
  onDeleteProject: (projectId: number) => void;
}

const ProjectList: React.FC<ProjectListProps> = ({ projects, onAddProject, onAssignClick, assignments, employees, onDeleteProject }) => {
    
    const getAssignedEmployees = (projectId: number) => {
        const assignedEmployeeIds = assignments
            .filter(a => a.projectId === projectId)
            .map(a => a.employeeId);
        return employees.filter(e => assignedEmployeeIds.includes(e.id));
    };
    
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {projects.map(project => (
        <Card key={project.id} className="p-6 flex flex-col justify-between relative">
          <Button 
            variant="danger" 
            className="absolute top-3 right-3 px-2 py-1 z-10" 
            onClick={(e) => {
              e.stopPropagation();
              onDeleteProject(project.id);
            }}
            aria-label={`Delete project ${project.name}`}
          >
            <XIcon className="h-4 w-4" />
          </Button>
          <div>
            <h3 className="font-bold text-xl text-white pr-8">{project.name}</h3>
            <p className="text-gray-400 mt-2 text-sm">{project.description}</p>
            <div className="mt-4">
              <h4 className="text-sm font-semibold text-gray-300">Team Members:</h4>
              <div className="flex -space-x-2 overflow-hidden mt-2">
                {getAssignedEmployees(project.id).length > 0 ? (
                  getAssignedEmployees(project.id).map(emp => (
                    <div key={emp.id} className="inline-block h-8 w-8 rounded-full ring-2 ring-gray-800 bg-indigo-600 flex items-center justify-center text-white font-bold text-xs" title={emp.name}>
                      {emp.name.charAt(0)}
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-gray-500 italic">No one assigned yet.</p>
                )}
              </div>
            </div>
          </div>
          <div className="mt-6">
            <Button onClick={() => onAssignClick(project)} className="w-full">
              Assign Employee
            </Button>
          </div>
        </Card>
      ))}
       <Card className="p-6">
          <div className="flex items-center mb-4">
              <ClipboardListIcon className="h-8 w-8 text-indigo-400" />
              <h2 className="text-2xl font-bold ml-3 text-white">Add Project</h2>
          </div>
          <AddProjectForm onAddProject={onAddProject} />
       </Card>
    </div>
  );
};

export default ProjectList;
