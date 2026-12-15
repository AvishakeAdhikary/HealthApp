import { describe, it, expect } from 'vitest';
import {
  calculateBMI,
  assessDiabetesRisk,
  getBMICategoryLabel,
  getBMICategoryColor,
  getRiskLevelLabel,
  getRiskLevelColor,
  calculateAge,
  formatDate,
} from '@/utils/calculations';
import type { HealthMetrics } from '@/types';

describe('calculateBMI', () => {
  it('calculates BMI correctly for normal weight', () => {
    const result = calculateBMI(70, 175);
    expect(result.bmi).toBe(22.9);
    expect(result.category).toBe('normal');
  });

  it('calculates BMI correctly for overweight', () => {
    const result = calculateBMI(85, 175);
    expect(result.bmi).toBe(27.8);
    expect(result.category).toBe('overweight');
  });

  it('calculates BMI correctly for obese', () => {
    const result = calculateBMI(100, 175);
    expect(result.bmi).toBe(32.7);
    expect(result.category).toBe('obese_class_i');
  });

  it('calculates healthy weight range correctly', () => {
    const result = calculateBMI(70, 175);
    expect(result.healthyWeightRange.min).toBe(56.7);
    expect(result.healthyWeightRange.max).toBe(76.3);
  });

  it('handles edge cases', () => {
    const severeThin = calculateBMI(40, 175);
    expect(severeThin.category).toBe('severe_thinness');

    const obeseIII = calculateBMI(130, 175);
    expect(obeseIII.category).toBe('obese_class_iii');
  });
});

describe('getBMICategoryLabel', () => {
  it('returns correct labels for all categories', () => {
    expect(getBMICategoryLabel('severe_thinness')).toBe('Severe Thinness');
    expect(getBMICategoryLabel('moderate_thinness')).toBe('Moderate Thinness');
    expect(getBMICategoryLabel('mild_thinness')).toBe('Mild Thinness');
    expect(getBMICategoryLabel('normal')).toBe('Normal Weight');
    expect(getBMICategoryLabel('overweight')).toBe('Overweight');
    expect(getBMICategoryLabel('obese_class_i')).toBe('Obese Class I');
    expect(getBMICategoryLabel('obese_class_ii')).toBe('Obese Class II');
    expect(getBMICategoryLabel('obese_class_iii')).toBe('Obese Class III');
  });
});

describe('getBMICategoryColor', () => {
  it('returns correct color classes', () => {
    expect(getBMICategoryColor('normal')).toBe('text-green-600 bg-green-100');
    expect(getBMICategoryColor('overweight')).toBe('text-orange-600 bg-orange-100');
    expect(getBMICategoryColor('obese_class_i')).toBe('text-red-600 bg-red-100');
    expect(getBMICategoryColor('severe_thinness')).toBe('text-blue-600 bg-blue-100');
  });
});

describe('assessDiabetesRisk', () => {
  const baseMetrics: HealthMetrics = {
    weight: 70,
    height: 175,
    gender: 'male',
    smoke: 'no',
    lazy: 'no',
    pain: 'no',
    systolicBP: 120,
  };

  it('returns low risk for healthy individual', () => {
    const bmi = calculateBMI(baseMetrics.weight, baseMetrics.height);
    const risk = assessDiabetesRisk(baseMetrics, bmi);

    expect(risk.riskLevel).toBe('low');
    expect(risk.shouldConsultDoctor).toBe(false);
    expect(risk.factors.every((f) => !f.present)).toBe(true);
  });

  it('returns low risk with only smoking as risk factor (score < 0.3)', () => {
    const metricsWithSmoking = { ...baseMetrics, smoke: 'yes' as const };
    const bmi = calculateBMI(metricsWithSmoking.weight, metricsWithSmoking.height);
    const risk = assessDiabetesRisk(metricsWithSmoking, bmi);

    expect(risk.riskLevel).toBe('low');
    expect(risk.shouldConsultDoctor).toBe(false);
    expect(risk.factors.find((f) => f.id === 'smoking')?.present).toBe(true);
  });

  it('returns high risk with multiple risk factors', () => {
    const highRiskMetrics: HealthMetrics = {
      ...baseMetrics,
      weight: 100,
      smoke: 'yes',
      lazy: 'yes',
      systolicBP: 140,
    };
    const bmi = calculateBMI(highRiskMetrics.weight, highRiskMetrics.height);
    const risk = assessDiabetesRisk(highRiskMetrics, bmi);

    expect(risk.riskLevel).toBe('high');
    expect(risk.shouldConsultDoctor).toBe(true);
    expect(risk.factors.filter((f) => f.present).length).toBeGreaterThan(2);
  });

  it('includes BMI as risk factor when overweight', () => {
    const overweightMetrics = { ...baseMetrics, weight: 90 };
    const bmi = calculateBMI(overweightMetrics.weight, overweightMetrics.height);
    const risk = assessDiabetesRisk(overweightMetrics, bmi);

    expect(risk.factors.find((f) => f.id === 'overweight')?.present).toBe(true);
  });

  it('includes BMI as risk factor when obese', () => {
    const obeseMetrics = { ...baseMetrics, weight: 110 };
    const bmi = calculateBMI(obeseMetrics.weight, obeseMetrics.height);
    const risk = assessDiabetesRisk(obeseMetrics, bmi);

    expect(risk.factors.find((f) => f.id === 'obese')?.present).toBe(true);
    expect(risk.factors.find((f) => f.id === 'overweight')?.present).toBe(true);
  });
});

describe('getRiskLevelLabel', () => {
  it('returns correct labels', () => {
    expect(getRiskLevelLabel('low')).toBe('Low Risk');
    expect(getRiskLevelLabel('moderate')).toBe('Moderate Risk');
    expect(getRiskLevelLabel('high')).toBe('High Risk');
  });
});

describe('getRiskLevelColor', () => {
  it('returns correct color classes', () => {
    expect(getRiskLevelColor('low')).toBe('text-green-600 bg-green-100');
    expect(getRiskLevelColor('moderate')).toBe('text-yellow-600 bg-yellow-100');
    expect(getRiskLevelColor('high')).toBe('text-red-600 bg-red-100');
  });
});

describe('calculateAge', () => {
  it('calculates age correctly', () => {
    const today = new Date();
    const birthday = new Date(today.getFullYear() - 30, today.getMonth(), today.getDate());
    expect(calculateAge(birthday)).toBe(30);
  });

  it('handles birthday not yet occurred this year', () => {
    const today = new Date();
    const birthday = new Date(today.getFullYear() - 30, today.getMonth() + 1, today.getDate() + 1);
    expect(calculateAge(birthday)).toBe(29);
  });
});

describe('formatDate', () => {
  it('formats date correctly', () => {
    const date = new Date(1990, 5, 15);
    const formatted = formatDate(date);
    expect(formatted).toContain('June');
    expect(formatted).toContain('15');
    expect(formatted).toContain('1990');
  });
});
