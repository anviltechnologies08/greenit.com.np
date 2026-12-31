import { useCallback, useEffect, useState } from 'react';
import { SOLUTIONS, type PageKey } from './data/greenItContent';
import { resolveRouteState, type RouteState } from './utils/siteLogic';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { WhatsAppFloatingButton } from './components/WhatsAppButton';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { SolutionsPage } from './pages/SolutionsPage';
import { SolutionDetailPage } from './pages/SolutionDetailPage';
import { ServicesPage } from './pages/ServicesPage';
import { CustomersPage } from './pages/CustomersPage';
import { CareersPage } from './pages/CareersPage';
import { ContactPage } from './pages/ContactPage';

const PAGE_TITLES: Record<PageKey, string> = {
  home: 'Green IT Solutions — Sustainable Enterprise IT Infrastructure in Nepal',
  about: 'About Us — Green IT Solutions Pvt. Ltd.',
  solutions: 'Enterprise Solutions — Green IT Solutions Pvt. Ltd.',
  services: 'Corporate IT Services & AMS — Green IT Solutions Pvt. Ltd.',
  customers: 'Our Valued Customers — Green IT Solutions Pvt. Ltd.',
  careers: 'Careers in Kathmandu — Green IT Solutions Pvt. Ltd.',
  contact: 'Contact Us — Green IT Solutions Pvt. Ltd.',
};

function getInitialRoute(): RouteState {
  if (typeof window === 'undefined') {
    return { page: 'home', solutionSlug: null };
  }
  if (window.location.hash) {
    return resolveRouteState(window.location.hash);
  }
  return resolveRouteState(window.location.pathname);
}

export default function App() {
  const [routeState, setRouteState] = useState<RouteState>(getInitialRoute);
  const [selectedTopic, setSelectedTopic] = useState<string>('IT Consultation (SWOT, TCO & ROI)');
  const [gmpQuotaExceeded, setGmpQuotaExceeded] = useState(false);

  const currentPage = routeState.page;
  const activeSolution = routeState.solutionSlug
    ? SOLUTIONS.find((item) => item.id === routeState.solutionSlug) ?? null
    : null;

  useEffect(() => {
    const handleQuotaExceeded = () => setGmpQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
  }, []);

  useEffect(() => {
    document.documentElement.classList.remove('dark');
    try {
      window.localStorage.removeItem('greenit-theme');
    } catch {
      // Ignore storage errors in private browsing
    }
  }, []);

  useEffect(() => {
    if (currentPage === 'solutions' && activeSolution) {
      document.title = `${activeSolution.title} — Green IT Solutions Pvt. Ltd.`;
    } else {
      document.title = PAGE_TITLES[currentPage];
    }
  }, [currentPage, activeSolution]);

  useEffect(() => {
    const handleHashChange = () => {
      const next = resolveRouteState(window.location.hash || window.location.pathname);
      setRouteState(next);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };

    window.addEventListener('hashchange', handleHashChange);
    window.addEventListener('popstate', handleHashChange);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('popstate', handleHashChange);
    };
  }, []);

  const navigate = useCallback((page: PageKey) => {
    setRouteState({ page, solutionSlug: null });
    const nextHash = page === 'home' ? '#/' : `#/${page}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const navigateToSolution = useCallback((slug: string) => {
    setRouteState({ page: 'solutions', solutionSlug: slug });
    const nextHash = `#/solutions/${slug}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleRequestConsultation = useCallback(
    (topic: string) => {
      setSelectedTopic(topic);
      navigate('contact');
    },
    [navigate]
  );

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-[#F8FAF9] text-[#0E1714]">
      {gmpQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-[60] shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Header currentPage={currentPage} onNavigate={navigate} />

      <main
        key={`${currentPage}-${activeSolution?.id ?? 'index'}`}
        className="flex-1 pt-[66px] sm:pt-[74px] lg:pt-[84px]"
      >
        {currentPage === 'home' && (
          <HomePage
            onNavigate={navigate}
            onSelectSolution={navigateToSolution}
            onRequestConsultation={handleRequestConsultation}
          />
        )}
        {currentPage === 'about' && (
          <AboutPage
            onNavigate={navigate}
            onRequestConsultation={handleRequestConsultation}
          />
        )}
        {currentPage === 'solutions' && activeSolution && (
          <SolutionDetailPage
            solution={activeSolution}
            onBackToSolutions={() => navigate('solutions')}
            onSelectSolution={navigateToSolution}
            onRequestConsultation={handleRequestConsultation}
          />
        )}
        {currentPage === 'solutions' && !activeSolution && (
          <SolutionsPage
            onSelectSolution={navigateToSolution}
            onRequestConsultation={handleRequestConsultation}
          />
        )}
        {currentPage === 'services' && (
          <ServicesPage onRequestConsultation={handleRequestConsultation} />
        )}
        {currentPage === 'customers' && (
          <CustomersPage onRequestConsultation={handleRequestConsultation} />
        )}
        {currentPage === 'careers' && <CareersPage />}
        {currentPage === 'contact' && (
          <ContactPage preselectedTopic={selectedTopic} />
        )}
      </main>

      <Footer onNavigate={navigate} onSelectSolution={navigateToSolution} />
      <WhatsAppFloatingButton contextLabel={activeSolution?.title} />
    </div>
  );
}
