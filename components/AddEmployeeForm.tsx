
import React, { useState } from 'react';
import Button from './Button';

interface AddEmployeeFormProps {
  onAddEmployee: (employee: { name: string; role: string; skills: string[] }) => void;
}

const AddEmployeeForm: React.FC<AddEmployeeFormProps> = ({ onAddEmployee }) => {
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [skills, setSkills] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !role) return;
    const skillsArray = skills.split(',').map(s => s.trim()).filter(Boolean);
    onAddEmployee({ name, role, skills: skillsArray });
    setName('');
    setRole('');
    setSkills('');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h3 className="text-lg font-semibold text-white">Add New Employee</h3>
      <div>
        <label htmlFor="employeeName" className="block text-sm font-medium text-gray-300">Name</label>
        <input
          type="text"
          id="employeeName"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mt-1 block w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          placeholder="e.g., Jane Doe"
        />
      </div>
      <div>
        <label htmlFor="employeeRole" className="block text-sm font-medium text-gray-300">Role</label>
        <input
          type="text"
          id="employeeRole"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="mt-1 block w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          placeholder="e.g., Fullstack Developer"
        />
      </div>
      <div>
        <label htmlFor="employeeSkills" className="block text-sm font-medium text-gray-300">Skills (comma-separated)</label>
        <input
          type="text"
          id="employeeSkills"
          value={skills}
          onChange={(e) => setSkills(e.target.value)}
          className="mt-1 block w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          placeholder="e.g., React, Node.js, SQL"
        />
      </div>
      <Button type="submit" className="w-full">Add Employee</Button>
    </form>
  );
};

export default AddEmployeeForm;
