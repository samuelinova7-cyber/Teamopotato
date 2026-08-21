export interface QuizOption {
  text: string;
  correct: boolean;
  feedback?: string;
  fugitive?: boolean;
  final?: boolean;
}

export interface QuizStep {
  title: string;
  category: string;
  question: string;
  options: QuizOption[];
  icon?: string;
}

export interface DateChoice {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  badge: string;
  description: string;
  highlights: string[];
}
