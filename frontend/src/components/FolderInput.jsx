import React, { useState } from 'react';

/**
 * FolderInput component.
 * Allows entering an absolute path and submitting it to trigger scan.
 */
export default function FolderInput({ onSubmit, isLoading, defaultPath = '' }) {
  const [folderPath, setFolderPath] = useState(defaultPath);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!folderPath.trim()) return;
    onSubmit(folderPath.trim());
  };

  return (
    <div className="w-full bg-dark-800/40 backdrop-blur-xl border border-dark-700/50 rounded-2xl p-6 shadow-xl relative overflow-hidden group">
      {/* Background ambient subtle glow */}
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-violet/5 rounded-full blur-3xl group-hover:bg-brand-violet/10 transition-all duration-500" />
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label 
            htmlFor="folder-input" 
            className="block text-sm font-semibold text-white tracking-wide mb-2 flex items-center justify-between"
          >
            <span>Absolute Codebase Folder Path</span>
            <span className="text-xs text-slate-500 font-medium">Windows format e.g. C:\my-project</span>
          </label>
          
          <div className="relative flex flex-col md:flex-row gap-3">
            <div className="relative flex-grow">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-500">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
                </svg>
              </div>
              <input
                id="folder-input"
                type="text"
                value={folderPath}
                onChange={(e) => setFolderPath(e.target.value)}
                placeholder="Paste absolute path here... (e.g., c:\Users\ACER\Desktop\projects\Gemma-day)"
                className="block w-full pl-11 pr-4 py-3.5 bg-dark-950/80 border border-dark-700/60 rounded-xl text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-violet/50 focus:border-brand-violet transition-all duration-200 font-mono text-sm"
                disabled={isLoading}
              />
            </div>
            
            <button
              type="submit"
              disabled={isLoading || !folderPath.trim()}
              className={`px-8 py-3.5 rounded-xl font-bold tracking-wide text-white transition-all duration-300 flex items-center justify-center space-x-2 shrink-0 ${
                isLoading || !folderPath.trim()
                  ? 'bg-dark-700/60 border border-dark-600/40 text-slate-500 cursor-not-allowed'
                  : 'bg-gradient-to-r from-brand-violet to-brand-fuchsia border border-brand-violet/30 hover:shadow-lg hover:shadow-brand-violet/35 hover:scale-[1.02] cursor-pointer hover:border-brand-fuchsia/50 animate-glow-pulse'
              }`}
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  <span>Generating...</span>
                </>
              ) : (
                <>
                  <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  <span>Generate Documentation</span>
                </>
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
