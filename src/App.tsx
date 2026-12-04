import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { AboutRates } from './components/AboutRates';
import { Testimonials } from './components/Testimonials';
import { Footer } from './components/Footer';
import { TermsOfUse } from './components/TermsOfUse';
import { PrivacyPolicy } from './components/PrivacyPolicy';

type View = 'home' | 'terms' | 'privacy';

const PATHS: Record<View, string> = {
  home: '/',
  terms: '/termos-de-uso',
  privacy: '/politica-de-privacidade',
};

function viewFromPath(pathname: string): View {
  const path = pathname.replace(/\/+$/, '') || '/';
  if (path === PATHS.terms) return 'terms';
  if (path === PATHS.privacy) return 'privacy';
  return 'home';
}

function App() {
  const [currentView, setCurrentView] = useState<View>(() => viewFromPath(window.location.pathname));

  // Sincroniza a tela com os botões voltar/avançar do navegador
  useEffect(() => {
    const onPopState = () => setCurrentView(viewFromPath(window.location.pathname));
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const openPage = (view: 'terms' | 'privacy') => {
    window.history.pushState({ fromHome: true }, '', PATHS[view]);
    setCurrentView(view);
  };

  const goHome = () => {
    // Se veio da página inicial, volta no histórico (mantém o "voltar" do navegador coerente)
    if (window.history.state?.fromHome) {
      window.history.back();
    } else {
      window.history.pushState(null, '', PATHS.home);
      setCurrentView('home');
    }
  };

  if (currentView === 'terms') {
    return <TermsOfUse onBack={goHome} />;
  }

  if (currentView === 'privacy') {
    return <PrivacyPolicy onBack={goHome} />;
  }

  return (
    <div>
      <Navbar />
      <Hero />
      <Services />
      <AboutRates />
      <Testimonials />
      <Footer
        onOpenTerms={() => openPage('terms')}
        onOpenPrivacy={() => openPage('privacy')}
      />
    </div>
  );
}

export default App;
