import React from 'react';
import { TriageReport, UrgencyLevel } from '../types';
import { AlertTriangle, Clock, CheckCircle, Info, Phone, RotateCcw } from 'lucide-react';

interface ResultReportProps {
  report: TriageReport;
  onReset: () => void;
}

const ResultReport: React.FC<ResultReportProps> = ({ report, onReset }) => {
  
  const getUrgencyStyles = (level: UrgencyLevel) => {
    switch (level) {
      case UrgencyLevel.EMERGENCY:
        return {
          bg: 'bg-red-50',
          border: 'border-red-200',
          headerBg: 'bg-red-600',
          text: 'text-red-700',
          icon: <AlertTriangle className="w-12 h-12 text-white" />,
          label: 'EMERGÊNCIA IMEDIATA'
        };
      case UrgencyLevel.URGENT:
        return {
          bg: 'bg-orange-50',
          border: 'border-orange-200',
          headerBg: 'bg-orange-500',
          text: 'text-orange-700',
          icon: <Clock className="w-12 h-12 text-white" />,
          label: 'URGÊNCIA (Atendimento em 24h)'
        };
      case UrgencyLevel.NON_URGENT:
        return {
          bg: 'bg-green-50',
          border: 'border-green-200',
          headerBg: 'bg-green-600',
          text: 'text-green-700',
          icon: <CheckCircle className="w-12 h-12 text-white" />,
          label: 'NÃO URGENTE / ROTINA'
        };
    }
  };

  const styles = getUrgencyStyles(report.urgencyLevel);

  return (
    <div className="w-full max-w-4xl mx-auto space-y-8 animate-fade-in">
      
      {/* Header Banner */}
      <div className={`rounded-t-2xl overflow-hidden shadow-lg ${styles.bg} border-x border-t ${styles.border}`}>
        <div className={`${styles.headerBg} p-8 text-white flex flex-col md:flex-row items-center gap-6 text-center md:text-left`}>
          <div className="bg-white/20 p-4 rounded-full backdrop-blur-sm">
            {styles.icon}
          </div>
          <div>
            <h2 className="text-3xl font-bold tracking-tight mb-1">{styles.label}</h2>
            <p className="text-white/90 text-lg font-medium">{report.title}</p>
          </div>
        </div>

        {/* Primary Recommendation */}
        <div className="p-8 border-b border-gray-200 bg-white">
          <h3 className="text-gray-500 text-sm font-bold uppercase tracking-wide mb-2">Recomendação Principal</h3>
          <p className="text-2xl font-semibold text-gray-900 leading-relaxed">
            {report.recommendation}
          </p>
          <div className="mt-4 p-4 bg-gray-50 rounded-lg text-gray-700 border-l-4 border-gray-400 italic">
            "{report.reasoning}"
          </div>
        </div>
      </div>

      {/* Differential Diagnosis */}
      <div className="bg-white rounded-2xl shadow-md overflow-hidden border border-gray-200">
        <div className="p-6 border-b border-gray-100 bg-gray-50">
          <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <Info className="w-5 h-5 text-blue-500" />
            Diagnóstico Diferencial (Possibilidades)
          </h3>
          <p className="text-sm text-gray-500 mt-1">Baseado nos sintomas relatados, estas são condições possíveis (não definitivas).</p>
        </div>
        <div className="divide-y divide-gray-100">
          {report.differentials.map((diff, index) => (
            <div key={index} className="p-6 hover:bg-gray-50 transition-colors">
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-lg font-semibold text-gray-900">{diff.condition}</h4>
                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${
                  diff.probability.toLowerCase().includes('alta') ? 'bg-red-100 text-red-700' :
                  diff.probability.toLowerCase().includes('média') ? 'bg-yellow-100 text-yellow-700' :
                  'bg-blue-100 text-blue-700'
                }`}>
                  Probabilidade: {diff.probability}
                </span>
              </div>
              <p className="text-gray-600">{diff.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Disclaimer Footer */}
      <div className="bg-gray-800 text-gray-300 p-6 rounded-2xl text-sm leading-relaxed border border-gray-700 shadow-lg">
        <strong className="text-white block mb-2 text-base">⚠️ Termo de Isenção de Responsabilidade</strong>
        {report.disclaimer}
      </div>

      {/* Actions */}
      <div className="flex flex-col md:flex-row gap-4 justify-center pt-4">
        <button
          onClick={onReset}
          className="flex items-center justify-center gap-2 px-8 py-3 bg-white border-2 border-gray-200 rounded-full font-bold text-gray-600 hover:border-blue-500 hover:text-blue-600 transition-all shadow-sm"
        >
          <RotateCcw className="w-5 h-5" />
          Nova Triagem
        </button>
        {report.urgencyLevel === UrgencyLevel.EMERGENCY && (
          <button className="flex items-center justify-center gap-2 px-8 py-3 bg-red-600 rounded-full font-bold text-white hover:bg-red-700 transition-all shadow-lg animate-pulse">
            <Phone className="w-5 h-5" />
            Encontrar Hospital 24h
          </button>
        )}
      </div>
    </div>
  );
};

export default ResultReport;