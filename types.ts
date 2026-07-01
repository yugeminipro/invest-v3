export enum Role {
  USER = 'user',
  MODEL = 'model',
}

export interface Message {
  role: Role;
  text: string;
  timestamp?: number;
}

export interface UserProfile {
  riskTolerance: 'conservative' | 'moderate' | 'aggressive';
  investmentStyle: 'value' | 'growth' | 'index' | 'quant';
  capitalSize: string;
  experienceYears: number;
  currentTitle?: string;
}

export interface CaseFinancialData {
  year: string;
  revenue: number;
  revenueGrowth: number;
  netIncome: number;
  netIncomeGrowth: number;
  operatingCashFlow: number;
  roe: number;
  grossMargin: number;
  debtToEquity: number;
}

export interface QuestionOption {
  id: string;
  text: string;
  isCorrect: boolean;
  explanation: string;
  trait?: string;
}

export interface Question {
  id: string;
  text: string;
  options: QuestionOption[];
}

export interface CaseStudy {
  id: string;
  title: string;
  subtitle: string;
  difficulty: number;
  industry: string;
  description: string;
  clues: string[];
  financials: CaseFinancialData[];
  realIdentity: string;
  outcome: string;
  keyLesson: string;
  questions: Question[];
}

export interface CourseChapter {
  id: string;
  title: string;
  sections: CourseSection[];
}

export interface CourseSection {
  id: string;
  title: string;
  content: string;
  quiz: QuizQuestion[];
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface LibraryDoc {
  id: string;
  title: string;
  author: string;
  summary: string;
  category: string;
  difficulty?: string;
  keyTakeaways?: string[];
  quotes?: string[];
  aiSummary?: string;
  practicalAdvice?: string;
}

export type AppTab = 'home' | 'basics' | 'course' | 'case' | 'workbench' | 'library' | 'mentor';

export const DEFAULT_USER_PROFILE: UserProfile = {
  riskTolerance: 'moderate',
  investmentStyle: 'value',
  capitalSize: '10w-50w',
  experienceYears: 1,
  currentTitle: '初级合伙人',
};
