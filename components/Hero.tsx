import React from 'react';
import { Stethoscope, Activity, ShieldCheck } from 'lucide-react';

interface HeroProps {
  onStart: () => void;
}

const Hero: React.FC<HeroProps> = ({ onStart }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-4 text-center">
      <div className="bg-blue-50 p-4 rounded-full mb-6">
        <Stethoscope className="w-16 h-16 text-blue-600" />
      </div>
      <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">
        ATRV <span className="text-blue-600">Veterinária</span>
      </h1>
      <p className="text-xl text-gray-600 max-w-2xl mb-8 leading-relaxed">
        Assistente de Triagem e Referência Veterinária. Obtenha uma avaliação preliminar de saúde para seu cão ou gato e saiba quando procurar ajuda profissional.
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 w-full max-w-4xl text-left">
        <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100">
          <Activity className="w-8 h-8 text-blue-500 mb-3" />
          <h3 className="font-semibold text-gray-900 mb-2">Análise de Risco</h3>
          <p className="text-sm text-gray-500">Identificação rápida de sinais de emergência vitais.</p>
        </div>
        <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100">
          <ShieldCheck className="w-8 h-8 text-teal-500 mb-3" />
          <h3 className="font-semibold text-gray-900 mb-2">IA Especializada</h3>
          <p className="text-sm text-gray-500">Baseado em protocolos veterinários internacionais.</p>
        </div>
        <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100">
          <Stethoscope className="w-8 h-8 text-indigo-500 mb-3" />
          <h3 className="font-semibold text-gray-900 mb-2">Pré-Diagnóstico</h3>
          <p className="text-sm text-gray-500">Lista de possíveis causas para os sintomas relatados.</p>
        </div>
      </div>

      <button
        onClick={onStart}
        className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white transition-all duration-200 bg-blue-600 font-pj rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-600 hover:bg-blue-700 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
      >
        Iniciar Triagem
        <span className="absolute -right-2 top-0 -mt-2 h-4 w-4 rounded-full bg-red-500 animate-pulse"></span>
      </button>
      
      <p className="mt-6 text-xs text-gray-400 max-w-md">
        *Este sistema não substitui o médico veterinário. Em caso de acidente grave ou inconsciência, procure uma clínica imediatamente.
      </p>
    </div>
  );
};

export default Hero;