import { HeartPulse, Lock } from 'lucide-react';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-content">
        <div className="footer-brand">
          <HeartPulse size={21} aria-hidden="true" />
          <strong>HealthApp</strong>
        </div>
        <p>Evidence-informed health guidance for educational use. Not a medical diagnosis.</p>
        <span className="footer-privacy">
          <Lock size={14} aria-hidden="true" /> Your answers stay private in your browser.
        </span>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} HealthApp</span>
        <span>Built for healthier, more informed decisions.</span>
      </div>
    </footer>
  );
}
