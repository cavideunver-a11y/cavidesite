export type GradeLevel = 5 | 6;

export type UserRole = 'teacher' | 'student';

export interface PortalUser {
  username: string;
  password: string;
  displayName: string;
  role: UserRole;
  classLabel?: string;
}

export type InteractiveWidgetType =
  | 'hardware-explorer'
  | 'password-meter'
  | 'search-operators'
  | 'pixel-canvas'
  | 'flowchart-stepper'
  | 'network-packet'
  | 'phishing-inspector'
  | 'spreadsheet-lab'
  | 'cc-license-builder'
  | 'coordinate-stage';

export interface LessonSection {
  title: string;
  summary: string;
  points: string[];
  keyTerms: { term: string; definition: string }[];
  exampleNote?: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface LessonUnit {
  id: string;
  grade: GradeLevel;
  unitNumber: number;
  title: string;
  subtitle: string;
  duration: string;
  accentTheme: 'cobalt' | 'emerald' | 'indigo' | 'amber' | 'teal';
  imageKey?: 'hardware' | 'coding' | 'cyber' | 'classroom';
  objectives: string[];
  sections: LessonSection[];
  valuesNote: string;
  widgetType: InteractiveWidgetType;
  widgetTitle: string;
  widgetDescription: string;
  quiz: QuizQuestion[];
}

export interface MebPlatformLink {
  id: string;
  name: string;
  shortTitle: string;
  description: string;
  url: string;
  category: string;
  accentColor: 'blue' | 'emerald' | 'indigo' | 'amber' | 'teal' | 'rose';
}

export type GameId = 'hardware-hunter' | 'algorithm-maze' | 'cyber-shield' | 'quiz-duel';

export interface GameHighScores {
  'hardware-hunter': number;
  'algorithm-maze': number;
  'cyber-shield': number;
  'quiz-duel': number;
}
