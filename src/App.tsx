import { useCallback, useEffect, useState } from 'react';
import type { PageKey } from './data/greenItContent';
import { resolveRoute } from './utils/siteLogic';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { SolutionsPage } from './pages/SolutionsPage';
import { ServicesPage } from './pages/ServicesPage';
import { CareersPage } from './pages/CareersPage';
import { ContactPage } from './pages/ContactPage';

const PAGE_TITLES: Record<PageKey, string> = {
  home: 'Green IT Solutions — Sustainable Enterprise IT Infrastructure in Nepal',
  about: 'About Us — Green IT Solutions Pvt. Ltd.',
  solutions: 'Enterprise Solutions — Green IT Solutions Pvt. Ltd.',
  services: 'Managed IT Services & AMS — Green IT Solutions Pvt. Ltd.',
  careers: 'Careers in Kathmandu — Green IT Solutions Pvt. Ltd.',
  contact: 'Contact Us — Green IT Solutions Pvt. Ltd.',
};

function getInitialPage(): PageKey {
  if (typeof window === 'undefined') return 'home';
  if (window.location.hash) {
    return resolveRoute(window.location.hash);
  }
  return resolveRoute(window.location.pathname);
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageKey>(getInitialPage);
  const [selectedTopic, setSelectedTopic] = useState<string>('Enterprise IT Consultation');

  useEffect(() => {
    document.documentElement.classList.remove('dark');
    try {
      window.localStorage.removeItem('greenit-theme');
    } catch {
      // Ignore storage errors in private browsing
    }
  }, []);

  useEffect(() => {
    document.title = PAGE_TITLES[currentPage];
  }, [currentPage]);

  useEffect(() => {
    const handleHashChange = () => {
      const next = resolveRoute(window.location.hash || window.location.pathname);
      setCurrentPage(next);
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
    setCurrentPage(page);
    const nextHash = page === 'home' ? '#/' : `#/${page}`;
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
    <div className="flex min-h-screen flex-col bg-[#F8FAF9] text-[#0E1714]">
      <Header currentPage={currentPage} onNavigate={navigate} />

      <main key={currentPage} className="flex-1 pt-[74px] sm:pt-[84px]">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={navigate}
            onRequestConsultation={handleRequestConsultation}
          />
        )}
        {currentPage === 'about' && (
          <AboutPage onRequestConsultation={handleRequestConsultation} />
        )}
        {currentPage === 'solutions' && (
          <SolutionsPage onRequestConsultation={handleRequestConsultation} />
        )}
        {currentPage === 'services' && (
          <ServicesPage onRequestConsultation={handleRequestConsultation} />
        )}
        {currentPage === 'careers' && <CareersPage />}
        {currentPage === 'contact' && (
          <ContactPage preselectedTopic={selectedTopic} />
        )}
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}
