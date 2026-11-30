import React, { useState } from 'react';
import { ArrowRight, Building2, Home, Scale, Star, UserCheck } from 'lucide-react';
import {
  IMAGES,
  LEGAL_PROCESS_STEPS,
  REPAIR_ISSUES,
  TESTIMONIALS,
  type LandlordOption,
  type PageRoute,
} from '../data/disrepairData';
import { ResilientImage } from './ResilientImage';
import { ClaimEligibilityForm } from './ClaimEligibilityForm';

interface HomeMockupTwoProps {
  onNavigate: (page: PageRoute, issueId?: string) => void;
}

export const HomeMockupTwo: React.FC<HomeMockupTwoProps> = ({ onNavigate }) => {
  const [quickLandlord, setQuickLandlord] = useState<LandlordOption['id'] | null>(null);

  const handleQuickStart = (id: LandlordOption['id']) => {
    setQuickLandlord(id);
    const el = document.getElementById('m2-consultation');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-white text-slate-900">
      {/* 50/50 Architectural Split-Bleed Hero (Sharp Edges, Warm Stone & Indigo Grid) */}
      <section className="border-b border-slate-300">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-12">
          {/* Left Editorial Column with Subtle Transparent Residential Backdrop */}
          <div className="relative lg:col-span-6 px-4 sm:px-6 lg:pr-12 py-12 sm:py-16 lg:py-20 flex flex-col justify-between bg-white overflow-hidden">
            <div className="absolute inset-0 pointer-events-none">
              <ResilientImage
                src={IMAGES.ukHomes}
                alt=""
                className="w-full h-full object-cover opacity-[0.06]"
              />
            </div>
            <div className="relative space-y-6">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#4F7810]">
                <Scale className="w-4 h-4" />
                <span>Chambers · Housing Litigation</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#2E2B8C] leading-[1.14] tracking-tight">
                Enforcing Your Statutory Right to a Safe, Dry Home
              </h1>

              <p className="text-base text-slate-600 leading-relaxed border-t border-slate-200 pt-5">
                We represent council and housing association tenants under <strong className="text-slate-900 font-semibold">Section 11 of the Landlord and Tenant Act 1985</strong>—forcing structural repairs and claiming compensation on a No Win No Fee basis.
              </p>
            </div>

            <div className="relative mt-8 pt-6 border-t border-slate-300">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
                Select Tenancy Type for Assessment
              </p>
              <div className="grid grid-cols-3 border border-slate-300 divide-x divide-slate-300">
                <button
                  type="button"
                  onClick={() => handleQuickStart('council')}
                  className="p-3.5 text-left hover:bg-[#F3F4F1] transition-colors cursor-pointer"
                >
                  <Building2 className="w-4 h-4 text-[#679917] mb-1.5" />
                  <div className="text-xs sm:text-sm font-bold text-[#2E2B8C]">Council</div>
                  <div className="text-[11px] text-slate-500">Begin →</div>
                </button>
                <button
                  type="button"
                  onClick={() => handleQuickStart('housing_association')}
                  className="p-3.5 text-left hover:bg-[#F3F4F1] transition-colors cursor-pointer"
                >
                  <Home className="w-4 h-4 text-[#679917] mb-1.5" />
                  <div className="text-xs sm:text-sm font-bold text-[#2E2B8C]">Housing Assoc.</div>
                  <div className="text-[11px] text-slate-500">Begin →</div>
                </button>
                <button
                  type="button"
                  onClick={() => handleQuickStart('private')}
                  className="p-3.5 text-left hover:bg-[#F3F4F1] transition-colors cursor-pointer"
                >
                  <UserCheck className="w-4 h-4 text-[#2E2B8C] mb-1.5" />
                  <div className="text-xs sm:text-sm font-bold text-[#2E2B8C]">Private</div>
                  <div className="text-[11px] text-slate-500">Check →</div>
                </button>
              </div>
            </div>
          </div>

          {/* Right Architectural Photo Grid */}
          <div className="lg:col-span-6 border-t lg:border-t-0 lg:border-l border-slate-300 bg-[#F3F4F1] grid grid-cols-2">
            <div className="col-span-2 aspect-[16/9] overflow-hidden border-b border-slate-300">
              <ResilientImage
                src={IMAGES.heroSolicitor}
                alt="Reclaim Housing Disrepair legal team reviewing property claim with tenant"
                fallbackTitle="Specialist Legal Consultation"
              />
            </div>
            <div className="aspect-[4/3] overflow-hidden border-r border-slate-300">
              <ResilientImage
                src={IMAGES.surveyorInspection}
                alt="Independent RICS surveyor testing damp wall"
                fallbackTitle="RICS Surveyor"
              />
            </div>
            <div className="bg-[#2E2B8C] text-white p-5 sm:p-6 flex flex-col justify-between">
              <span className="text-xs font-semibold text-[#A3D64A] uppercase tracking-wider">
                Pre-Action Protocol
              </span>
              <div>
                <div className="text-2xl sm:text-3xl font-bold tabular-nums">20 Days</div>
                <p className="text-xs text-white/80 mt-1">
                  Statutory landlord response window once formal Letter of Claim is served.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('how-it-works')}
                className="text-xs font-semibold text-white underline underline-offset-4 text-left cursor-pointer"
              >
                Read Section 11 Protocol →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Architectural Horizontal Matrix: Disrepair Categories */}
      <section className="bg-[#F3F4F1] border-b border-slate-300 py-14 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4 pb-6 border-b border-slate-300">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#4F7810]">
                Practice Scope
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#2E2B8C] mt-1">
                Statutory Repair Categories
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('claims')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#2E2B8C] hover:underline cursor-pointer"
            >
              Open Full Disrepair Directory
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="mt-8 grid md:grid-cols-3 border border-slate-300 bg-white divide-y md:divide-y-0 md:divide-x divide-slate-300">
            {REPAIR_ISSUES.slice(0, 3).map((issue, idx) => (
              <button
                key={issue.id}
                type="button"
                onClick={() => onNavigate('claims', issue.id)}
                className="group text-left flex flex-col justify-between hover:bg-[#F8FAFC] transition-colors cursor-pointer"
              >
                <div>
                  <div className="aspect-[4/3] overflow-hidden border-b border-slate-300">
                    <ResilientImage
                      src={issue.image!}
                      alt={issue.imageAlt || issue.label}
                      fallbackTitle={issue.label}
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <span className="text-xs font-bold text-[#4F7810] tabular-nums">0{idx + 1}.</span>
                    <h3 className="text-lg font-bold text-[#2E2B8C] mt-1">{issue.label}</h3>
                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">{issue.summary}</p>
                  </div>
                </div>
                <div className="px-6 pb-5 text-xs font-semibold text-[#2E2B8C]">
                  View Legal Basis →
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Numbered Index: 4-Step Legal Enforcement */}
      <section className="py-14 sm:py-20 bg-white border-b border-slate-300">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl pb-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#4F7810]">
              Litigation Workflow
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#2E2B8C] mt-1">
              Four Stages From Initial Assessment to Repaired Home
            </h2>
          </div>

          <div className="border-t border-slate-300 divide-y divide-slate-300">
            {LEGAL_PROCESS_STEPS.map((step) => (
              <div
                key={step.number}
                className="py-6 sm:py-8 grid md:grid-cols-12 gap-4 items-baseline"
              >
                <div className="md:col-span-2 text-3xl sm:text-4xl font-bold text-[#2E2B8C]/25 tabular-nums">
                  {step.number}
                </div>
                <div className="md:col-span-4">
                  <h3 className="text-lg sm:text-xl font-bold text-[#2E2B8C]">{step.title}</h3>
                  <span className="text-xs font-semibold text-[#4F7810] mt-1 block">
                    {step.timeframe}
                  </span>
                </div>
                <div className="md:col-span-6 text-sm sm:text-base text-slate-600 leading-relaxed">
                  {step.description}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Horizontal Case Ledger Testimonials */}
      <section className="py-14 sm:py-20 bg-[#F3F4F1] border-b border-slate-300">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-300">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#4F7810]">
                Case Ledger
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#2E2B8C] mt-1">
                Verified Tenant Settlements
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex text-[#679917]">
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star key={n} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <button
                type="button"
                onClick={() => onNavigate('testimonials')}
                className="text-sm font-semibold text-[#2E2B8C] hover:underline cursor-pointer"
              >
                All Cases →
              </button>
            </div>
          </div>

          <div className="mt-8 space-y-4">
            {TESTIMONIALS.slice(0, 3).map((item) => (
              <div
                key={item.id}
                className="bg-white border border-slate-300 p-6 grid lg:grid-cols-12 gap-6 items-center"
              >
                <div className="lg:col-span-3 border-b lg:border-b-0 lg:border-r border-slate-200 pb-4 lg:pb-0 lg:pr-6">
                  <div className="text-xl font-bold text-[#4F7810] tabular-nums">
                    {item.compensation}
                  </div>
                  <div className="text-sm font-bold text-[#2E2B8C] mt-1">{item.name}</div>
                  <div className="text-xs text-slate-500 mt-0.5">{item.location}</div>
                </div>
                <div className="lg:col-span-9 space-y-2">
                  <div className="text-sm font-bold text-slate-900">
                    {item.issue} · <span className="font-normal text-slate-500">{item.landlordContext}</span>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">“{item.quote}”</p>
                  <p className="text-xs font-semibold text-[#4F7810]">{item.repairOutcome}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sharp Consultation Desk */}
      <section id="m2-consultation" className="py-14 sm:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#4F7810]">
              Direct Case Assessment
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#2E2B8C]">
              Instruct Our Housing Litigation Team
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Submit your landlord type, repair defects, and reporting timeline. A specialist advisor will review your Section 11 position the same day.
            </p>
            <div className="border border-slate-300 bg-[#F3F4F1] p-5 space-y-2 text-sm text-slate-700">
              <div className="font-bold text-[#2E2B8C]">No Win, No Fee Assurance</div>
              <p className="text-xs sm:text-sm text-slate-600">
                Zero upfront surveyor or legal charges. Your secure or assured tenancy remains protected throughout.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ClaimEligibilityForm
              mockupId={2}
              variant="chamber"
              preselectedLandlord={quickLandlord}
            />
          </div>
        </div>
      </section>
    </div>
  );
};
