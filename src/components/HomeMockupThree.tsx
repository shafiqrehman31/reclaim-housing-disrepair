import React from 'react';
import { ArrowRight, CheckCircle2, ShieldCheck, Star } from 'lucide-react';
import {
  IMAGES,
  LEGAL_PROCESS_STEPS,
  REPAIR_ISSUES,
  TESTIMONIALS,
  type PageRoute,
} from '../data/disrepairData';
import { ClaimEligibilityForm } from './ClaimEligibilityForm';
import { ResilientImage } from './ResilientImage';

interface HomeMockupThreeProps {
  onNavigate: (page: PageRoute, issueId?: string) => void;
}

export const HomeMockupThree: React.FC<HomeMockupThreeProps> = ({ onNavigate }) => {
  return (
    <div className="bg-[#EEF2FF] text-slate-900">
      {/* Dark Indigo Portal Hero Wrapping Centered Interactive Wizard */}
      <section className="relative bg-[#1B1960] text-white pt-10 sm:pt-14 pb-16 sm:pb-20 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <ResilientImage
            src={IMAGES.ukHomes}
            alt="UK council and housing association residential street"
            className="w-full h-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1B1960]/90 via-[#252275]/85 to-[#2E2B8C]" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
            <p className="text-xs sm:text-sm font-semibold text-[#A3D64A]">
              Guided Housing Disrepair Portal · No Win No Fee
            </p>
            <h1 className="text-2xl sm:text-4xl lg:text-[44px] font-bold mt-2 leading-tight">
              Check If You Can Force Repairs &amp; Claim Compensation
            </h1>
            <p className="text-sm sm:text-base text-white/80 mt-3 leading-relaxed">
              Answer 3 quick questions about your landlord, disrepair issues, and reporting date for an immediate eligibility check.
            </p>
          </div>

          <ClaimEligibilityForm mockupId={3} variant="portal" />

          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm text-white/80">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#A3D64A]" />
              Zero Upfront Cost
            </span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#A3D64A]" />
              Independent RICS Surveyor Included
            </span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#A3D64A]" />
              Section 11 Enforcement
            </span>
          </div>
        </div>
      </section>

      {/* Asymmetric Bento Grid: Disrepair Categories + Documentary Photos */}
      <section className="py-14 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-sm font-semibold text-[#4F7810]">Interactive Bento Directory</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1B1960] mt-1">
                What Your Landlord Must Repair
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('claims')}
              className="px-5 py-2.5 rounded-full bg-white text-[#1B1960] text-xs sm:text-sm font-semibold border border-slate-200 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              Open Full Repair Guides →
            </button>
          </div>

          {/* Bento Grid */}
          <div className="grid md:grid-cols-12 gap-5">
            {/* Marquee Wide Card: Damp & Mould */}
            <button
              type="button"
              onClick={() => onNavigate('claims', 'damp_mould')}
              className="md:col-span-7 group relative rounded-3xl overflow-hidden bg-[#1B1960] text-white text-left min-h-[300px] flex flex-col justify-end cursor-pointer"
            >
              <ResilientImage
                src={IMAGES.dampMould}
                alt="Black mould and damp staining around residential window"
                fallbackTitle="Damp & Mould"
                className="absolute inset-0 w-full h-full object-cover opacity-55 group-hover:scale-[1.03] transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#15134D] via-[#15134D]/65 to-transparent" />
              <div className="relative p-6 sm:p-8 space-y-2">
                <span className="text-xs font-semibold text-[#A3D64A]">
                  Awaab’s Law &amp; Section 11
                </span>
                <h3 className="text-2xl font-bold">Damp &amp; Black Mould</h3>
                <p className="text-sm text-white/85 max-w-lg">
                  {REPAIR_ISSUES[0].summary}
                </p>
              </div>
            </button>

            {/* Tall Side Card: Active Leaks */}
            <button
              type="button"
              onClick={() => onNavigate('claims', 'active_leaks')}
              className="md:col-span-5 group bg-white rounded-3xl overflow-hidden border border-slate-200/80 text-left flex flex-col justify-between cursor-pointer hover:border-[#2E2B8C]/40 transition-colors"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <ResilientImage
                  src={IMAGES.activeLeak}
                  alt="Active leak and ceiling damage"
                  fallbackTitle="Active Leaks"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-[#1B1960]">Active Leaks &amp; Water Damage</h3>
                <p className="text-sm text-slate-600 mt-1.5">{REPAIR_ISSUES[1].summary}</p>
              </div>
            </button>

            {/* Bottom 3 Bento Cards */}
            <button
              type="button"
              onClick={() => onNavigate('claims', 'broken_heating')}
              className="md:col-span-4 group bg-white rounded-3xl overflow-hidden border border-slate-200/80 text-left flex flex-col cursor-pointer hover:border-[#2E2B8C]/40 transition-colors"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <ResilientImage
                  src={IMAGES.heatingBoiler}
                  alt="Boiler and central heating inspection"
                  fallbackTitle="Broken Heating"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
              </div>
              <div className="p-5">
                <h3 className="text-base font-bold text-[#1B1960]">Broken Heating &amp; Boiler</h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">{REPAIR_ISSUES[2].summary}</p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('claims', 'faulty_electrics')}
              className="md:col-span-4 bg-[#679917] text-white rounded-3xl p-6 text-left flex flex-col justify-between cursor-pointer hover:bg-[#568212] transition-colors"
            >
              <div>
                <span className="text-xs font-semibold text-white/85">Safety Standards</span>
                <h3 className="text-xl font-bold mt-2">Faulty Electrics &amp; Wiring</h3>
                <p className="text-sm text-white/90 mt-2 leading-relaxed">
                  {REPAIR_ISSUES[3].summary}
                </p>
              </div>
              <div className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold">
                Check Electrics Claim <ArrowRight className="w-4 h-4" />
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('claims', 'structural_damage')}
              className="md:col-span-4 bg-white rounded-3xl p-6 border border-slate-200/80 text-left flex flex-col justify-between cursor-pointer hover:border-[#2E2B8C]/40 transition-colors"
            >
              <div>
                <span className="text-xs font-semibold text-[#4F7810]">Section 11(1)(a)</span>
                <h3 className="text-xl font-bold text-[#1B1960] mt-2">Structural Damage</h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                  {REPAIR_ISSUES[4].summary}
                </p>
              </div>
              <div className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold text-[#1B1960]">
                Explore Structural Guide <ArrowRight className="w-4 h-4" />
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* Dark Bento Showcase: RICS Surveyor + 4-Step Process */}
      <section className="pb-14 sm:pb-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="bg-[#1B1960] text-white rounded-3xl p-6 sm:p-10 grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden aspect-[4/3] border border-white/15">
                <ResilientImage
                  src={IMAGES.surveyorInspection}
                  alt="Independent RICS surveyor taking moisture readings"
                  fallbackTitle="Independent Surveyor"
                />
              </div>
            </div>
            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs font-semibold text-[#A3D64A]">No Win No Fee Enforcement</p>
              <h2 className="text-2xl sm:text-3xl font-bold">
                Independent Surveyor Evidence &amp; Formal Legal Action
              </h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {LEGAL_PROCESS_STEPS.map((step) => (
                  <div key={step.number} className="bg-white/8 border border-white/10 rounded-2xl p-4">
                    <div className="text-xs font-bold text-[#A3D64A] tabular-nums">
                      {step.number}. {step.timeframe}
                    </div>
                    <div className="font-semibold text-sm mt-1">{step.title}</div>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={() => onNavigate('how-it-works')}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#679917] hover:bg-[#568212] rounded-full transition-colors cursor-pointer"
              >
                See How It Works
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Strip */}
      <section className="py-14 sm:py-16 bg-white rounded-t-3xl border-t border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div>
              <p className="text-sm font-semibold text-[#4F7810]">Client Settlements</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1B1960] mt-1">
                Trusted by UK Council &amp; Housing Association Tenants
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
                className="text-sm font-semibold text-[#1B1960] hover:underline cursor-pointer"
              >
                All Stories →
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.slice(0, 3).map((item) => (
              <div key={item.id} className="bg-[#EEF2FF]/60 border border-slate-200 rounded-3xl p-6 flex flex-col justify-between">
                <div>
                  <div className="text-lg font-bold text-[#4F7810] tabular-nums">{item.compensation}</div>
                  <h3 className="font-bold text-[#1B1960] text-base mt-1">{item.issue}</h3>
                  <p className="text-sm text-slate-600 mt-3 leading-relaxed">“{item.quote}”</p>
                </div>
                <div className="mt-5 pt-4 border-t border-slate-200 text-xs text-slate-500">
                  <strong className="text-slate-900 text-sm block">{item.name}</strong>
                  <span>{item.location} · {item.repairOutcome}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
