
export enum Category {
  EVM = 'Earned Value & Forecasting',
  Schedule = 'Schedule & PERT',
  Risk = 'Risk (EMV)',
  Estimation = 'Estimation & Reserves',
  Comms = 'Communications',
  Agile = 'Agile Metrics',
  Financial = 'Financial Metrics',
  Procurement = 'Procurement & PTA',
  Network = 'Network Diagrams'
}

export interface Formula {
  id: string;
  category: Category;
  name: string;
  formula: string;
  description: string;
  trigger: string;
  memoryTip?: string;
  context: string; // The "Why" and real-world application
  examStrategy: string; // Common traps and "How they trick you"
  exampleScenario: string; // A short practical application
}

export interface PracticeQuestion {
  id: string;
  category: Category;
  question: string;
  steps: string[];
  finalAnswer: string;
  explanation: string;
}

export interface DrillState {
  recallStarted: boolean;
  timeLeft: number;
  activeSection: 'recall' | 'solve' | 'log';
}

export interface NodeData {
  id: string;
  duration: number;
  es: number;
  ef: number;
  ls: number;
  lf: number;
  float: number;
  isCritical: boolean;
  dependencies: string[];
  x: number;
  y: number;
}
