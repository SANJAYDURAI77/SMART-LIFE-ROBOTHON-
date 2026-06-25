
export interface Task {
  id: string;
  label: string;
  completed: boolean;
  time: string;
}

export interface Recipe {
  name: string;
  ingredients: string[];
  steps: string[];
  chefNote: string;
}

export enum ThemeColors {
  SUCCESS = '#2dd4bf', // Teal 400
  AI_ACTIVE = '#fbbf24', // Amber 400
  SMART = '#22d3ee', // Cyan 400
}
