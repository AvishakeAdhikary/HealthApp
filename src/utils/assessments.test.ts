import { describe, expect, it } from 'vitest';
import { calculateAssessmentResult, getAge, getStepErrors } from './assessments';
import { assessmentDefinitions, defaultAssessmentData } from '@/types/assessment';

describe('assessment validation', () => {
  it('accepts the default values for every assessment step', () => {
    const steps = new Set(assessmentDefinitions.flatMap((definition) => definition.steps));
    const validData = { ...defaultAssessmentData, name: 'John Doe', email: 'john@example.com' };
    for (const step of steps) {
      expect(getStepErrors(step, validData)).toEqual({});
    }
  });

  it('reports profile errors without blocking valid input', () => {
    const errors = getStepErrors('profile', {
      ...defaultAssessmentData,
      name: 'A',
      email: 'invalid',
      birthday: '2999-01-01',
    });
    expect(errors.name).toBeDefined();
    expect(errors.email).toBeDefined();
    expect(errors.birthday).toBeDefined();

    expect(
      getStepErrors('profile', {
        ...defaultAssessmentData,
        name: 'John Doe',
        email: 'john@example.com',
        birthday: '1990-06-15',
      })
    ).toEqual({});
  });

  it('calculates age with the birthday boundary', () => {
    const date = new Date();
    const birthday = `${date.getFullYear() - 30}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
    expect(getAge(birthday)).toBe(30);
  });
});

describe('assessment results', () => {
  it('creates a diabetes result with BMI and risk factors', () => {
    const result = calculateAssessmentResult('diabetes', defaultAssessmentData);
    expect(result.kind).toBe('diabetes');
    expect(result.bmi?.value).toBeCloseTo(24.2, 1);
    expect(result.metrics.length).toBeGreaterThan(0);
    expect(result.recommendations.length).toBeGreaterThan(0);
  });

  it('identifies elevated cardiovascular risk', () => {
    const result = calculateAssessmentResult('cardiovascular', {
      ...defaultAssessmentData,
      systolicBP: 155,
      heartDisease: true,
      smoking: 'current',
    });
    expect(result.riskLevel).toBe('high');
    expect(result.score).toBeGreaterThan(60);
  });

  it('scores PHQ-2 and GAD-2 screening responses', () => {
    const result = calculateAssessmentResult('mental-health', {
      ...defaultAssessmentData,
      phq2Interest: 3,
      phq2Mood: 3,
      gad2Nervous: 3,
      gad2Worry: 3,
      stressLevel: 9,
    });
    expect(result.riskLevel).toBe('high');
    expect(result.metrics[0].value).toBe('6/6');
    expect(result.metrics[1].value).toBe('6/6');
  });

  it('returns a bounded nutrition score and recommendations', () => {
    const result = calculateAssessmentResult('nutrition', defaultAssessmentData);
    expect(result.score).toBeGreaterThanOrEqual(0);
    expect(result.score).toBeLessThanOrEqual(100);
    expect(result.scoreLabel).toContain('/100 diet score');
    expect(result.recommendations.length).toBeGreaterThan(0);
  });
});
