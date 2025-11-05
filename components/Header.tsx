
import React from 'react';
import { BriefcaseIcon } from './icons/BriefcaseIcon';

const Header: React.FC = () => {
  return (
    <header className="bg-gray-800/50 backdrop-blur-sm shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center">
            <BriefcaseIcon className="h-8 w-8 text-indigo-400" />
            <h1 className="ml-3 text-2xl font-bold text-white tracking-tight">
              Manpower Management System
            </h1>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
