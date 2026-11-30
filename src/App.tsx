import { useEffect, useState } from 'react';
import { Check, Link2 } from 'lucide-react';
import { type PageRoute } from './data/disrepairData';
import { SiteHeader, type MockupId } from './components/SiteHeader';
import { SiteFooter } from './components/SiteFooter';
import { HomePage } from './pages/HomePage';
import { HomeMockupTwo } from './components/HomeMockupTwo';
import { HomeMockupThree } from './components/HomeMockupThree';
import { DisrepairClaimsPage } from './pages/DisrepairClaimsPage';
import { HowItWorksPage } from './pages/HowItWorksPage';
import { TestimonialsPage } from './pages/TestimonialsPage';
import { AboutPage } from './pages/AboutPage';
import { EligibilityPage } from './pages/EligibilityPage';
import { ContactPage } from './pages/ContactPage';

const VALID_PAGES: PageRoute[] = [
  'home',
  'claims',
  'how-it-works',
  'testimonials',
  'about',
  'check-eligibility',
  'contact',
];

const MOCKUPS: { id: MockupId; label: string; note: string }[] = [
  {
    id: 1,
    label: 'Mockup 1: Classic Funnel',
    note: 'Navy photorealistic hero + split claim funnel + modern rounded cards',
  },
  {
    id: 2,
    label: 'Mockup 2: Architectural Broadsheet',
    note: 'Sharp grid geometry + utility bar + 50/50 split hero + warm stone ledger',
  },
  {
    id: 3,
    label: 'Mockup 3: Indigo Bento Portal',
    note: 'Dark #1B1960 header + quick-issue bar + wizard-first hero + asymmetric Bento grid',
  },
];

function parseHashRoute(): { mockupId: MockupId; page: PageRoute } {
  const raw = window.location.hash.replace('#', '');
  if (!raw) return { mockupId: 1, page: 'home' };

  const [first, second] = raw.split('/');
  let mockupId: MockupId = 1;
  let pageCandidate = first as PageRoute;

  if (first === 'mockup-1' || first === 'mockup-2' || first === 'mockup-3') {
    mockupId = Number(first.replace('mockup-', '')) as MockupId;
    pageCandidate = (second as PageRoute) || 'home';
  }

  return {
    mockupId,
    page: VALID_PAGES.includes(pageCandidate) ? pageCandidate : 'home',
  };
}

export function App() {
  const initial = parseHashRoute();
  const [mockupId, setMockupId] = useState<MockupId>(initial.mockupId);
  const [currentPage, setCurrentPage] = useState<PageRoute>(initial.page);
  const [selectedIssueId, setSelectedIssueId] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHashRoute();
      setMockupId(parsed.mockupId);
      setCurrentPage(parsed.page);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const syncUrl = (nextMockup: MockupId, nextPage: PageRoute) => {
    const targetHash = `#mockup-${nextMockup}/${nextPage}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
  };

  const handleSelectMockup = (id: MockupId) => {
    setMockupId(id);
    setCurrentPage('home');
    setSelectedIssueId(null);
    syncUrl(id, 'home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (page: PageRoute, issueId?: string) => {
    if (issueId !== undefined) {
      setSelectedIssueId(issueId);
    } else if (page !== 'claims' && page !== 'check-eligibility') {
      setSelectedIssueId(null);
    }
    setCurrentPage(page);
    syncUrl(mockupId, page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCopyLink = async () => {
    try {
      const url = `${window.location.origin}${window.location.pathname}#mockup-${mockupId}/${currentPage}`;
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const currentMockup = MOCKUPS.find((m) => m.id === mockupId) ?? MOCKUPS[0];

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      {/* Client Concept Switcher Bar */}
      <div className="bg-slate-950 text-white border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2.5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <span className="text-xs font-medium text-slate-400 whitespace-nowrap">
              Client Mockups:
            </span>
            <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Website Design Mockups">
              {MOCKUPS.map((m) => {
                const active = mockupId === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleSelectMockup(m.id)}
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#679917] text-white'
                        : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'
                    }`}
                  >
                    {m.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-between lg:justify-end gap-3">
            <p className="text-xs text-slate-400 leading-snug">{currentMockup.note}</p>
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-200 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#A3D64A]" />
                  Copied
                </>
              ) : (
                <>
                  <Link2 className="w-3.5 h-3.5 text-slate-400" />
                  Copy Link
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      <SiteHeader
        mockupId={mockupId}
        currentPage={currentPage}
        onNavigate={handleNavigate}
      />

      <main className="flex-1">
        {currentPage === 'home' && mockupId === 1 && (
          <HomePage onNavigate={handleNavigate} />
        )}
        {currentPage === 'home' && mockupId === 2 && (
          <HomeMockupTwo onNavigate={handleNavigate} />
        )}
        {currentPage === 'home' && mockupId === 3 && (
          <HomeMockupThree onNavigate={handleNavigate} />
        )}

        {currentPage === 'claims' && (
          <DisrepairClaimsPage
            mockupId={mockupId}
            initialIssueId={selectedIssueId}
            onNavigate={handleNavigate}
          />
        )}
        {currentPage === 'how-it-works' && (
          <HowItWorksPage mockupId={mockupId} onNavigate={handleNavigate} />
        )}
        {currentPage === 'testimonials' && (
          <TestimonialsPage mockupId={mockupId} onNavigate={handleNavigate} />
        )}
        {currentPage === 'about' && (
          <AboutPage mockupId={mockupId} onNavigate={handleNavigate} />
        )}
        {currentPage === 'check-eligibility' && (
          <EligibilityPage mockupId={mockupId} preselectedIssue={selectedIssueId} />
        )}
        {currentPage === 'contact' && (
          <ContactPage mockupId={mockupId} onNavigate={handleNavigate} />
        )}
      </main>

      <SiteFooter mockupId={mockupId} onNavigate={handleNavigate} />
    </div>
  );
}

export default App;
