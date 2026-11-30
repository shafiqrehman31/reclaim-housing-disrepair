import React, { useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { BRAND, REPAIR_ISSUES, type PageRoute } from '../data/disrepairData';

export type MockupId = 1 | 2 | 3;

interface SiteHeaderProps {
  mockupId: MockupId;
  currentPage: PageRoute;
  onNavigate: (page: PageRoute, issueId?: string) => void;
}

const NAV_ITEMS: { id: PageRoute; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'claims', label: 'Disrepair Claims' },
  { id: 'how-it-works', label: 'How It Works' },
  { id: 'testimonials', label: 'Client Stories' },
  { id: 'about', label: 'About Us' },
];

export const SiteHeader: React.FC<SiteHeaderProps> = ({
  mockupId,
  currentPage,
  onNavigate,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (page: PageRoute, issueId?: string) => {
    setMobileMenuOpen(false);
    onNavigate(page, issueId);
  };

  /* --------------------------------------------------------------------------
   * MOCKUP 2: Sharp Architectural Chambers Header (Top Utility Bar + Sharp Grid)
   * -------------------------------------------------------------------------- */
  if (mockupId === 2) {
    return (
      <div className="sticky top-0 z-40">
        <div className="bg-[#2E2B8C] text-white text-xs py-2 px-4 sm:px-6 border-b border-white/10">
          <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2">
            <span>Section 11 Landlord &amp; Tenant Act 1985 · No Win No Fee Specialists</span>
            <a
              href={`tel:${BRAND.phone.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-1.5 font-semibold text-[#A3D64A] hover:text-white tabular-nums"
            >
              <Phone className="w-3.5 h-3.5" />
              Freephone {BRAND.phone}
            </a>
          </div>
        </div>

        <header className="bg-white border-b border-slate-300 text-slate-900">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-8">
            <button
              type="button"
              onClick={() => handleNav('home')}
              className="shrink-0 flex items-center cursor-pointer"
              aria-label="Reclaim Housing Disrepair Home"
            >
              <img
                src={BRAND.logoLightBg}
                alt="Reclaim Housing Disrepair"
                className="h-11 sm:h-14 w-auto object-contain"
              />
            </button>

            <nav className="hidden lg:flex items-center divide-x divide-slate-200 text-sm font-medium text-slate-700">
              {NAV_ITEMS.map((item) => {
                const active = currentPage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNav(item.id)}
                    className={`px-4 py-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'text-[#2E2B8C] font-bold underline decoration-[#679917] decoration-2 underline-offset-8'
                        : 'hover:text-[#2E2B8C]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => handleNav('contact')}
                className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#2E2B8C] hover:bg-[#211E6B] rounded-none transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Book Consultation
              </button>
              <button
                type="button"
                aria-label="Toggle navigation menu"
                onClick={() => setMobileMenuOpen((p) => !p)}
                className="lg:hidden p-2.5 border border-slate-300 text-slate-800 hover:bg-slate-50 cursor-pointer"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {mobileMenuOpen && (
            <div className="lg:hidden border-t border-slate-300 bg-[#F3F4F1] px-4 py-4 space-y-1">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className="block w-full text-left px-3 py-2.5 text-sm font-medium text-slate-800 hover:bg-white border-b border-slate-200 last:border-b-0"
                >
                  {item.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => handleNav('check-eligibility')}
                className="w-full mt-3 px-4 py-3 text-sm font-semibold text-white bg-[#2E2B8C] text-center"
              >
                Check Claim Eligibility
              </button>
            </div>
          )}
        </header>
      </div>
    );
  }

  /* --------------------------------------------------------------------------
   * MOCKUP 3: Modern Indigo Bento & Portal Header (Dark #1B1960 + Quick Issues)
   * -------------------------------------------------------------------------- */
  if (mockupId === 3) {
    return (
      <div className="sticky top-0 z-40">
        <header className="bg-[#1B1960] border-b border-white/15 text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-8">
            <button
              type="button"
              onClick={() => handleNav('home')}
              className="shrink-0 flex items-center cursor-pointer"
              aria-label="Reclaim Housing Disrepair Home"
            >
              <img
                src={BRAND.logoDarkBg}
                alt="Reclaim Housing Disrepair"
                className="h-11 sm:h-14 w-auto object-contain"
              />
            </button>

            <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-white/85">
              {NAV_ITEMS.map((item) => {
                const active = currentPage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNav(item.id)}
                    className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                      active
                        ? 'text-white border-[#A3D64A] font-semibold'
                        : 'border-transparent hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => handleNav('check-eligibility')}
                className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#679917] hover:bg-[#568212] rounded-full transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Start 60s Claim
              </button>
              <button
                type="button"
                aria-label="Toggle navigation menu"
                onClick={() => setMobileMenuOpen((p) => !p)}
                className="lg:hidden p-2.5 rounded-xl border border-white/25 text-white hover:bg-white/10 cursor-pointer"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {mobileMenuOpen && (
            <div className="lg:hidden border-t border-white/15 bg-[#15134D] px-4 py-4 space-y-1.5">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className="block w-full text-left px-3.5 py-2.5 text-sm text-white/90 hover:bg-white/10 rounded-xl"
                >
                  {item.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => handleNav('contact')}
                className="block w-full text-left px-3.5 py-2.5 text-sm text-white/90 hover:bg-white/10 rounded-xl"
              >
                Contact Us
              </button>
              <button
                type="button"
                onClick={() => handleNav('check-eligibility')}
                className="w-full mt-2 px-4 py-3 text-sm font-semibold text-white bg-[#679917] rounded-full text-center"
              >
                Start 60s Claim
              </button>
            </div>
          )}
        </header>

        {/* Secondary Issue Quick-Jump Strip */}
        <div className="hidden md:block bg-[#252275] border-b border-white/10 text-white/85 text-xs">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2 flex items-center justify-between gap-4">
            <div className="flex items-center gap-5 overflow-x-auto">
              <span className="text-[#A3D64A] font-semibold whitespace-nowrap">Quick Claim Guides:</span>
              {REPAIR_ISSUES.map((issue) => (
                <button
                  key={issue.id}
                  type="button"
                  onClick={() => handleNav('claims', issue.id)}
                  className="hover:text-white transition-colors whitespace-nowrap cursor-pointer"
                >
                  {issue.shortLabel}
                </button>
              ))}
            </div>
            <a
              href={`tel:${BRAND.phone.replace(/\s+/g, '')}`}
              className="font-semibold text-white whitespace-nowrap tabular-nums hover:underline"
            >
              {BRAND.phone}
            </a>
          </div>
        </div>
      </div>
    );
  }

  /* --------------------------------------------------------------------------
   * MOCKUP 1: Classic Legal Trust Header (Crisp White + Green Action Button)
   * -------------------------------------------------------------------------- */
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-40 text-slate-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-8">
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="shrink-0 flex items-center cursor-pointer"
          aria-label="Reclaim Housing Disrepair Home"
        >
          <img
            src={BRAND.logoLightBg}
            alt="Reclaim Housing Disrepair"
            className="h-11 sm:h-14 w-auto object-contain"
          />
        </button>

        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-700">
          {NAV_ITEMS.map((item) => {
            const active = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                  active
                    ? 'text-[#2E2B8C] border-[#679917] font-semibold'
                    : 'border-transparent hover:text-[#2E2B8C] hover:border-slate-300'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNav('check-eligibility')}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#679917] hover:bg-[#568212] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Free Claim Check
          </button>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            onClick={() => setMobileMenuOpen((p) => !p)}
            className="lg:hidden p-2.5 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-1.5 shadow-lg">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNav(item.id)}
              className="block w-full text-left px-3.5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 rounded-lg"
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => handleNav('contact')}
            className="block w-full text-left px-3.5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 rounded-lg"
          >
            Contact Us
          </button>
          <button
            type="button"
            onClick={() => handleNav('check-eligibility')}
            className="w-full mt-2 px-4 py-3 text-sm font-semibold text-white bg-[#679917] rounded-lg text-center"
          >
            Start Free Claim Check
          </button>
        </div>
      )}
    </header>
  );
};
