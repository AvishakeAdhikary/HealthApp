import type { AssessmentData, AssessmentResult, StepId } from '@/types/assessment';
import { calculateBMI, assessDiabetesRisk } from '@/utils/calculations';
import type { HealthMetrics } from '@/types';

export function getStepErrors(step: StepId, data: AssessmentData): Record<string, string> {
  const errors: Record<string, string> = {};

  if (step === 'profile') {
    if (data.name.trim().length < 2) errors.name = 'Enter your full name (at least 2 characters).';
    if (!/^\S+@\S+\.\S+$/.test(data.email)) errors.email = 'Enter a valid email address.';
    const birthday = new Date(data.birthday);
    if (!data.birthday || Number.isNaN(birthday.getTime())) {
      errors.birthday = 'Select a valid date of birth.';
    } else {
      const age = getAge(data.birthday);
      if (birthday > new Date()) errors.birthday = 'Date of birth cannot be in the future.';
      else if (age < 13 || age > 120) errors.birthday = 'Age must be between 13 and 120 years.';
    }
  }

  if (step === 'metrics') {
    if (data.weight < 30 || data.weight > 300)
      errors.weight = 'Weight must be between 30 and 300 kg.';
    if (data.height < 100 || data.height > 250)
      errors.height = 'Height must be between 100 and 250 cm.';
    if (!data.gender) errors.gender = 'Select a gender.';
  }

  if (step === 'vitals') {
    if (data.systolicBP < 60 || data.systolicBP > 250)
      errors.systolicBP = 'Systolic BP must be between 60 and 250 mmHg.';
    if (data.diastolicBP < 30 || data.diastolicBP > 150)
      errors.diastolicBP = 'Diastolic BP must be between 30 and 150 mmHg.';
    if (data.heartRate < 30 || data.heartRate > 220)
      errors.heartRate = 'Heart rate must be between 30 and 220 bpm.';
  }

  if (step === 'lifestyle') {
    if (data.sleepHours < 0 || data.sleepHours > 24)
      errors.sleepHours = 'Sleep hours must be between 0 and 24.';
    if (data.stressLevel < 1 || data.stressLevel > 10)
      errors.stressLevel = 'Stress level must be between 1 and 10.';
  }

  return errors;
}

export function getAge(birthday: string): number {
  const date = new Date(birthday);
  const today = new Date();
  let age = today.getFullYear() - date.getFullYear();
  if (
    today.getMonth() < date.getMonth() ||
    (today.getMonth() === date.getMonth() && today.getDate() < date.getDate())
  ) {
    age -= 1;
  }
  return age;
}

function riskFromScore(score: number): 'low' | 'moderate' | 'high' {
  if (score < 30) return 'low';
  if (score < 60) return 'moderate';
  return 'high';
}

function bmiResult(data: AssessmentData) {
  const bmi = calculateBMI(data.weight, data.height);
  return {
    value: bmi.bmi,
    category: bmi.category.replaceAll('_', ' ').replace(/\b\w/g, (letter) => letter.toUpperCase()),
    healthyMin: bmi.healthyWeightRange.min,
    healthyMax: bmi.healthyWeightRange.max,
  };
}

export function calculateAssessmentResult(
  kind: AssessmentResult['kind'],
  data: AssessmentData
): AssessmentResult {
  switch (kind) {
    case 'diabetes':
      return calculateDiabetes(data);
    case 'cardiovascular':
      return calculateCardiovascular(data);
    case 'mental-health':
      return calculateMentalHealth(data);
    case 'nutrition':
      return calculateNutrition(data);
  }
}

