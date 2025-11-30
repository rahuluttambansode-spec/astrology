export interface UserData {
  name: string;
  dob: string;
  birthTime: string;
  birthPlace: string;
  gender: 'Male' | 'Female' | 'Other';
  currentWork: 'Student' | 'Job' | 'Business' | 'Homemaker' | 'Other';
  relationshipStatus: 'Single' | 'Married' | 'In a Relationship' | 'Divorced';
  question: string;
}

export interface PredictionScores {
  career: number;
  wealth: number;
  love: number;
  health: number;
  spiritual: number;
}

export interface PredictionData {
  personality: string;
  career: string;
  finance: string;
  love: string;
  family: string;
  health: string;
  timeline: {
    months3: string;
    year1: string;
    years5: string;
  };
  advice: string[];
  scores: PredictionScores;
}

export enum AppState {
  INPUT,
  PAYMENT,
  LOADING,
  RESULT,
  ERROR
}

export type PlanType = 'free' | 'premium' | 'ultimate';