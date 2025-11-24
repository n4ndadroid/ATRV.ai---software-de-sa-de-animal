export enum Species {
  DOG = 'Cão',
  CAT = 'Gato'
}

export enum UrgencyLevel {
  EMERGENCY = 'EMERGENCY', // Vermelho: Imediato
  URGENT = 'URGENT',       // Laranja: 24h
  NON_URGENT = 'NON_URGENT' // Verde: Rotina/Acompanhamento
}

export interface PatientData {
  species: Species;
  breed: string;
  age: string;
  weight: string;
  symptoms: string;
  duration: string;
}

export interface DifferentialDiagnosis {
  condition: string;
  probability: string; // Alta, Média, Baixa
  description: string;
}

export interface TriageReport {
  urgencyLevel: UrgencyLevel;
  title: string;
  recommendation: string;
  reasoning: string;
  differentials: DifferentialDiagnosis[];
  disclaimer: string;
}