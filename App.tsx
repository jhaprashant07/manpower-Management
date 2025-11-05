
import React, { useState, useCallback } from 'react';
import { Employee, Project, Assignment } from './types';
import Header from './components/Header';
import EmployeeList from './components/EmployeeList';
import ProjectList from './components/ProjectList';
import AssignmentDashboard from './components/AssignmentDashboard';
import AssignEmployeeModal from './components/AssignEmployeeModal';

// Initial data for demonstration
const initialEmployees: Employee[] = [
  { id: 1, name: 'Alice Johnson', role: 'Frontend Developer', skills: ['React', 'TypeScript', 'Tailwind'] },
  { id: 2, name: 'Bob Williams', role: 'Backend Developer', skills: ['Node.js', 'Python', 'PostgreSQL'] },
  { id: 3, name: 'Charlie Brown', role: 'UI/UX Designer', skills: ['Figma', 'Adobe XD', 'User Research'] },
  { id: 4, name: 'Diana Prince', role: 'Project Manager', skills: ['Agile', 'Scrum', 'Jira'] },
  { id: 5, name: 'Ethan Hunt', role: 'DevOps Engineer', skills: ['Docker', 'Kubernetes', 'AWS'] },
];

const initialProjects: Project[] = [
  { id: 1, name: 'E-commerce Platform', description: 'Building a new online marketplace.' },
  { id: 2, name: 'Mobile Banking App', description: 'Developing a secure and user-friendly banking application.' },
  { id: 3, name: 'Internal CRM Tool', description: 'Creating a tool to manage customer relations.' },
];

const initialAssignments: Assignment[] = [
  { id: 1, projectId: 1, employeeId: 1 },
  { id: 2, projectId: 1, employeeId: 2 },
  { id: 3, projectId: 2, employeeId: 1 },
  { id: 4, projectId: 2, employeeId: 3 },
  { id: 5, projectId: 2, employeeId: 4 },
];


const App: React.FC = () => {
  const [employees, setEmployees] = useState<Employee[]>(initialEmployees);
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [assignments, setAssignments] = useState<Assignment[]>(initialAssignments);
  
  const [isAssignModalOpen, setAssignModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const handleAddEmployee = useCallback((employee: Omit<Employee, 'id'>) => {
    setEmployees(prev => [...prev, { ...employee, id: Date.now() }]);
  }, []);
  
  const handleDeleteEmployee = useCallback((employeeId: number) => {
    // Also remove assignments for this employee
    setAssignments(prev => prev.filter(a => a.employeeId !== employeeId));
    setEmployees(prev => prev.filter(e => e.id !== employeeId));
  }, []);

  const handleAddProject = useCallback((project: Omit<Project, 'id'>) => {
    setProjects(prev => [...prev, { ...project, id: Date.now() }]);
  }, []);

  const handleDeleteProject = useCallback((projectId: number) => {
    // Also remove assignments for this project
    setAssignments(prev => prev.filter(a => a.projectId !== projectId));
    setProjects(prev => prev.filter(p => p.id !== projectId));
  }, []);
  
  const handleOpenAssignModal = useCallback((project: Project) => {
    setSelectedProject(project);
    setAssignModalOpen(true);
  }, []);

  const handleCloseAssignModal = useCallback(() => {
    setAssignModalOpen(false);
    setSelectedProject(null);
  }, []);
  
  const handleAssignEmployee = useCallback((projectId: number, employeeId: number) => {
    const newAssignment: Assignment = {
      id: Date.now(),
      projectId,
      employeeId
    };
    setAssignments(prev => [...prev, newAssignment]);
  }, []);

  const handleUnassignEmployee = useCallback((assignmentId: number) => {
    setAssignments(prev => prev.filter(a => a.id !== assignmentId));
  }, []);


  return (
    <div className="min-h-screen bg-gray-900">
      <Header />
      <main className="container mx-auto p-4 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-3">
            <AssignmentDashboard 
              assignments={assignments} 
              employees={employees} 
              projects={projects}
              onUnassign={handleUnassignEmployee}
            />
          </div>
          <div className="lg:col-span-1">
            <EmployeeList 
              employees={employees} 
              onAddEmployee={handleAddEmployee} 
              onDeleteEmployee={handleDeleteEmployee}
            />
          </div>
          <div className="lg:col-span-2">
            <ProjectList 
              projects={projects} 
              onAddProject={handleAddProject} 
              onAssignClick={handleOpenAssignModal}
              assignments={assignments}
              employees={employees}
              onDeleteProject={handleDeleteProject}
            />
          </div>
        </div>
      </main>
      {isAssignModalOpen && selectedProject && (
        <AssignEmployeeModal
          isOpen={isAssignModalOpen}
          onClose={handleCloseAssignModal}
          project={selectedProject}
          employees={employees}
          assignments={assignments}
          onAssign={handleAssignEmployee}
        />
      )}
    </div>
  );
};

export default App;
