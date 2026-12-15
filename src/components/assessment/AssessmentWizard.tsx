import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import type { AssessmentData, AssessmentDefinition, AssessmentResult } from '@/types/assessment';
import { defaultAssessmentData } from '@/types/assessment';
import { calculateAssessmentResult, getStepErrors } from '@/utils/assessments';
import { StepContent } from './StepContent';
import { Button } from '@/components/ui/Button';
import { useToast } from '@/components/ui/Toast';

interface AssessmentWizardProps {
  definition: AssessmentDefinition;
  onComplete: (result: AssessmentResult, data: AssessmentData) => void;
  onBack: () => void;
}

const stepLabels: Record<string, string> = {
  profile: 'About you',
  metrics: 'Measurements',
  vitals: 'Vital signs',
  lifestyle: 'Lifestyle',
  history: 'Medical history',
  mind: 'Wellbeing',
  nutrition: 'Nutrition',
};

export function AssessmentWizard({ definition, onComplete, onBack }: AssessmentWizardProps) {
  const { error: showError } = useToast();
  const [data, setData] = useState<AssessmentData>(defaultAssessmentData);
  const [currentStep, setCurrentStep] = useState(0);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    setCurrentStep(0);
    setErrors({});
  }, [definition.id]);

  const steps = useMemo(() => definition.steps, [definition.steps]);
  const activeStep = steps[currentStep];
  const isLastStep = currentStep === steps.length - 1;
  const progress = Math.round(((currentStep + 1) / steps.length) * 100);

  const update = (field: keyof AssessmentData, value: AssessmentData[keyof AssessmentData]) => {
    setData((previous) => ({ ...previous, [field]: value }));
    setErrors((previous) => {
      if (!previous[field]) return previous;
      const next = { ...previous };
      delete next[field];
      return next;
    });
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const nextErrors = getStepErrors(activeStep, data);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      showError('Check your answers', Object.values(nextErrors)[0]);
      const firstField = Object.keys(nextErrors)[0];
      document.getElementById(firstField)?.focus();
      return;
    }

    if (!isLastStep) {
      setCurrentStep((step) => step + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setIsSubmitting(true);
    await Promise.resolve();
    onComplete(calculateAssessmentResult(definition.id, data), data);
    setIsSubmitting(false);
  };

  return (
    <div className="wizard-shell">
      <div className="wizard-topline">
        <Button type="button" variant="ghost" size="sm" onClick={onBack}>
          <ArrowLeft size={16} aria-hidden="true" /> All assessments
        </Button>
        <span className="wizard-time">{definition.time}</span>
      </div>

      <div className="wizard-progress-block">
        <div className="wizard-progress-copy">
          <span>
            Step {currentStep + 1} of {steps.length}
          </span>
          <strong>{stepLabels[activeStep]}</strong>
        </div>
        <div
          className="wizard-progress"
          role="progressbar"
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Assessment progress"
        >
          <span style={{ width: `${progress}%` }} />
        </div>
        <ol className="wizard-steps" aria-label="Assessment steps">
          {steps.map((step, index) => (
            <li
              key={step}
              className={index === currentStep ? 'active' : index < currentStep ? 'complete' : ''}
            >
              <button
                type="button"
                disabled={index > currentStep}
                onClick={() => index < currentStep && setCurrentStep(index)}
                aria-current={index === currentStep ? 'step' : undefined}
              >
                <span className="step-number">
                  {index < currentStep ? <Check size={14} aria-hidden="true" /> : index + 1}
                </span>
                <span>{stepLabels[step]}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>

      <form className="assessment-form" onSubmit={handleSubmit} noValidate>
        <StepContent step={activeStep} data={data} errors={errors} update={update} />
        <div className="wizard-actions">
          <Button
            type="button"
            variant="secondary"
            onClick={() => (currentStep === 0 ? onBack() : setCurrentStep((step) => step - 1))}
            disabled={isSubmitting}
          >
            <ArrowLeft size={16} aria-hidden="true" /> Back
          </Button>
          <Button type="submit" isLoading={isSubmitting}>
            {isLastStep ? 'View my results' : 'Continue'}
            {isLastStep ? (
              <Check size={16} aria-hidden="true" />
            ) : (
              <ArrowRight size={16} aria-hidden="true" />
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}
