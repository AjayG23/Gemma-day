import React from 'react';

/**
 * Sidebar component presenting metadata about the codebase.
 */
export default function Sidebar({ fileCount, framework, modelName, languages = [] }) {
  return (
    <aside className="w-full md:w-80 shrink-0 bg-dark-900/40 backdrop-blur-xl border-b md:border-b-0 md:border-r border-dark-700/40 p-6 flex flex-col justify-between text-slate-300">
      <div className="space-y-8">
        {/* App Title */}
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-violet to-brand-fuchsia flex items-center justify-center shadow-lg shadow-brand-violet/20 animate-pulse-slow">
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
          </div>
          <div>
            <h1 className="font-bold text-white tracking-wider text-lg">CodebaseDoc</h1>
            <p className="text-xs text-slate-500 font-medium">AI Documentation Suite</p>
          </div>
        </div>

        {/* Section: Status Details */}
        <div className="space-y-4">
          <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Metadata Panel</h2>
          
          {/* Card: Files Count */}
          <div className="p-4 rounded-xl bg-dark-800/50 border border-dark-700/30 flex items-center space-x-4">
            <div className="p-3 rounded-lg bg-brand-violet/10 text-brand-violet">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 19a2 2 0 01-2-2V7a2 2 0 012-2h4l2 2h4a2 2 0 012 2v1M5 19h14a2 2 0 002-2v-5a2 2 0 00-2-2H9a2 2 0 00-2 2v5a2 2 0 01-2 2z" />
              </svg>
            </div>
            <div>
              <div className="text-xs text-slate-500 font-medium">Files Analyzed</div>
              <div className="text-xl font-bold text-white">{fileCount}</div>
            </div>
          </div>

          {/* Card: Framework */}
          <div className="p-4 rounded-xl bg-dark-800/50 border border-dark-700/30 flex items-center space-x-4">
            <div className="p-3 rounded-lg bg-brand-fuchsia/10 text-brand-fuchsia">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
            <div>
              <div className="text-xs text-slate-500 font-medium">Framework</div>
              <div className="text-lg font-semibold text-white truncate max-w-[150px]">{framework}</div>
            </div>
          </div>

          {/* Card: AI Model */}
          <div className="p-4 rounded-xl bg-dark-800/50 border border-dark-700/30 flex items-center space-x-4">
            <div className="p-3 rounded-lg bg-brand-emerald/10 text-brand-emerald">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <div>
              <div className="text-xs text-slate-500 font-medium">Active LLM</div>
              <div className="text-xs font-mono font-medium text-slate-200 truncate max-w-[150px]">{modelName}</div>
            </div>
          </div>
        </div>

        {/* Languages Distribution */}
        {languages && languages.length > 0 && (
          <div className="space-y-3">
            <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Languages</h2>
            <div className="space-y-2">
              {languages.map((lang) => (
                <div key={lang.name} className="space-y-1">
                  <div className="flex justify-between text-xs font-medium">
                    <span className="text-slate-400">{lang.name}</span>
                    <span className="text-slate-200">{lang.percentage}%</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-dark-700/60 overflow-hidden">
                    <div 
                      className="h-full rounded-full bg-gradient-to-r from-brand-violet to-brand-fuchsia" 
                      style={{ width: `${lang.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Footer Info */}
      <div className="mt-8 pt-6 border-t border-dark-700/40 text-center md:text-left">
        <div className="flex items-center justify-center md:justify-start space-x-2 text-xs text-slate-500">
          <span className="w-2 h-2 rounded-full bg-brand-emerald animate-ping" />
          <span>Local server online</span>
        </div>
      </div>
    </aside>
  );
}