function calculateDiabetes(data: AssessmentData): AssessmentResult {
  const metrics: HealthMetrics = {
    weight: data.weight,
    height: data.height,
    gender: data.gender,
    smoke: data.smoking === 'current' ? 'yes' : 'no',
    lazy: data.physicalActivity === 'sedentary' ? 'yes' : 'no',
    pain: data.stressLevel >= 8 ? 'yes' : 'no',
    systolicBP: data.systolicBP,
  };
  const assessment = assessDiabetesRisk(metrics, calculateBMI(data.weight, data.height));
  const presentFactors = assessment.factors.filter((factor) => factor.present);
  const score = Math.round(
    (presentFactors.reduce((sum, factor) => sum + factor.weight, 0) /
      assessment.factors.reduce((sum, factor) => sum + factor.weight, 0)) *
      100
  );

  return {
    kind: 'diabetes',
    title: 'Diabetes Risk Assessment',
    score,
    scoreLabel: `${score}% weighted risk`,
    riskLevel: assessment.riskLevel,
    summary: assessment.recommendation,
    recommendations: [
      assessment.shouldConsultDoctor
        ? 'Discuss these risk factors with a qualified healthcare professional.'
        : 'Keep up regular activity, balanced meals, and routine health checks.',
      data.systolicBP > 130
        ? 'Monitor your blood pressure regularly and aim for a clinically healthy range.'
        : 'Your current systolic blood pressure is within the usual target range.',
    ],
    metrics: [
      {
        label: 'BMI',
        value: `${calculateBMI(data.weight, data.height).bmi} kg/m²`,
        tone: calculateBMI(data.weight, data.height).category === 'normal' ? 'good' : 'warning',
      },
      {
        label: 'Blood pressure',
        value: `${data.systolicBP}/${data.diastolicBP} mmHg`,
        tone: data.systolicBP > 130 ? 'danger' : 'good',
      },
      {
        label: 'Smoking',
        value:
          data.smoking === 'current'
            ? 'Current smoker'
            : data.smoking === 'former'
              ? 'Former smoker'
              : 'Never smoked',
        tone: data.smoking === 'current' ? 'danger' : 'good',
      },
      {
        label: 'Activity',
        value: data.physicalActivity.replaceAll('_', ' '),
        tone: data.physicalActivity === 'sedentary' ? 'warning' : 'good',
      },
    ],
    bmi: bmiResult(data),
  };
}

function calculateCardiovascular(data: AssessmentData): AssessmentResult {
  let score = 0;
  if (data.systolicBP >= 140 || data.hypertension) score += 22;
  else if (data.systolicBP >= 130) score += 10;
  if (data.heartDisease) score += 25;
  if (data.stroke) score += 20;
  if (data.diabetes) score += 15;
  if (data.highCholesterol) score += 12;
  if (data.smoking === 'current') score += 14;
  if (data.physicalActivity === 'sedentary') score += 10;
  if (calculateBMI(data.weight, data.height).bmi >= 30) score += 12;
  if (getAge(data.birthday) >= 55) score += 10;
  score = Math.min(100, score);
  const riskLevel = riskFromScore(score);

  return {
    kind: 'cardiovascular',
    title: 'Cardiovascular Risk Assessment',
    score,
    scoreLabel: `${score}/100 risk points`,
    riskLevel,
    summary:
      riskLevel === 'low'
        ? 'Your responses show fewer major cardiovascular risk factors. Continue heart-healthy habits.'
        : riskLevel === 'moderate'
          ? 'Some cardiovascular risk factors are present. A clinician can help you prioritize prevention.'
          : 'Several significant cardiovascular risk factors are present. Please arrange a medical review.',
    recommendations: [
      'Aim for at least 150 minutes of moderate aerobic activity per week, if medically safe.',
      data.systolicBP >= 130
        ? 'Track blood pressure at home and discuss elevated readings with your doctor.'
        : 'Continue a balanced diet, regular activity, and routine blood pressure checks.',
      data.smoking === 'current'
        ? 'Stopping smoking is one of the highest-impact steps for heart health.'
        : 'Avoid tobacco and limit alcohol to reduce long-term cardiovascular strain.',
    ],
    metrics: [
      {
        label: 'Blood pressure',
        value: `${data.systolicBP}/${data.diastolicBP} mmHg`,
        tone: data.systolicBP >= 140 ? 'danger' : data.systolicBP >= 130 ? 'warning' : 'good',
      },
      {
        label: 'Heart disease',
        value: data.heartDisease ? 'Reported' : 'Not reported',
        tone: data.heartDisease ? 'danger' : 'good',
      },
      {
        label: 'Diabetes',
        value: data.diabetes ? 'Reported' : 'Not reported',
        tone: data.diabetes ? 'warning' : 'good',
      },
      {
        label: 'Smoking',
        value: data.smoking === 'current' ? 'Current smoker' : 'Not current',
        tone: data.smoking === 'current' ? 'danger' : 'good',
      },
    ],
    bmi: bmiResult(data),
  };
}

