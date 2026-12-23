export type ScenarioFilterType = 
    'all' | 
    'sequeiro' | 
    'irrigado' | 
    'top';

export interface CaseKpiItem {
  label: string;
  value: string;
}
export interface CaseOverviewContent {
  badge: string;
  title: string;
  lead: string;
  kpis: CaseKpiItem[];
}

export interface ComparisonColumn {
  label: string;
  value: string;
}
export interface ComparisonFlowItem {
  title: string;
  description: string;
}
export interface ComparisonColumn {
  dotType: 'human' | 'machine';
  headerTitle: string;
  items: ComparisonFlowItem[];
}
export interface CostBreakdownItem {
  label: string;
  share: number;
  note: string;
}
export interface ComparisonBenchmarkContent {
  badge: string;
  title: string;
  leadHtml: string;
  columns: ComparisonColumn[];
  benchmarkTitle: string;
  benchmarkTag: string;
  costBreakdown: CostBreakdownItem[];
}

export interface ProductiveScenario {
  id: string;
  code: string;
  irrigation: string;
  soilPrep: 'Plantio Direto (SPD)' | 'Preparo Convencional (SCPS)';
  cultivar: 'Convencional' | 'Transgênica';
  seedRateKgHa: number;
  productivityScHa: number;
  totalCostHa: number;
  grossRevenueHa: number;
  netProfitHa: number;
  tag?: string;
}


export interface ScenariosMatrixContent {
  badge: string;
  title: string;
  leadHtml: string;
  scenarios: ProductiveScenario[];
}

export interface SimulationsGridContent {
  badge: string;
  title: string;
  lead: string;
  simulations: Array<{
    round: string;
    title: string;
    activeConstraints: string;
    optimalMix: string;
    decisionInsight: string;
    areaUsedHa: number;
    budgetUsed: string;
  }>;
}

export interface MethodologyPremiseItem {
  label: string;
  description: string;
}

export interface BibliographySource {
  label: string;
  description: string;
  citation: string;
  linkLabel: string;
  url: string;
}

export interface MethodologyNoteContent {
  badge: string;
  title: string;
  lead: string;
  premises: MethodologyPremiseItem[];
  disclaimer: string;
  bibliographySource?: BibliographySource;
}
