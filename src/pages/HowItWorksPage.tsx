import React, { useState } from 'react';
import { ArrowRight, ChevronDown, FileCheck2, Gavel, ShieldCheck } from 'lucide-react';
import { FAQS, IMAGES, LEGAL_PROCESS_STEPS, type PageRoute } from '../data/disrepairData';
import { ResilientImage } from '../components/ResilientImage';
import type { MockupId } from '../components/SiteHeader';

interface HowItWorksPageProps {
  mockupId?: MockupId;
  onNavigate: (page: PageRoute) => void;
}

export const HowItWorksPage: React.FC<HowItWorksPageProps> = ({
  mockupId = 1,
  onNavigate,
}) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const cardRadius =
    mockupId === 2 ? 'rounded-none border-slate-300' : mockupId === 3 ? 'rounded-3xl border-slate-200' : 'rounded-2xl border-slate-200';
  const btnRadius =
    mockupId === 2 ? 'rounded-none' : mockupId === 3 ? 'rounded-full' : 'rounded-lg';
  const surfaceBg =
    mockupId === 2 ? 'bg-[#F3F4F1]' : mockupId === 3 ? 'bg-[#EEF2FF]' : 'bg-[#F8FAFC]';

  return (
    <div>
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
            src={IMAGES.surveyorInspection}
            alt=""
            className={`w-full h-full object-cover ${mockupId === 2 ? 'opacity-[0.08]' : 'opacity-20'}`}
          />
        </div>
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
          <p className={`text-sm font-semibold ${mockupId === 2 ? 'text-[#4F7810]' : 'text-[#A3D64A]'}`}>
            Legal Process &amp; Tenant Protections
          </p>
          <h1 className={`text-3xl sm:text-4xl font-bold mt-2 max-w-3xl ${mockupId === 2 ? 'text-[#2E2B8C]' : ''}`}>
            How We Force Repairs &amp; Win Compensation Under Section 11
          </h1>
          <p className={`text-base mt-3 max-w-2xl leading-relaxed ${mockupId === 2 ? 'text-slate-600' : 'text-white/85'}`}>
            A clear, four-stage legal process designed to compel your council or housing association to restore safe living conditions.
          </p>
        </div>
      </section>

      <section className={`py-14 sm:py-20 border-b border-slate-200 ${surfaceBg}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {LEGAL_PROCESS_STEPS.map((step) => (
              <div key={step.number} className={`bg-white border p-6 flex flex-col justify-between ${cardRadius}`}>
                <div>
                  <div className="flex items-center justify-between text-xs font-semibold text-[#4F7810]">
                    <span className="text-xl font-bold tabular-nums">{step.number}.</span>
                    <span>{step.timeframe}</span>
                  </div>
                  <h2 className="text-lg font-bold text-[#2E2B8C] mt-3">{step.title}</h2>
                  <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <div className={`overflow-hidden border aspect-[4/3] ${cardRadius}`}>
              <ResilientImage
                src={IMAGES.surveyorInspection}
                alt="Independent RICS surveyor using a damp moisture meter inside a tenant property"
                fallbackTitle="RICS Housing Inspection"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <p className="text-sm font-semibold text-[#4F7810]">Stage 02 In Detail</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#2E2B8C]">
              Why Independent Surveyor Reports Win Claims
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Our independent RICS surveyors inspect the actual building fabric—roofing, pointing, damp-proof courses, plumbing, and ventilation—creating court-compliant evidence that landlords cannot dismiss.
            </p>
            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              <div className={`p-4 border ${surfaceBg} ${cardRadius}`}>
                <div className="font-bold text-[#2E2B8C] text-sm">Schedule of Works</div>
                <p className="text-xs text-slate-600 mt-1">
                  Itemises every repair required to make your home safe and dry.
                </p>
              </div>
              <div className={`p-4 border ${surfaceBg} ${cardRadius}`}>
                <div className="font-bold text-[#2E2B8C] text-sm">£0 Surveyor Fee</div>
                <p className="text-xs text-slate-600 mt-1">
                  Covered under your No Win No Fee arrangement with no upfront cost.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={`py-14 sm:py-20 border-b border-slate-200 ${surfaceBg}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid md:grid-cols-3 gap-6">
          <div className={`bg-white border p-6 space-y-3 ${cardRadius}`}>
            <Gavel className="w-6 h-6 text-[#2E2B8C]" />
            <h3 className="text-lg font-bold text-[#2E2B8C]">Section 11 Act 1985</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Requires landlords to keep structure, exterior, heating, water, and sanitation in proper repair.
            </p>
          </div>
          <div className={`bg-white border p-6 space-y-3 ${cardRadius}`}>
            <FileCheck2 className="w-6 h-6 text-[#679917]" />
            <h3 className="text-lg font-bold text-[#2E2B8C]">Fitness for Habitation 2018</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Empowers tenants when severe damp, black mould, or hazards make a property unsafe.
            </p>
          </div>
          <div className={`bg-white border p-6 space-y-3 ${cardRadius}`}>
            <ShieldCheck className="w-6 h-6 text-[#2E2B8C]" />
            <h3 className="text-lg font-bold text-[#2E2B8C]">Awaab’s Law &amp; No Win No Fee</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Strict deadlines for hazardous mould backed by zero-upfront-cost legal representation.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#2E2B8C] text-center">
            Frequently Asked Legal Questions
          </h2>
          <div className="mt-8 space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question} className={`border overflow-hidden ${cardRadius}`}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 bg-white hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    <span className="font-semibold text-sm sm:text-base text-slate-900">
                      {faq.question}
                    </span>
                    <ChevronDown className={`w-5 h-5 text-[#2E2B8C] shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 pt-3 text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => onNavigate('check-eligibility')}
              className={`inline-flex items-center gap-2 px-7 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#679917] hover:bg-[#568212] transition-colors cursor-pointer ${btnRadius}`}
            >
              Start Your Free Eligibility Check
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
