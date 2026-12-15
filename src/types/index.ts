export type Gender = 'male' | 'female' | 'other';
export type YesNo = 'yes' | 'no';

export interface PersonalInfo {
  name: string;
  email: string;
  heartRate: number;
  birthday: Date;
}

export interface PersonalInfoFormInput {
  name: string;
  email: string;
  heartRate: number;
  birthday: string;
}

export interface HealthMetrics {
  weight: number;
  height: number;
  gender: Gender;
  smoke: YesNo;
  lazy: YesNo;
  pain: YesNo;
  systolicBP: number;
}

export interface HealthProfile extends PersonalInfo, HealthMetrics {}

export interface BMICalculation {
  bmi: number;
  category: BMICategory;
  healthyWeightRange: { min: number; max: number };
}

export type BMICategory =
  | 'severe_thinness'
  | 'moderate_thinness'
  | 'mild_thinness'
  | 'normal'
  | 'overweight'
  | 'obese_class_i'
  | 'obese_class_ii'
  | 'obese_class_iii';

export interface DiabetesRiskAssessment {
  riskLevel: RiskLevel;
  factors: RiskFactor[];
  recommendation: string;
  shouldConsultDoctor: boolean;
}

export type RiskLevel = 'low' | 'moderate' | 'high';

export interface RiskFactor {
  id: string;
  label: string;
  present: boolean;
  weight: number;
}

export interface FormErrors {
  personalInfo?: Partial<Record<keyof PersonalInfoFormInput, string>>;
  healthMetrics?: Partial<Record<keyof HealthMetrics, string>>;
}

export interface AppState {
  personalInfo: PersonalInfo | null;
  healthMetrics: HealthMetrics | null;
  bmiCalculation: BMICalculation | null;
  diabetesRisk: DiabetesRiskAssessment | null;
  isLoggedIn: boolean;
  currentStep: number;
  errors: FormErrors;
}

export type AppAction =
  | { type: 'SET_PERSONAL_INFO'; payload: PersonalInfo }
  | { type: 'SET_HEALTH_METRICS'; payload: HealthMetrics }
  | { type: 'SET_BMI_CALCULATION'; payload: BMICalculation }
  | { type: 'SET_DIABETES_RISK'; payload: DiabetesRiskAssessment }
  | { type: 'LOGIN' }
  | { type: 'LOGOUT' }
  | { type: 'SET_STEP'; payload: number }
  | { type: 'SET_ERRORS'; payload: FormErrors }
  | { type: 'CLEAR_ERRORS' }
  | { type: 'RESET' };
