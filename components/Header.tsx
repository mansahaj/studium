
import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-sm p-4">
      <div className="max-w-7xl mx-auto flex items-center gap-4">
        <div className="p-2 rounded-lg bg-gradient-to-br from-purple-500 to-indigo-600">
           <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
          </svg>
        </div>
        <div>
          <h1 className="text-xl font-bold text-slate-800">Studium AI Interpreter</h1>
          <p className="text-sm text-slate-500">An educational code interpreter powered by Gemini</p>
        </div>
      </div>
    </header>
  );
};
