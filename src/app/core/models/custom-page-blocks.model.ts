import {
  CaseOverviewContent,
  ComparisonBenchmarkContent,
  MethodologyNoteContent,
  ScenariosMatrixContent,
  SimulationsGridContent,
} from './analytics-case-study-blocks.model';
import { DocsSidebarNavContent } from './navigation';

export interface CustomPageConfig {
  productId?: string;
  code: string;
  status: string;
  meta: PageMetaDTO;
  blocks: CustomPageBlock[];
}

export interface PageMetaDTO {
  title: string;
  description: string | null;
}

export type CustomPageBlock =
| { type: 'hero-split'; content: HeroSplitContent; loggedUserId?: string }
| { type: 'string-items'; content: StringItemsContent; loggedUserId?: string }
| { type: 'pain-points'; content: PainPointsContent; loggedUserId?: string }
| { type: 'contact-vide-mundus'; content: ContactVideMundusContent; loggedUserId?: string }
| { type: 'features-grid'; content: FeaturesGridContent; loggedUserId?: string }
| { type: 'link-features-grid'; content: LinkFeaturesGridContent; loggedUserId?: string }
| { type: 'double-block'; content: DoubleBlockContent; loggedUserId?: string }
| { type: 'treeview'; content: TreeviewContent; loggedUserId?: string }
| { type: 'animated-flow'; content: AnimatedFlowContent; loggedUserId?: string }
| { type: 'lets-talk'; content: LetsTalkContent }  
| { type: 'business-pricing'; content: BusinessPricingContent; loggedUserId?: string }

| { type: 'applied-experience'; content: AppliedExperienceContent } 
| { type: 'complex-problems'; content: ComplexProblemsContent }
| { type: 'trajectory'; content: TrajectoryContent }

| { type: 'word-cloud'; content: WordCloudContent; loggedUserId?: string }

| { type: 'docs-faq'; content: DocsFaqContent; loggedUserId?: string }

// analytics case study specific blocks
| { type: 'docs-sidebar-nav'; content: DocsSidebarNavContent; loggedUserId?: string }
| { type: 'case-overview'; content: CaseOverviewContent; loggedUserId?: string }
| { type: 'comparison-benchmark'; content: ComparisonBenchmarkContent; loggedUserId?: string }
| { type: 'scenarios-matrix'; content: ScenariosMatrixContent; loggedUserId?: string }
| { type: 'simulations-grid'; content: SimulationsGridContent; loggedUserId?: string }
| { type: 'methodology-note'; content: MethodologyNoteContent; loggedUserId?: string };


export type PageBlockType = CustomPageBlock['type'];


// TIPOS DE CONTEÚDO PARA BLOCOS DE PÁGINAS PERSONALIZADOS (GENÉRICOS):
export interface HeroSplitContent {
  badge: string;
  headline: string;
  subheadline: string;
  primaryCta: string;
  secondaryCta: string;
  pillars?: Array<{
    question: string;
    answer: string;
  }>;  
  metrics?: Array<{ 
    label: string; 
    value: string 
  }>;
}

export interface StringItemsContent {
  title: string;
  items: string[];
  fullWidthImage?: string;
  imageTreatment?: {
    grayscale?: boolean;
    highContrast?: boolean;
    darkOverlay?: boolean;
    showCaption?: boolean;
  };
}

export interface PainPointsContent {
  title: string;
  subtitle?: string | null;
  points: string[];
}

export interface ContactVideMundusContent {
  emailToContact: string;
  title: string;
  subtitle?: string | null;
  description?: string | null;
  cityStateCountry: string;
}

export interface FeaturesGridContent {
  title: string;
  subtitle?: string | null;
  description?: string | null;
  features: Array<{ 
    title: string; 
    text: string ;
    icon?: string; 
    image?: string;
    tag?: string;
  }>;
}

export interface LinkFeaturesGridContent {
  title: string;
  subtitle?: string | null;
  description?: string | null;
  backgroundColorForFeatures?: string | null;
  features: Array<{ 
    title: string;
    titleColor?: string | null;
    link: string;
    text: string ;
    icon?: string; 
    image?: string;
    tag?: string;
  }>;
}

export interface DoubleBlockContent {
  title: string;
  leftSubtitle?: string | null;
  rightSubtitle?: string | null;
  leftList: Array<{ 
    title: string; 
    text: string 
  }>;
  rightList : Array<{ 
    title: string; 
    text: string 
  }>;
  flowDiagram?: Array<{
    step: string;
    actor: string;
    action: string;
    detail?: string;
  }>;
  responsibilityMatrix?: {
    columns: [string, string, string];
    rows: Array<{
      feature: string;
      clientRole: string;
      guardRole: string;
    }>;
  };
}

export interface AnimatedFlowNode {
  label: string;
  icon?: string;
}

export interface AnimatedFlowContent {
  title: string;
  subtitle?: string | null;
  description?: string | null;
  theme?: 'linear-dark' | string;
  nodes: Array<string | AnimatedFlowNode>;
}

export interface TreeviewContent {
  title: string;
  subtitle?: string | null;
  description?: string | null;
  nodes: Array<{ 
    code: string;
    name: string;
    description?: string | null;
    level: number;
    parent?: string | null;
    image?: string;
  }>; // 🎯 Dados que desenham o gráfico de barras
}

export interface BusinessPricingContent {
  title: string;
  plans: Array<{ 
    name: string; 
    target: string; 
    benefit: string 
  }>;
}

export interface LetsTalkContent {
  title: string;
  subtitle: string | null;
  description?: string | null;
  address?: string;
  phone?: string;
  contactEmail: string;
}


// TIPOS DE CONTEÚDO PARA BLOCOS DE PÁGINAS ESPECÍFICOS PARA VIDE-MUNDUS-HOME:
export interface AppliedExperienceContent {
  title: string;
  subtitle?: string | null;
  description?: string | null;
  specialties: Array<{ 
    title: string; 
    text: string 
  }>;
  metrics: Array<{ 
    label: string; 
    percentage: number 
  }>; // 🎯 Dados que desenham o gráfico de barras
}

export interface ComplexProblemsContent {
  title: string;
  subtitle?: string | null;
  description?: string | null;
  steps: Array<{ 
    id: string; 
    name: string; 
    description: string | null;
    language?: string;
    codeSnippet?: string;
  }>;
}

export interface TrajectoryContent {
  title: string;
  subtitle: string | null;
  description: string | null;
  partners: Array<{
    name: string;
    description: string | null;
    image: string;
    backgroundColor?: string | null;
    color?: string | null;
    link?: string;
  }>;
}

export interface WordCloudTerm {
  text: string;
  x: number;
  y: number;
  tier: 'hero' | 'major' | 'medium' | 'minor' | 'micro';
  vertical?: boolean;
  accent?: boolean;
  dur: number;
  delay: number;
  dx: number;
  dy: number;
}

export interface WordCloudContent {
  title: string;
  subtitle?: string | null;
  theme?: string;
  words: WordCloudTerm[];
}


// TIPOS DE CONTEÚDO PARA BLOCOS DE PÁGINAS ESPECÍFICOS PARA MUNDUS-SECURITY-DOCS:
export interface DocsFaqContent {
  title: string;
  subtitle?: string | null;
  items: Array<{
    category: string;
    question: string;
    answer: string;
  }>;
}