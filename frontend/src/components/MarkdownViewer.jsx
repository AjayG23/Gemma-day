import React, { useState } from 'react';

/**
 * Parses markdown inline styles like bold **text** and inline `code`.
 */
function renderInlineText(text) {
  if (!text) return '';
  
  const parts = [];
  let currentIndex = 0;
  
  // Matches **bold** or `code`
  const regex = /(\*\*.*?\*\*|`.*?`)/g;
  const matches = [...text.matchAll(regex)];
  
  if (matches.length === 0) {
    return <span>{text}</span>;
  }
  
  matches.forEach((match, index) => {
    const matchText = match[0];
    const matchIndex = match.index;
    
    // Add preceding plain text
    if (matchIndex > currentIndex) {
      parts.push(<span key={`text-${index}`}>{text.substring(currentIndex, matchIndex)}</span>);
    }
    
    // Add styled text
    if (matchText.startsWith('**') && matchText.endsWith('**')) {
      parts.push(
        <strong key={`bold-${index}`} className="text-white font-bold">
          {matchText.slice(2, -2)}
        </strong>
      );
    } else if (matchText.startsWith('`') && matchText.endsWith('`')) {
      parts.push(
        <code key={`code-${index}`} className="px-1.5 py-0.5 rounded bg-dark-950/80 border border-dark-700/50 font-mono text-[11px] text-brand-rose">
          {matchText.slice(1, -1)}
        </code>
      );
    }
    
    currentIndex = matchIndex + matchText.length;
  });
  
  // Add trailing plain text
  if (currentIndex < text.length) {
    parts.push(<span key="text-end">{text.substring(currentIndex)}</span>);
  }
  
  return <>{parts}</>;
}

/**
 * Parses raw markdown text into structural blocks.
 */
