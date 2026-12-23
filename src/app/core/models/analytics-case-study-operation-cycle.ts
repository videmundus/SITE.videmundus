export interface SimulationRound {
  round: string;
  title: string;
  activeConstraints: string;
  optimalMix: string;
  decisionInsight: string;
  areaUsedHa: number;
  budgetUsed: string;
}

export interface SensitivityFaq {
  category: string;
  question: string;
  answer: string;
}

export interface OperationalCycleStep {
  step: string;
  title: string;
  detail: string;
  description: string;
}