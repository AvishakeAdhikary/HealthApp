export type AssessmentKind = 'diabetes' | 'cardiovascular' | 'mental-health' | 'nutrition';
export type RiskLevel = 'low' | 'moderate' | 'high';
export type StepId =
  'profile' | 'metrics' | 'vitals' | 'lifestyle' | 'history' | 'mind' | 'nutrition';

export interface AssessmentData {
  name: string;
  email: string;
  birthday: string;
  weight: number;
  height: number;
  gender: 'male' | 'female' | 'other';
  waistCircumference?: number;
  hipCircumference?: number;
  systolicBP: number;
  diastolicBP: number;
  heartRate: number;
  smoking: 'never' | 'former' | 'current';
  alcoholConsumption: 'none' | 'light' | 'moderate' | 'heavy';
  physicalActivity: 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active';
  sleepHours: number;
  stressLevel: number;
  dietQuality: 'poor' | 'fair' | 'good' | 'excellent';
  diabetes: boolean;
  hypertension: boolean;
  heartDisease: boolean;
  stroke: boolean;
  highCholesterol: boolean;
  familyHistory: string[];
  medications: string;
  allergies: string;
  phq2Interest: number;
  phq2Mood: number;
  gad2Nervous: number;
  gad2Worry: number;
  sleepQuality: number;
  socialSupport: number;
  fruitServings: number;
  vegetableServings: number;
  wholeGrains: number;
  proteinServings: number;
  sugaryDrinks: number;
  processedFood: number;
  waterIntake: number;
}

export const defaultAssessmentData: AssessmentData = {
  name: '',
  email: '',
  birthday: '1995-01-01',
  weight: 70,
  height: 170,
  gender: 'male',
  systolicBP: 120,
  diastolicBP: 80,
  heartRate: 72,
  smoking: 'never',
  alcoholConsumption: 'none',
  physicalActivity: 'moderate',
  sleepHours: 7.5,
  stressLevel: 4,
  dietQuality: 'good',
  diabetes: false,
  hypertension: false,
  heartDisease: false,
  stroke: false,
  highCholesterol: false,
  familyHistory: [],
  medications: '',
  allergies: '',
  phq2Interest: 0,
  phq2Mood: 0,
  gad2Nervous: 0,
  gad2Worry: 0,
  sleepQuality: 4,
  socialSupport: 4,
  fruitServings: 2,
  vegetableServings: 3,
  wholeGrains: 2,
  proteinServings: 2,
  sugaryDrinks: 0,
  processedFood: 1,
  waterIntake: 7,
};

export interface AssessmentDefinition {
  id: AssessmentKind;
  title: string;
  shortTitle: string;
  description: string;
  steps: StepId[];
  time: string;
}

export const assessmentDefinitions: AssessmentDefinition[] = [
  {
    id: 'diabetes',
    title: 'Diabetes Risk Assessment',
    shortTitle: 'Diabetes',
    description:
      'Evaluate type 2 diabetes risk from your measurements, blood pressure, lifestyle, and medical history.',
    steps: ['profile', 'metrics', 'vitals', 'lifestyle', 'history'],
    time: 'About 4 minutes',
  },
  {
    id: 'cardiovascular',
    title: 'Cardiovascular Risk Assessment',
    shortTitle: 'Heart Health',
    description: 'Review major heart disease and stroke risk factors and get practical next steps.',
    steps: ['profile', 'metrics', 'vitals', 'lifestyle', 'history'],
    time: 'About 4 minutes',
  },
  {
    id: 'mental-health',
    title: 'Mental Wellbeing Check',
    shortTitle: 'Mental Wellbeing',
    description:
      'A private PHQ-2 and GAD-2 screening for mood, anxiety, sleep, stress, and social support.',
    steps: ['profile', 'mind', 'lifestyle'],
    time: 'About 3 minutes',
  },
  {
    id: 'nutrition',
    title: 'Nutrition & Diet Quality',
    shortTitle: 'Nutrition',
    description:
      'Score your daily food and drink habits and get a personalized nutrition breakdown.',
    steps: ['profile', 'metrics', 'nutrition', 'lifestyle'],
    time: 'About 4 minutes',
  },
];

export interface ResultMetric {
  label: string;
  value: string;
  tone?: 'good' | 'warning' | 'danger' | 'neutral';
}

export interface AssessmentResult {
  kind: AssessmentKind;
  title: string;
  score: number;
  scoreLabel: string;
  riskLevel: RiskLevel;
  summary: string;
  recommendations: string[];
  metrics: ResultMetric[];
  bmi?: {
    value: number;
    category: string;
    healthyMin: number;
    healthyMax: number;
  };
}