function parseMarkdown(text) {
  if (!text) return [];
  
  const lines = text.split('\n');
  const blocks = [];
  let inCodeBlock = false;
  let codeLines = [];
  let codeLang = 'javascript';
  let currentListItems = [];
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    
    // Code blocks
    if (line.trim().startsWith('```')) {
      if (inCodeBlock) {
        blocks.push({
          type: 'code',
          language: codeLang,
          content: codeLines.join('\n')
        });
        codeLines = [];
        inCodeBlock = false;
      } else {
        inCodeBlock = true;
        codeLang = line.replace('```', '').trim() || 'javascript';
      }
      continue;
    }
    
    if (inCodeBlock) {
      codeLines.push(line);
      continue;
    }
    
    // Bullet lists
    const isListItem = line.trim().startsWith('- ') || line.trim().startsWith('* ');
    if (isListItem) {
      const itemContent = line.trim().replace(/^[\-\*]\s+/, '');
      currentListItems.push(itemContent);
      continue;
    } else {
      if (currentListItems.length > 0) {
        blocks.push({
          type: 'list',
          items: currentListItems
        });
        currentListItems = [];
      }
    }
    
    // Headings
    if (line.startsWith('#')) {
      const level = line.match(/^#+/)[0].length;
      const headingText = line.replace(/^#+\s+/, '');
      blocks.push({
        type: 'heading',
        level,
        content: headingText
      });
      continue;
    }
    
    // Blank lines
    if (line.trim() === '') {
      continue;
    }
    
    // Paragraph
    blocks.push({
      type: 'paragraph',
      content: line
    });
  }
  
  // Flush remaining lists or codes
  if (currentListItems.length > 0) {
    blocks.push({
      type: 'list',
      items: currentListItems
    });
  }
  
  if (inCodeBlock && codeLines.length > 0) {
    blocks.push({
      type: 'code',
      language: codeLang,
      content: codeLines.join('\n')
    });
  }
  
  return blocks;
}

/**
 * MarkdownViewer component for high-fidelity rendering.
 */
export default function MarkdownViewer({ markdown, onCopy, onExport }) {
  const [copied, setCopied] = useState(false);
  const [copiedCodeBlockIdx, setCopiedCodeBlockIdx] = useState(null);

  const blocks = parseMarkdown(markdown);

  const handleCopyAll = () => {
    navigator.clipboard.writeText(markdown);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    if (onCopy) onCopy();
  };

  const handleCopyCode = (codeText, idx) => {
    navigator.clipboard.writeText(codeText);
    setCopiedCodeBlockIdx(idx);
    setTimeout(() => setCopiedCodeBlockIdx(null), 2000);
  };

  return (
    <div className="w-full space-y-6">
      {/* Top Toolbar Card */}
      <div className="flex justify-between items-center bg-dark-800/40 backdrop-blur-xl border border-dark-700/50 rounded-xl p-4 shadow-md">
        <div className="flex items-center space-x-2 text-xs font-semibold uppercase text-slate-400 tracking-wider">
          <svg className="w-4.5 h-4.5 text-brand-violet animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <span>Generated Documentation</span>
        </div>
        <div className="flex items-center space-x-3">
          {/* Copy Button */}
          <button
            onClick={handleCopyAll}
            className="px-4 py-2 text-xs font-semibold bg-dark-900 border border-dark-700/60 rounded-lg text-slate-300 hover:text-white hover:bg-dark-800 transition-all duration-200 flex items-center space-x-1.5 cursor-pointer"
          >
            {copied ? (
              <>
                <svg className="w-3.5 h-3.5 text-brand-emerald" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-brand-emerald">Copied!</span>
              </>
            ) : (
              <>
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                </svg>
                <span>Copy Raw</span>
              </>
            )}
          </button>

          {/* Export Button */}
          <button
            onClick={onExport}
            className="px-4 py-2 text-xs font-semibold bg-gradient-to-r from-brand-violet to-brand-fuchsia text-white rounded-lg hover:shadow-md hover:shadow-brand-violet/20 hover:scale-[1.01] transition-all duration-200 flex items-center space-x-1.5 cursor-pointer"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            <span>Export Markdown</span>
          </button>
        </div>
      </div>

      {/* Main Markdown Content Card */}
      <div className="bg-dark-800/30 backdrop-blur-xl border border-dark-700/40 rounded-2xl p-6 md:p-8 shadow-xl text-slate-300">
        <div className="space-y-6">
          {blocks.map((block, idx) => {
            switch (block.type) {
              case 'heading':
                if (block.level === 1) {
                  return (
                    <h1 key={idx} className="text-3xl font-extrabold text-white pt-4 pb-2 border-b border-dark-700/40 bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent tracking-wide">
                      {renderInlineText(block.content)}
                    </h1>
                  );
                } else if (block.level === 2) {
                  return (
                    <h2 key={idx} className="text-2xl font-bold text-white pt-4 pb-1 border-b border-dark-700/10 tracking-wide">
                      {renderInlineText(block.content)}
                    </h2>
                  );
                } else {
                  return (
                    <h3 key={idx} className="text-lg font-bold text-slate-200 pt-3">
                      {renderInlineText(block.content)}
                    </h3>
                  );
                }

              case 'paragraph':
                return (
                  <p key={idx} className="text-slate-300 leading-relaxed text-sm tracking-wide">
                    {renderInlineText(block.content)}
                  </p>
                );

              case 'list':
                return (
                  <ul key={idx} className="space-y-2.5 my-3 pl-2">
                    {block.items.map((item, itemIdx) => (
                      <li key={itemIdx} className="flex items-start space-x-3 text-sm text-slate-300">
                        <span className="mt-1.5 shrink-0 w-1.5 h-1.5 rounded-full bg-brand-violet animate-pulse" />
                        <span className="leading-relaxed">{renderInlineText(item)}</span>
                      </li>
                    ))}
                  </ul>
                );

              case 'code':
                return (
                  <div key={idx} className="border border-dark-700/60 rounded-xl overflow-hidden shadow-lg my-6">
                    {/* Mock OS Window Title */}
                    <div className="bg-dark-900/90 px-4 py-3 flex justify-between items-center border-b border-dark-700/50">
                      <div className="flex items-center space-x-2">
                        {/* OS Mock buttons */}
                        <div className="w-2.5 h-2.5 rounded-full bg-brand-rose" />
                        <div className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                        <div className="w-2.5 h-2.5 rounded-full bg-brand-emerald" />
                        <span className="text-[10px] font-mono text-slate-500 ml-4 lowercase">{block.language}</span>
                      </div>
                      
                      <button
                        onClick={() => handleCopyCode(block.content, idx)}
                        className="text-[10px] font-medium bg-dark-800 hover:bg-dark-700 border border-dark-700/60 text-slate-400 hover:text-white px-2.5 py-1 rounded transition-all duration-150 cursor-pointer flex items-center space-x-1"
                      >
                        {copiedCodeBlockIdx === idx ? (
                          <>
                            <svg className="w-3 h-3 text-brand-emerald" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                            </svg>
                            <span className="text-brand-emerald">Copied!</span>
                          </>
                        ) : (
                          <>
                            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2" />
                            </svg>
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                    {/* Code Container */}
                    <div className="bg-dark-950 p-5 overflow-x-auto font-mono text-xs text-slate-300 leading-relaxed max-h-96">
                      <pre><code>{block.content}</code></pre>
                    </div>
                  </div>
                );

              default:
                return null;
            }
          })}
        </div>
      </div>
    </div>
  );
}
