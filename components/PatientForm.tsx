import React, { useState } from 'react';
import { PatientData, Species } from '../types';
import { Cat, Dog, ArrowRight, AlertCircle } from 'lucide-react';

interface PatientFormProps {
  onSubmit: (data: PatientData) => void;
  isLoading: boolean;
}

const PatientForm: React.FC<PatientFormProps> = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = useState<PatientData>({
    species: Species.DOG,
    breed: '',
    age: '',
    weight: '',
    symptoms: '',
    duration: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSpeciesSelect = (species: Species) => {
    setFormData(prev => ({ ...prev, species }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="w-full max-w-2xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
      <div className="bg-blue-600 p-6 text-white">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          Dados do Paciente
        </h2>
        <p className="text-blue-100 opacity-90">Preencha com o máximo de detalhes possível para uma análise precisa.</p>
      </div>

      <form onSubmit={handleSubmit} className="p-8 space-y-6">
        
        {/* Species Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">Espécie</label>
          <div className="grid grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() => handleSpeciesSelect(Species.DOG)}
              className={`flex items-center justify-center gap-3 p-4 rounded-xl border-2 transition-all ${
                formData.species === Species.DOG
                  ? 'border-blue-500 bg-blue-50 text-blue-700'
                  : 'border-gray-200 hover:border-blue-200 text-gray-600'
              }`}
            >
              <Dog className="w-6 h-6" />
              <span className="font-semibold">Cão</span>
            </button>
            <button
              type="button"
              onClick={() => handleSpeciesSelect(Species.CAT)}
              className={`flex items-center justify-center gap-3 p-4 rounded-xl border-2 transition-all ${
                formData.species === Species.CAT
                  ? 'border-teal-500 bg-teal-50 text-teal-700'
                  : 'border-gray-200 hover:border-teal-200 text-gray-600'
              }`}
            >
              <Cat className="w-6 h-6" />
              <span className="font-semibold">Gato</span>
            </button>
          </div>
        </div>

        {/* Basic Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Raça (ou SRD)</label>
            <input
              type="text"
              name="breed"
              required
              placeholder="Ex: Labrador, Siamês..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
              value={formData.breed}
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Idade</label>
            <input
              type="text"
              name="age"
              required
              placeholder="Ex: 5 anos, 3 meses..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
              value={formData.age}
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Peso Estimado (kg)</label>
            <input
              type="number"
              name="weight"
              required
              step="0.1"
              placeholder="Ex: 12.5"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
              value={formData.weight}
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Duração dos Sintomas</label>
            <input
              type="text"
              name="duration"
              required
              placeholder="Ex: Desde ontem à noite..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
              value={formData.duration}
              onChange={handleChange}
            />
          </div>
        </div>

        {/* Main Symptoms */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Descrição dos Sintomas
            <span className="text-gray-400 font-normal ml-2">(Seja detalhado)</span>
          </label>
          <textarea
            name="symptoms"
            required
            rows={4}
            placeholder="Ex: Vômito amarelo 3 vezes hoje, não quer comer, gengiva pálida, respiração ofegante..."
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none"
            value={formData.symptoms}
            onChange={handleChange}
          />
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 flex gap-3 text-amber-800 text-sm">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          <p>
            Se o animal estiver inconsciente, convulsionando agora ou sangrando muito, não use este formulário. Vá ao veterinário imediatamente.
          </p>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className={`w-full py-4 rounded-xl text-white font-bold text-lg flex items-center justify-center gap-2 transition-all ${
            isLoading
              ? 'bg-gray-400 cursor-not-allowed'
              : 'bg-blue-600 hover:bg-blue-700 hover:shadow-lg'
          }`}
        >
          {isLoading ? (
            <>
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Analisando com IA...
            </>
          ) : (
            <>
              Gerar Relatório de Triagem
              <ArrowRight className="w-5 h-5" />
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default PatientForm;