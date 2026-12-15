import { CheckCircle2, Download, LayoutGrid, Printer, RotateCcw } from 'lucide-react';
import type { AssessmentResult } from '@/types/assessment';
import { Button } from '@/components/ui/Button';
import { useToast } from '@/components/ui/Toast';

interface ResultDashboardProps {
  result: AssessmentResult;
  onRetake: () => void;
  onChooseAnother: () => void;
}

export function ResultDashboard({ result, onRetake, onChooseAnother }: ResultDashboardProps) {
  const { success, info } = useToast();

  const download = () => {
    const blob = new Blob([JSON.stringify(result, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${result.kind}-assessment.json`;
    link.click();
    URL.revokeObjectURL(url);
    success('Results downloaded', 'Your assessment was saved as a JSON file.');
  };

  const share = async () => {
    const text = `${result.title}: ${result.scoreLabel}. ${result.summary}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: result.title, text });
      } else {
        await navigator.clipboard.writeText(text);
        info('Summary copied', 'Your result summary is ready to paste.');
      }
    } catch {
      // The native share dialog may be dismissed; no notification is needed.
    }
  };

  return (
    <div className="results-page">
      <div className="results-hero">
        <div>
          <span className={`risk-badge risk-${result.riskLevel}`}>{result.riskLevel} risk</span>
          <h1>{result.title}</h1>
          <p>{result.summary}</p>
        </div>
        <div
          className={`result-score score-${result.riskLevel}`}
          aria-label={`Score: ${result.scoreLabel}`}
        >
          <strong>{result.score}</strong>
          <span>{result.scoreLabel}</span>
        </div>
      </div>

      <div className="results-actions no-print">
        <Button variant="secondary" size="sm" onClick={onRetake}>
          <RotateCcw size={16} aria-hidden="true" /> Retake
        </Button>
        <Button variant="secondary" size="sm" onClick={onChooseAnother}>
          <LayoutGrid size={16} aria-hidden="true" /> Other assessments
        </Button>
        <Button variant="secondary" size="sm" onClick={download}>
          <Download size={16} aria-hidden="true" /> Download
        </Button>
        <Button variant="secondary" size="sm" onClick={() => window.print()}>
          <Printer size={16} aria-hidden="true" /> Print
        </Button>
        <Button size="sm" onClick={share}>
          Share summary
        </Button>
      </div>

      <section className="result-section" aria-labelledby="metrics-title">
        <h2 id="metrics-title">Your key metrics</h2>
        <div className="result-metric-grid">
          {result.metrics.map((metric) => (
            <article
              key={metric.label}
              className={`result-metric metric-${metric.tone ?? 'neutral'}`}
            >
              <span>{metric.label}</span>
              <strong>{metric.value}</strong>
            </article>
          ))}
        </div>
      </section>

      {result.bmi && (
        <section className="result-section bmi-panel" aria-labelledby="bmi-title">
          <div>
            <span className="eyebrow">Body mass index</span>
            <h2 id="bmi-title">
              {result.bmi.value} kg/m² <span>{result.bmi.category}</span>
            </h2>
          </div>
          <p>
            Estimated healthy weight range for your height:{' '}
            <strong>
              {result.bmi.healthyMin}–{result.bmi.healthyMax} kg
            </strong>
          </p>
        </section>
      )}

      <section className="result-section" aria-labelledby="next-steps-title">
        <h2 id="next-steps-title">Personalized next steps</h2>
        <ul className="recommendation-list">
          {result.recommendations.map((recommendation) => (
            <li key={recommendation}>
              <CheckCircle2 size={20} aria-hidden="true" />
              <span>{recommendation}</span>
            </li>
          ))}
        </ul>
      </section>

      <aside className="medical-note">
        <strong>Important:</strong> This assessment is educational, not a diagnosis. It does not
        replace advice from a qualified healthcare professional. Seek urgent local help if you have
        severe symptoms or feel unsafe.
      </aside>
    </div>
  );
}
