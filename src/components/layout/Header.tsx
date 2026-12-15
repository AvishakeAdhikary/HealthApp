import { Activity, HeartPulse, Home, Menu, Moon, Sun, X } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { useThemeStore } from '@/store/useThemeStore';
import type { AppView } from '@/App';

interface HeaderProps {
  currentView: AppView;
  onNavigate: (view: AppView) => void;
}

export function Header({ currentView, onNavigate }: HeaderProps) {
  const { isDark, toggleTheme } = useThemeStore();
  const [menuOpen, setMenuOpen] = useState(false);

  const navigate = (view: AppView) => {
    onNavigate(view);
    setMenuOpen(false);
  };

  return (
    <header className="site-header">
      <nav className="site-nav" aria-label="Main navigation">
        <button
          className="brand"
          type="button"
          onClick={() => navigate('home')}
          aria-label="HealthApp home"
        >
          <span className="brand-mark">
            <HeartPulse size={24} aria-hidden="true" />
          </span>
          <span>
            Health<span>App</span>
          </span>
        </button>

        <div className="desktop-nav">
          <button
            className={currentView === 'home' ? 'nav-link active' : 'nav-link'}
            type="button"
            onClick={() => navigate('home')}
          >
            <Home size={16} aria-hidden="true" /> Home
          </button>
          <button
            className={currentView === 'assessment' ? 'nav-link active' : 'nav-link'}
            type="button"
            onClick={() => navigate('assessment')}
          >
            <Activity size={16} aria-hidden="true" /> Assessments
          </button>
        </div>

        <div className="nav-actions">
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDark ? <Sun size={19} aria-hidden="true" /> : <Moon size={19} aria-hidden="true" />}
            <span className="theme-label">{isDark ? 'Light' : 'Dark'}</span>
          </Button>
          <Button
            className="mobile-menu-button"
            variant="ghost"
            size="sm"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </Button>
        </div>
      </nav>

      {menuOpen && (
        <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">
          <button
            className={currentView === 'home' ? 'nav-link active' : 'nav-link'}
            type="button"
            onClick={() => navigate('home')}
          >
            <Home size={17} aria-hidden="true" /> Home
          </button>
          <button
            className={currentView === 'assessment' ? 'nav-link active' : 'nav-link'}
            type="button"
            onClick={() => navigate('assessment')}
          >
            <Activity size={17} aria-hidden="true" /> Assessments
          </button>
        </nav>
      )}
    </header>
  );
}
