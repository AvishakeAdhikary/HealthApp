import { Suspense, lazy, useState } from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { ToastProvider } from '@/components/ui/Toast';
import { ModalProvider } from '@/components/ui/Modal';

const LandingPage = lazy(() =>
  import('@/pages/LandingPage').then((module) => ({ default: module.LandingPage }))
);
const AssessmentPage = lazy(() =>
  import('@/pages/AssessmentPage').then((module) => ({ default: module.AssessmentPage }))
);

export type AppView = 'home' | 'assessment';

function LoadingFallback() {
  return (
    <div className="page-loading" role="status">
      <span className="loading-spinner" aria-hidden="true" />
      <span>Loading your health toolkit…</span>
    </div>
  );
}

function App() {
  const [view, setView] = useState<AppView>('home');

  return (
    <ToastProvider>
      <ModalProvider>
        <div className="app-shell">
          <Header onNavigate={setView} currentView={view} />
          <main id="main-content" className="app-main">
            <Suspense fallback={<LoadingFallback />}>
              {view === 'home' ? (
                <LandingPage onStartAssessment={() => setView('assessment')} />
              ) : (
                <AssessmentPage />
              )}
            </Suspense>
          </main>
          <Footer />
        </div>
      </ModalProvider>
    </ToastProvider>
  );
}

export default App;
