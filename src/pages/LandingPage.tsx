import {
  Activity,
  Apple,
  ArrowRight,
  Brain,
  CheckCircle2,
  HeartPulse,
  Lock,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface LandingPageProps {
  onStartAssessment: () => void;
}

const features = [
  {
    icon: ShieldCheck,
    title: 'Diabetes risk',
    text: 'Understand your metabolic risk using measurements, blood pressure, and daily habits.',
  },
  {
    icon: HeartPulse,
    title: 'Heart health',
    text: 'Review cardiovascular risk factors and get clear, practical next steps.',
  },
  {
    icon: Brain,
    title: 'Mental wellbeing',
    text: 'Private PHQ-2 and GAD-2 screening with sleep, stress, and support insights.',
  },
  {
    icon: Apple,
    title: 'Nutrition quality',
    text: 'Turn your daily food and drink choices into an actionable diet score.',
  },
];

export function LandingPage({ onStartAssessment }: LandingPageProps) {
  return (
    <div className="landing-page">
      <section className="hero-section">
        <div className="hero-copy">
          <span className="hero-badge">
            <Zap size={15} aria-hidden="true" /> Personalized insights in minutes
          </span>
          <h1>
            Know your health.
            <br />
            <span>Own your next step.</span>
          </h1>
          <p>
            Evidence-informed health assessments that turn your answers into clear, actionable
            guidance—privately in your browser.
          </p>
          <div className="hero-actions">
            <Button size="lg" onClick={onStartAssessment}>
              Start an assessment <ArrowRight size={19} aria-hidden="true" />
            </Button>
            <a className="text-link" href="#how-it-works">
              See how it works <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
          <div className="hero-proof">
            <span>
              <Lock size={15} aria-hidden="true" /> No account needed
            </span>
            <span>
              <CheckCircle2 size={15} aria-hidden="true" /> Answers stay on your device
            </span>
            <span>
              <CheckCircle2 size={15} aria-hidden="true" /> Instant results
            </span>
          </div>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <div className="health-orbit">
            <HeartPulse size={52} />
            <div className="orbit-stat stat-one">
              <strong>4</strong>
              <span>health domains</span>
            </div>
            <div className="orbit-stat stat-two">
              <strong>100%</strong>
              <span>private</span>
            </div>
            <div className="orbit-stat stat-three">
              <strong>2 min</strong>
              <span>to insights</span>
            </div>
          </div>
        </div>
      </section>

      <section className="feature-section" id="assessments">
        <div className="section-heading">
          <span className="eyebrow">
            <Activity size={16} aria-hidden="true" /> One toolkit, four perspectives
          </span>
          <h2>Small answers. Meaningful insight.</h2>
          <p>
            Each assessment is focused, easy to complete, and built around your real daily habits.
          </p>
        </div>
        <div className="feature-grid">
          {features.map((feature) => (
            <article className="feature-card" key={feature.title}>
              <span className="feature-icon">
                <feature.icon size={23} aria-hidden="true" />
              </span>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
              <button type="button" onClick={onStartAssessment}>
                Explore <ArrowRight size={15} aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>
      </section>

      <section className="how-section" id="how-it-works">
        <div className="section-heading">
          <span className="eyebrow">Simple by design</span>
          <h2>From answers to action in three steps</h2>
        </div>
        <div className="how-grid">
          <article>
            <span>01</span>
            <h3>Choose a focus</h3>
            <p>Pick diabetes, cardiovascular health, mental wellbeing, or nutrition.</p>
          </article>
          <article>
            <span>02</span>
            <h3>Answer guided steps</h3>
            <p>Use simple controls with clear ranges, validation, and helpful hints.</p>
          </article>
          <article>
            <span>03</span>
            <h3>Get your action plan</h3>
            <p>See your scores, key metrics, and personalized next steps instantly.</p>
          </article>
        </div>
      </section>

      <section className="cta-section">
        <div>
          <h2>Your next healthy decision starts here.</h2>
          <p>
            Complete a private assessment now. No sign-up, no waiting, no data sent to a server.
          </p>
        </div>
        <Button size="lg" onClick={onStartAssessment}>
          Choose an assessment <ArrowRight size={19} aria-hidden="true" />
        </Button>
      </section>
    </div>
  );
}
