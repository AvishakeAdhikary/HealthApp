import type {
  HealthMetrics,
  BMICalculation,
  BMICategory,
  DiabetesRiskAssessment,
  RiskLevel,
  RiskFactor,
} from '@/types';

export function calculateBMI(weightKg: number, heightCm: number): BMICalculation {
  const heightM = heightCm / 100;
  const bmi = Number((weightKg / (heightM * heightM)).toFixed(1));

  let category: BMICategory;
  if (bmi < 16) category = 'severe_thinness';
  else if (bmi < 17) category = 'moderate_thinness';
  else if (bmi < 18.5) category = 'mild_thinness';
  else if (bmi < 25) category = 'normal';
  else if (bmi < 30) category = 'overweight';
  else if (bmi < 35) category = 'obese_class_i';
  else if (bmi < 40) category = 'obese_class_ii';
  else category = 'obese_class_iii';

  const healthyMin = Number((18.5 * heightM * heightM).toFixed(1));
  const healthyMax = Number((24.9 * heightM * heightM).toFixed(1));

  return { bmi, category, healthyWeightRange: { min: healthyMin, max: healthyMax } };
}

export function getBMICategoryLabel(category: BMICategory): string {
  const labels: Record<BMICategory, string> = {
    severe_thinness: 'Severe Thinness',
    moderate_thinness: 'Moderate Thinness',
    mild_thinness: 'Mild Thinness',
    normal: 'Normal Weight',
    overweight: 'Overweight',
    obese_class_i: 'Obese Class I',
    obese_class_ii: 'Obese Class II',
    obese_class_iii: 'Obese Class III',
  };
  return labels[category];
}

export function getBMICategoryColor(category: BMICategory): string {
  const colors: Record<BMICategory, string> = {
    severe_thinness: 'text-blue-600 bg-blue-100',
    moderate_thinness: 'text-blue-600 bg-blue-100',
    mild_thinness: 'text-yellow-600 bg-yellow-100',
    normal: 'text-green-600 bg-green-100',
    overweight: 'text-orange-600 bg-orange-100',
    obese_class_i: 'text-red-600 bg-red-100',
    obese_class_ii: 'text-red-700 bg-red-200',
    obese_class_iii: 'text-red-800 bg-red-300',
  };
  return colors[category];
}

const RISK_FACTORS: Omit<RiskFactor, 'present'>[] = [
  { id: 'smoking', label: 'Smoking', weight: 2 },
  { id: 'sedentary', label: 'Sedentary Lifestyle', weight: 2 },
  { id: 'chronic_pain', label: 'Chronic Pain', weight: 1.5 },
  { id: 'high_bp', label: 'High Blood Pressure (>130 mmHg)', weight: 2.5 },
  { id: 'overweight', label: 'Overweight (BMI > 24.9)', weight: 2 },
  { id: 'obese', label: 'Obesity (BMI ≥ 30)', weight: 3 },
];

export function assessDiabetesRisk(
  metrics: HealthMetrics,
  bmiCalculation: BMICalculation
): DiabetesRiskAssessment {
  const factors: RiskFactor[] = RISK_FACTORS.map((f) => ({ ...f, present: false }));

  const riskMap = new Map<string, boolean>();

  if (metrics.smoke === 'yes') riskMap.set('smoking', true);
  if (metrics.lazy === 'yes') riskMap.set('sedentary', true);
  if (metrics.pain === 'yes') riskMap.set('chronic_pain', true);
  if (metrics.systolicBP > 130) riskMap.set('high_bp', true);

  if (bmiCalculation.bmi > 24.9) riskMap.set('overweight', true);
  if (bmiCalculation.bmi >= 30) riskMap.set('obese', true);

  factors.forEach((f) => {
    f.present = riskMap.get(f.id) ?? false;
  });

  const totalWeight = factors.reduce((sum, f) => sum + (f.present ? f.weight : 0), 0);
  const maxWeight = factors.reduce((sum, f) => sum + f.weight, 0);
  const riskScore = totalWeight / maxWeight;

  let riskLevel: RiskLevel;
  let recommendation: string;
  let shouldConsultDoctor: boolean;

  if (riskScore < 0.3) {
    riskLevel = 'low';
    recommendation =
      'You have a low risk of diabetes. Maintain a healthy lifestyle with regular exercise and balanced nutrition.';
    shouldConsultDoctor = false;
  } else if (riskScore < 0.6) {
    riskLevel = 'moderate';
    recommendation =
      'You have a moderate risk of diabetes. Consider consulting a healthcare provider for personalized advice and screening.';
    shouldConsultDoctor = true;
  } else {
    riskLevel = 'high';
    recommendation =
      'You have a high risk of diabetes. Please consult a doctor for proper evaluation and guidance as soon as possible.';
    shouldConsultDoctor = true;
  }

  return { riskLevel, factors, recommendation, shouldConsultDoctor };
}

export function getRiskLevelColor(level: RiskLevel): string {
  const colors: Record<RiskLevel, string> = {
    low: 'text-green-600 bg-green-100',
    moderate: 'text-yellow-600 bg-yellow-100',
    high: 'text-red-600 bg-red-100',
  };
  return colors[level];
}

export function getRiskLevelLabel(level: RiskLevel): string {
  const labels: Record<RiskLevel, string> = {
    low: 'Low Risk',
    moderate: 'Moderate Risk',
    high: 'High Risk',
  };
  return labels[level];
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}

export function calculateAge(birthday: Date): number {
  const today = new Date();
  let age = today.getFullYear() - birthday.getFullYear();
  const monthDiff = today.getMonth() - birthday.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthday.getDate())) {
    age--;
  }
  return age;
}
