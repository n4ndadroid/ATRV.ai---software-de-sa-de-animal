import React, { useState } from 'react';
import Hero from './components/Hero';
import PatientForm from './components/PatientForm';
import ResultReport from './components/ResultReport';
import { PatientData, TriageReport } from './types';
import { analyzeTriage } from './services/geminiService';
import { HeartPulse } from 'lucide-react';

enum AppState {
  HOME,
  FORM,
  RESULT,
}

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.HOME);
  const [isLoading, setIsLoading] = useState(false);
  const [report, setReport] = useState<TriageReport | null>(null);

  const handleStart = () => {
    setAppState(AppState.FORM);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFormSubmit = async (data: PatientData) => {
    setIsLoading(true);
    try {
      const result = await analyzeTriage(data);
      setReport(result);
      setAppState(AppState.RESULT);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
      alert("Ocorreu um erro ao conectar com a IA de triagem. Verifique sua chave de API e tente novamente.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setReport(null);
    setAppState(AppState.HOME);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-gray-900">
      
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={handleReset}>
            <div className="bg-blue-600 p-1.5 rounded-lg">
              <HeartPulse className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight text-gray-900">ATRV<span className="text-blue-600">.ai</span></span>
          </div>
          <nav>
            <button 
              onClick={() => window.open('https://ai.google.dev/gemini-api', '_blank')}
              className="text-sm font-medium text-gray-500 hover:text-blue-600 transition-colors"
            >
              Powered by Gemini
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow flex flex-col items-center justify-start pt-12 pb-24 px-4 sm:px-6">
        
        {appState === AppState.HOME && (
          <Hero onStart={handleStart} />
        )}

        {appState === AppState.FORM && (
          <div className="w-full animate-fade-in-up">
            <button 
              onClick={() => setAppState(AppState.HOME)}
              className="mb-6 text-gray-500 hover:text-gray-900 flex items-center gap-2 text-sm font-medium max-w-2xl mx-auto"
            >
              ← Voltar
            </button>
            <PatientForm onSubmit={handleFormSubmit} isLoading={isLoading} />
          </div>
        )}

        {appState === AppState.RESULT && report && (
          <ResultReport report={report} onReset={handleReset} />
        )}

      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-auto">
        <div className="max-w-6xl mx-auto px-4 py-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>© {new Date().getFullYear()} ATRV System. Todos os direitos reservados.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <span>Privacidade</span>
            <span>Termos de Uso</span>
            <span className="text-red-500 font-semibold">Uso Veterinário Auxiliar</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;