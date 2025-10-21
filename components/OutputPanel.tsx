import React from 'react';

interface OutputPanelProps {
  consoleOutput: string | null;
  explanation: string | null;
  isLoading: boolean;
  error: string | null;
  activeTab: 'console' | 'explanation';
  setActiveTab: (tab: 'console' | 'explanation') => void;
}

const LoadingSpinner: React.FC = () => (
    <div className="flex flex-col items-center justify-center h-full text-slate-500">
        <svg className="animate-spin -ml-1 mr-3 h-8 w-8 text-indigo-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <p className="mt-4 text-sm font-medium">Processing...</p>
    </div>
);

const ErrorDisplay: React.FC<{ message: string }> = ({ message }) => (
    <div className="p-4 m-4 bg-red-50 border-l-4 border-red-400 text-red-700 rounded-r-md">
        <p className="font-bold">Error</p>
        <p className="font-mono text-sm">{message}</p>
    </div>
);

const EmptyState: React.FC = () => (
    <div className="flex flex-col items-center justify-center h-full text-slate-400 text-center p-8">
      <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c.251.047.502.097.75.148C13.25 4.164 16.5 5.89 16.5 9c0 2.25-1.5 4.5-5.25 6H3.852" />
      </svg>
      <h3 className="text-lg font-semibold text-slate-600">Ready to interpret</h3>
      <p className="text-sm">Write some code and click "Run" or "Run & Explain" to see the magic.</p>
    </div>
);


export const OutputPanel: React.FC<OutputPanelProps> = ({ consoleOutput, explanation, isLoading, error, activeTab, setActiveTab }) => {
  const TabButton = ({ name, label, disabled }: { name: 'console' | 'explanation', label: string, disabled?: boolean }) => (
    <button
      onClick={() => setActiveTab(name)}
      disabled={disabled}
      className={`px-4 py-2 text-sm font-medium transition-colors disabled:text-slate-300 ${
        activeTab === name
          ? 'border-b-2 border-indigo-500 text-indigo-600'
          : 'text-slate-500 hover:text-slate-700'
      }`}
    >
      {label}
    </button>
  );

  const renderContent = () => {
    if (isLoading) return <LoadingSpinner />;
    if (error) return <ErrorDisplay message={error} />;
    if (consoleOutput === null && explanation === null) return <EmptyState />;

    if (activeTab === 'console') {
      return (
        <pre className="p-4 font-mono text-sm text-slate-800 whitespace-pre-wrap">
            {consoleOutput !== null && consoleOutput.length > 0 ? consoleOutput : <span className="text-slate-400 italic">No console output.</span>}
        </pre>
      );
    }

    if (activeTab === 'explanation') {
        const renderMarkdown = (text: string) => {
            const lines = text.split('\n');
            let inCodeBlock = false;
            let codeBlockContent = '';

            const elements = [];
            
            for(let i = 0; i < lines.length; i++) {
                let line = lines[i];
                if (line.startsWith('```')) {
                    if (inCodeBlock) {
                        elements.push(<pre key={`cb-${i}`} className="bg-slate-100 p-2 rounded-md overflow-x-auto my-2"><code className="font-mono text-sm">{codeBlockContent.trim()}</code></pre>);
                        codeBlockContent = '';
                    }
                    inCodeBlock = !inCodeBlock;
                    continue;
                }

                if (inCodeBlock) {
                    codeBlockContent += line + '\n';
                    continue;
                }
                
                line = line
                  .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-slate-900">$1</strong>')
                  .replace(/`(.*?)`/g, '<code class="bg-slate-200 text-slate-800 rounded px-1 py-0.5 font-mono text-xs">$1</code>');
                
                elements.push(<p key={i} className="mb-2" dangerouslySetInnerHTML={{ __html: line }} />);
            }

            return elements;
        };
      return (
        <div className="p-4 text-sm text-slate-700 leading-relaxed prose prose-sm max-w-none">
          {explanation ? renderMarkdown(explanation) : <div className="text-slate-400 italic p-4">Click "Run & Explain" to generate an AI-powered explanation.</div>}
        </div>
      );
    }
    return null;
  }

  return (
    <div className="flex-grow flex flex-col bg-white rounded-lg shadow-sm border border-slate-200 min-h-[300px] lg:min-h-0">
      <div className="border-b border-slate-200 flex items-center">
        <TabButton name="console" label="Console" />
        <TabButton name="explanation" label="AI Explanation" disabled={!explanation && !isLoading} />
      </div>
      <div className="flex-grow overflow-y-auto">
        {renderContent()}
      </div>
    </div>
  );
};
