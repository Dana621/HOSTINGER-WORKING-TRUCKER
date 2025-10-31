import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="flex flex-col sm:flex-row justify-between sm:items-center pb-4 border-b border-gray-700">
      <div>
        <div className="flex items-center">
          <svg 
            className="w-8 h-8 mr-3" 
            viewBox="0 0 24 24" 
            fill="#8A3FFC" 
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            focusable="false"
          >
            <path d="M12.334 17.653h-1.39v-5.26l-1.92-.74v-2.21l4.33-2.94h.2v10.95l-.22.2z" />
          </svg>
          <h1 className="text-3xl font-bold text-white">Hostinger Work Tracker</h1>
        </div>
        <p className="text-brand-secondary mt-1">
          Website: <a href="https://agroabl.com" target="_blank" rel="noopener noreferrer" className="text-brand-primary hover:underline">agroabl.com</a>
        </p>
      </div>
      <div className="mt-4 sm:mt-0 text-right">
        <p className="text-lg font-medium text-white">Reporting Period</p>
        <p className="text-brand-secondary">11 October 2025 - 31 October 2025</p>
      </div>
    </header>
  );
};

export default Header;