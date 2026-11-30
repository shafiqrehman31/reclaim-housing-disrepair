import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Scale } from 'lucide-react';
import { REPAIR_ISSUES, type PageRoute } from '../data/disrepairData';
import { ResilientImage } from '../components/ResilientImage';
import { PropertyDisrepairDiagram } from '../components/PropertyDisrepairDiagram';
import type { MockupId } from '../components/SiteHeader';

interface DisrepairClaimsPageProps {
  mockupId?: MockupId;
  initialIssueId?: string | null;
  onNavigate: (page: PageRoute, issueId?: string) => void;
}

export const DisrepairClaimsPage: React.FC<DisrepairClaimsPageProps> = ({
  mockupId = 1,
  initialIssueId = null,
  onNavigate,
}) => {
  const [selectedId, setSelectedId] = useState<string>(initialIssueId || REPAIR_ISSUES[0].id);

  useEffect(() => {
    if (initialIssueId && REPAIR_ISSUES.some((i) => i.id === initialIssueId)) {
      setSelectedId(initialIssueId);
    }
  }, [initialIssueId]);

  const activeIssue = REPAIR_ISSUES.find((i) => i.id === selectedId) ?? REPAIR_ISSUES[0];

  const cardRadius =
    mockupId === 2 ? 'rounded-none border-slate-300' : mockupId === 3 ? 'rounded-3xl border-slate-200' : 'rounded-2xl border-slate-200';
  const btnRadius =
    mockupId === 2 ? 'rounded-none' : mockupId === 3 ? 'rounded-full' : 'rounded-lg';
  const surfaceBg =
    mockupId === 2 ? 'bg-[#F3F4F1]' : mockupId === 3 ? 'bg-[#EEF2FF]' : 'bg-[#F8FAFC]';

  return (
    <div>
      {/* Page Hero Banner */}
      <section
        className={`relative overflow-hidden py-12 sm:py-16 ${
          mockupId === 2
            ? 'bg-[#F3F4F1] text-slate-900 border-b border-slate-300'
            : mockupId === 3
            ? 'bg-[#1B1960] text-white'
            : 'bg-[#2E2B8C] text-white'
        }`}
      >
        <div className="absolute inset-0 pointer-events-none">
          <ResilientImage
            src="/src/assets/images/uk_residential_homes_1796051757076.jpg"
            alt=""
            className={`w-full h-full object-cover ${mockupId === 2 ? 'opacity-[0.08]' : 'opacity-20'}`}
          />
        </div>
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
          <p className={`text-sm font-semibold ${mockupId === 2 ? 'text-[#4F7810]' : 'text-[#A3D64A]'}`}>
            Types of Housing Disrepair · Section 11 Claims
          </p>
          <h1 className={`text-3xl sm:text-4xl font-bold mt-2 max-w-3xl ${mockupId === 2 ? 'text-[#2E2B8C]' : ''}`}>
            Disrepair Issues Your Landlord Is Legally Required to Fix
          </h1>
          <p className={`text-base mt-3 max-w-2xl leading-relaxed ${mockupId === 2 ? 'text-slate-600' : 'text-white/85'}`}>
            Select a disrepair category below to review common warning signs, statutory landlord responsibilities, and how to force permanent repairs on a No Win No Fee basis.
          </p>
        </div>
      </section>

      {/* Interactive Category Explorer */}
      <section className={`py-12 sm:py-16 border-b border-slate-200 ${surfaceBg}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap gap-2 pb-8 border-b border-slate-200" role="tablist" aria-label="Disrepair Categories">
            {REPAIR_ISSUES.map((issue) => {
              const active = issue.id === activeIssue.id;
              return (
                <button
                  key={issue.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedId(issue.id)}
                  className={`px-4 py-2.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${btnRadius} ${
                    active
                      ? mockupId === 3
                        ? 'bg-[#1B1960] text-white'
                        : 'bg-[#2E2B8C] text-white'
                      : 'bg-white border border-slate-200 text-slate-700 hover:border-[#2E2B8C]/50'
                  }`}
                >
                  {issue.label}
                </button>
              );
            })}
          </div>

          <div className="mt-8 grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-5">
              <div className={`overflow-hidden border aspect-[4/3] bg-white ${cardRadius}`}>
                <ResilientImage
                  src={activeIssue.image!}
                  alt={activeIssue.imageAlt || activeIssue.label}
                  fallbackTitle={activeIssue.label}
                />
              </div>
              <div className={`mt-4 bg-white border p-4 flex items-start gap-3 ${cardRadius}`}>
                <Scale className="w-5 h-5 text-[#2E2B8C] shrink-0 mt-0.5" />
                <div className="text-xs sm:text-sm text-slate-600">
                  <span className="font-semibold text-[#2E2B8C] block">Statutory Obligation</span>
                  {activeIssue.legalBasis}
                </div>
              </div>
            </div>

            <div className={`lg:col-span-7 bg-white border p-6 sm:p-8 space-y-6 ${cardRadius}`}>
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#2E2B8C]">{activeIssue.label}</h2>
                <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
                  {activeIssue.detailedGuide}
                </p>
              </div>

              <div>
                <h3 className="text-base font-bold text-slate-900 mb-3">
                  Common Qualifying Signs in Your Property
                </h3>
                <ul className="space-y-2.5">
                  {activeIssue.symptoms.map((sym) => (
                    <li key={sym} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-[#679917] shrink-0 mt-0.5" />
                      <span>{sym}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs sm:text-sm text-slate-500">
                  No Win No Fee · Free RICS Surveyor Inspection
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate('check-eligibility', activeIssue.id)}
                  className={`inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#679917] hover:bg-[#568212] transition-colors cursor-pointer ${btnRadius}`}
                >
                  Check Eligibility for {activeIssue.shortLabel}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-sm font-semibold text-[#4F7810]">Property Coverage Map</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#2E2B8C] mt-1">
              What Section 11 Covers Inside &amp; Outside Your Home
            </h2>
          </div>
          <div className={`border p-5 sm:p-8 ${surfaceBg} ${cardRadius}`}>
            <PropertyDisrepairDiagram />
          </div>
        </div>
      </section>
    </div>
  );
};
