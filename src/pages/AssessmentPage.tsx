import { useState } from 'react';
import {
  Activity,
  Apple,
  ArrowRight,
  Brain,
  CheckCircle2,
  HeartPulse,
  ShieldCheck,
} from 'lucide-react';
import type { AssessmentData, AssessmentKind, AssessmentResult } from '@/types/assessment';
import { assessmentDefinitions } from '@/types/assessment';
import { AssessmentWizard } from '@/components/assessment/AssessmentWizard';
import { ResultDashboard } from '@/components/assessment/ResultDashboard';
import { useModal } from '@/components/ui/Modal';
import { useToast } from '@/components/ui/Toast';

const icons = {
  diabetes: ShieldCheck,
  cardiovascular: HeartPulse,
  'mental-health': Brain,
  nutrition: Apple,
};

export function AssessmentPage() {
  const { open } = useModal();
  const { success } = useToast();
  const [selectedKind, setSelectedKind] = useState<AssessmentKind | null>(null);
  const [result, setResult] = useState<AssessmentResult | null>(null);

  const definition = selectedKind
    ? assessmentDefinitions.find((item) => item.id === selectedKind)
    : undefined;

  const handleComplete = (nextResult: AssessmentResult, _data: AssessmentData) => {
    setResult(nextResult);
    success('Assessment complete', `${nextResult.title} is ready.`);
    open({
      title: 'Your results are ready',
      description: 'A personalized summary has been generated from your answers.',
      size: 'sm',
      content: (
        <div className="completion-modal">
          <CheckCircle2 size={44} aria-hidden="true" />
          <strong>{nextResult.scoreLabel}</strong>
          <span className={`risk-badge risk-${nextResult.riskLevel}`}>
            {nextResult.riskLevel} risk
          </span>
          <p>{nextResult.summary}</p>
        </div>
      ),
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (result) {
    return (
      <ResultDashboard
        result={result}
        onRetake={() => setResult(null)}
        onChooseAnother={() => {
          setResult(null);
          setSelectedKind(null);
        }}
      />
    );
  }

  if (definition) {
    return (
      <AssessmentWizard
        definition={definition}
        onComplete={handleComplete}
        onBack={() => setSelectedKind(null)}
      />
    );
  }

  return (
    <div className="assessment-picker">
      <div className="page-heading">
        <span className="eyebrow">
          <Activity size={16} aria-hidden="true" /> Private health toolkit
        </span>
        <h1>Choose your assessment</h1>
        <p>
          Answer a few guided steps and get immediate, personalized insights. No account required
          and your answers never leave your browser.
        </p>
      </div>

      <div className="assessment-grid">
        {assessmentDefinitions.map((item) => {
          const Icon = icons[item.id];
          return (
            <button
              key={item.id}
              className="assessment-card"
              type="button"
              onClick={() => setSelectedKind(item.id)}
            >
              <span className="assessment-card-icon">
                <Icon size={26} aria-hidden="true" />
              </span>
              <span className="assessment-card-content">
                <strong>{item.title}</strong>
                <span>{item.description}</span>
                <small>
                  {item.time} · {item.steps.length} steps
                </small>
              </span>
              <ArrowRight className="assessment-card-arrow" size={20} aria-hidden="true" />
            </button>
          );
        })}
      </div>

      <div className="privacy-note">
        <ShieldCheck size={18} aria-hidden="true" />
        <p>
          <strong>Your privacy is built in.</strong> Answers are processed locally in this tab and
          are not sent to a server.
        </p>
      </div>
    </div>
  );
}