function calculateMentalHealth(data: AssessmentData): AssessmentResult {
  const phqScore = data.phq2Interest + data.phq2Mood;
  const gadScore = data.gad2Nervous + data.gad2Worry;
  let score = Math.round(((phqScore + gadScore) / 12) * 60);
  if (data.stressLevel >= 7) score += 15;
  if (data.sleepQuality <= 2) score += 15;
  if (data.socialSupport <= 2) score += 10;
  score = Math.min(100, score);
  const riskLevel = riskFromScore(score);

  return {
    kind: 'mental-health',
    title: 'Mental Wellbeing Check',
    score,
    scoreLabel: `${score}/100 wellbeing strain`,
    riskLevel,
    summary:
      riskLevel === 'low'
        ? 'Your screening responses do not suggest elevated distress right now. Keep protecting your routines and support network.'
        : riskLevel === 'moderate'
          ? 'Some responses suggest increased emotional strain. Consider checking in with a mental health professional.'
          : 'Your responses suggest significant emotional strain. Please consider speaking with a mental health professional soon.',
    recommendations: [
      phqScore >= 3
        ? 'Your PHQ-2 responses suggest further depression screening may be helpful.'
        : 'Your PHQ-2 score is below the usual threshold for further depression screening.',
      gadScore >= 3
        ? 'Your GAD-2 responses suggest further anxiety screening may be helpful.'
        : 'Your GAD-2 score is below the usual threshold for further anxiety screening.',
      'Prioritize consistent sleep, regular meals, movement, and contact with people you trust. If you feel unsafe, seek immediate local support.',
    ],
    metrics: [
      {
        label: 'PHQ-2 mood screen',
        value: `${phqScore}/6`,
        tone: phqScore >= 3 ? 'warning' : 'good',
      },
      {
        label: 'GAD-2 anxiety screen',
        value: `${gadScore}/6`,
        tone: gadScore >= 3 ? 'warning' : 'good',
      },
      {
        label: 'Stress level',
        value: `${data.stressLevel}/10`,
        tone: data.stressLevel >= 7 ? 'warning' : 'good',
      },
      {
        label: 'Social support',
        value: `${data.socialSupport}/5`,
        tone: data.socialSupport <= 2 ? 'warning' : 'good',
      },
    ],
  };
}

function calculateNutrition(data: AssessmentData): AssessmentResult {
  let score = 0;
  score += Math.min(data.fruitServings / 2, 1) * 12;
  score += Math.min(data.vegetableServings / 4, 1) * 18;
  score += Math.min(data.wholeGrains / 3, 1) * 12;
  score += Math.min(data.proteinServings / 3, 1) * 12;
  score += Math.min(data.waterIntake / 8, 1) * 10;
  score +=
    data.dietQuality === 'excellent'
      ? 20
      : data.dietQuality === 'good'
        ? 14
        : data.dietQuality === 'fair'
          ? 7
          : 0;
  score -= Math.min(data.sugaryDrinks * 3, 12);
  score -= Math.min(data.processedFood * 4, 24);
  score = Math.max(0, Math.min(100, Math.round(score)));
  const riskLevel = score >= 75 ? 'low' : score >= 50 ? 'moderate' : 'high';

  return {
    kind: 'nutrition',
    title: 'Nutrition & Diet Quality',
    score,
    scoreLabel: `${score}/100 diet score`,
    riskLevel,
    summary:
      riskLevel === 'low'
        ? 'Your reported habits show a strong dietary foundation. Keep focusing on variety and consistency.'
        : riskLevel === 'moderate'
          ? 'Your diet has a useful foundation with a few clear opportunities for improvement.'
          : 'Your reported diet has several opportunities to improve energy, heart health, and long-term wellbeing.',
    recommendations: [
      data.vegetableServings < 4
        ? 'Add another serving of vegetables to a meal you already eat each day.'
        : 'Keep up the strong vegetable intake and vary colors across the week.',
      data.sugaryDrinks > 0
        ? 'Replace one sugary drink per day with water or an unsweetened option.'
        : 'Continue choosing water and unsweetened drinks most of the time.',
      data.processedFood > 2
        ? 'Swap one processed meal or snack for a simple whole-food alternative.'
        : 'Build meals around vegetables, whole grains, lean proteins, fruit, and healthy fats.',
    ],
    metrics: [
      {
        label: 'Vegetables',
        value: `${data.vegetableServings} servings/day`,
        tone: data.vegetableServings >= 4 ? 'good' : 'warning',
      },
      {
        label: 'Fruit',
        value: `${data.fruitServings} servings/day`,
        tone: data.fruitServings >= 2 ? 'good' : 'warning',
      },
      {
        label: 'Sugary drinks',
        value: `${data.sugaryDrinks}/day`,
        tone: data.sugaryDrinks > 0 ? 'warning' : 'good',
      },
      {
        label: 'Water',
        value: `${data.waterIntake} glasses/day`,
        tone: data.waterIntake >= 7 ? 'good' : 'warning',
      },
    ],
  };
}
