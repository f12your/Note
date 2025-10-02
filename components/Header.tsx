
import React from 'react';

const DocumentTextIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M5.625 1.5c-1.036 0-1.875.84-1.875 1.875v17.25c0 1.035.84 1.875 1.875 1.875h12.75c1.035 0 1.875-.84 1.875-1.875V12.75A3.75 3.75 0 0 0 16.5 9h-1.875a.375.375 0 0 1-.375-.375V6.75A3.75 3.75 0 0 0 10.5 3H5.625Z" />
      <path d="M12.971 1.816A5.23 5.23 0 0 1 15.75 3v3.75a2.625 2.625 0 0 0 2.625 2.625h3.75a5.23 5.23 0 0 1 1.184 2.805H18a.75.75 0 0 1-.75-.75V8.25a.75.75 0 0 0-.75-.75h-1.5a.75.75 0 0 1-.75-.75V5.25a.75.75 0 0 0-.75-.75h-1.5a.75.75 0 0 1-.75-.75V1.816Z" />
    </svg>
);

const SearchIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path fillRule="evenodd" d="M10.5 3.75a6.75 6.75 0 1 0 0 13.5 6.75 6.75 0 0 0 0-13.5ZM2.25 10.5a8.25 8.25 0 1 1 14.59 5.28l4.69 4.69a.75.75 0 1 1-1.06 1.06l-4.69-4.69A8.25 8.25 0 0 1 2.25 10.5Z" clipRule="evenodd" />
  </svg>
);

interface HeaderProps {
    onSearchChange: (query: string) => void;
}

const Header: React.FC<HeaderProps> = ({ onSearchChange }) => {
  return (
    <header className="bg-slate-900/70 backdrop-blur-lg shadow-md sticky top-0 z-40">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          <div className="flex items-center space-x-3 flex-shrink-0">
             <DocumentTextIcon className="w-8 h-8 text-indigo-400" />
            <h1 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
              Trình Ghi Chú AI
            </h1>
          </div>
          <div className="relative flex-grow max-w-md">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <SearchIcon className="h-5 w-5 text-slate-400" />
            </div>
            <input
              type="text"
              placeholder="Tìm kiếm ghi chú..."
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full bg-slate-800 text-white p-2 pl-10 rounded-md border border-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors"
              aria-label="Tìm kiếm ghi chú"
            />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
