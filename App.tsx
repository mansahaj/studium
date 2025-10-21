import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { CodeEditor } from './components/CodeEditor';
import { Controls } from './components/Controls';
import { OutputPanel } from './components/OutputPanel';
import { getAIExplanation } from './services/geminiService';
import { runStudiumCode } from './interpreter';
import type { RunMode } from './types';
import { SAMPLES } from './constants';

const App: React.FC = () => {
  const [code, setCode] = useState<string>(SAMPLES[0].code);
  const [consoleOutput, setConsoleOutput] = useState<string | null>(null);
  const [explanation, setExplanation] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'console' | 'explanation'>('console');

  const handleRun = useCallback(async (mode: RunMode) => {
    setIsLoading(true);
    setError(null);
    setConsoleOutput(null);
    setExplanation(null);
    setActiveTab('console');

    try {
      // Step 1: Run the local interpreter
      const { output, error: interpreterError } = runStudiumCode(code);
      const joinedOutput = output.join('\n');

      if (interpreterError) {
        throw interpreterError;
      }

      setConsoleOutput(joinedOutput);

      // Step 2: If in explain mode, call AI for explanation
      if (mode === 'explain') {
        const aiExplanation = await getAIExplanation(code, joinedOutput);
        setExplanation(aiExplanation);
        setActiveTab('explanation');
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      setError(errorMessage);
      setConsoleOutput(null);
      setExplanation(null);
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [code]);

  const handleSampleChange = (newCode: string) => {
    setCode(newCode);
    setConsoleOutput(null);
    setExplanation(null);
    setError(null);
    setActiveTab('console');
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      <Header />
      <main className="flex-grow flex flex-col lg:flex-row p-2 sm:p-4 gap-4">
        <div className="flex flex-col lg:w-1/2 gap-4">
          <Controls 
            onRun={handleRun} 
            onSampleChange={handleSampleChange}
            isLoading={isLoading} 
          />
          <CodeEditor value={code} onChange={setCode} />
        </div>
        <div className="flex flex-col lg:w-1/2">
           <OutputPanel 
            consoleOutput={consoleOutput}
            explanation={explanation}
            isLoading={isLoading}
            error={error}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
          />
        </div>
      </main>
    </div>
  );
};

export default App;
