
import React from 'react';
import type { RunMode } from '../types';
import { SAMPLES } from '../constants';

interface ControlsProps {
  onRun: (mode: RunMode) => void;
  onSampleChange: (code: string) => void;
  isLoading: boolean;
}

export const Controls: React.FC<ControlsProps> = ({ onRun, onSampleChange, isLoading }) => {
  const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedSample = SAMPLES.find(s => s.name === e.target.value);
    if (selectedSample) {
      onSampleChange(selectedSample.code);
    }
  };

  return (
    <div className="bg-white p-3 rounded-lg shadow-sm flex flex-wrap items-center gap-3">
      <button
        onClick={() => onRun('run')}
        disabled={isLoading}
        className="flex items-center gap-2 px-4 py-2 bg-slate-700 text-white rounded-md font-semibold text-sm hover:bg-slate-800 disabled:bg-slate-400 transition-colors"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
        </svg>
        Run
      </button>
      <button
        onClick={() => onRun('explain')}
        disabled={isLoading}
        className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-md font-semibold text-sm hover:bg-indigo-700 disabled:bg-indigo-300 transition-colors"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
        Run & Explain
      </button>
      <div className="flex-grow"></div>
      <div className="relative">
        <select 
          onChange={handleSelectChange}
          className="appearance-none w-full md:w-auto bg-slate-100 border border-slate-200 text-slate-700 py-2 px-4 pr-8 rounded-md leading-tight focus:outline-none focus:bg-white focus:border-indigo-500 text-sm"
        >
          {SAMPLES.map(sample => (
            <option key={sample.name} value={sample.name}>{sample.name}</option>
          ))}
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-700">
          <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
        </div>
      </div>
    </div>
  );
};
