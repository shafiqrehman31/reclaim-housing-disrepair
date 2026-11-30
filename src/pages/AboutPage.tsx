import React from 'react';
import { ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { BRAND, IMAGES, type PageRoute } from '../data/disrepairData';
import { ResilientImage } from '../components/ResilientImage';
import type { MockupId } from '../components/SiteHeader';

interface AboutPageProps {
  mockupId?: MockupId;
  onNavigate: (page: PageRoute) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ mockupId = 1, onNavigate }) => {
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
            src={IMAGES.ukHomes}
            alt=""
            className={`w-full h-full object-cover ${mockupId === 2 ? 'opacity-[0.08]' : 'opacity-20'}`}
          />
        </div>
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
          <p className={`text-sm font-semibold ${mockupId === 2 ? 'text-[#4F7810]' : 'text-[#A3D64A]'}`}>
            About {BRAND.name} · {BRAND.domain}
          </p>
          <h1 className={`text-3xl sm:text-4xl font-bold mt-2 max-w-3xl ${mockupId === 2 ? 'text-[#2E2B8C]' : ''}`}>
            Dedicated Legal Representation for UK Social Housing Tenants
          </h1>
          <p className={`text-base mt-3 max-w-2xl leading-relaxed ${mockupId === 2 ? 'text-slate-600' : 'text-white/85'}`}>
            We exist to level the playing field between individual tenants and large local authorities or housing associations that ignore urgent repair obligations.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-sm font-semibold text-[#4F7810]">Our Legal Mission</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#2E2B8C]">
              Ensuring Every Tenant Receives the Living Standards They Are Legally Entitled To
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              At Reclaim Housing Disrepair, our housing litigation specialists combine independent RICS surveying expertise with strict enforcement of Section 11 of the Landlord and Tenant Act 1985—forcing landlords to complete lasting structural repairs while pursuing fair financial compensation on a No Win No Fee basis.
            </p>
            <div className="pt-2 space-y-2.5 text-sm text-slate-700">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#679917] shrink-0" />
                <span>Specialist focus on Council &amp; Housing Association tenancies</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#679917] shrink-0" />
                <span>Nationwide panel of independent RICS-accredited housing surveyors</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#679917] shrink-0" />
                <span>Plain-English guidance with transparent No Win No Fee terms</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className={`overflow-hidden border aspect-[16/10] ${cardRadius}`}>
              <ResilientImage
                src={IMAGES.ukHomes}
                alt="British terraced social housing street protected under UK housing disrepair law"
                fallbackTitle="UK Housing Advocacy"
              />
            </div>
          </div>
        </div>
      </section>

      <section className={`py-14 sm:py-20 ${surfaceBg}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-3 gap-6">
            <div className={`bg-white border p-6 space-y-2.5 ${cardRadius}`}>
              <ShieldCheck className="w-6 h-6 text-[#679917]" />
              <h3 className="text-lg font-bold text-[#2E2B8C]">Zero Upfront Financial Risk</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Every qualifying claim is handled under a transparent No Win No Fee agreement so cost never blocks access to justice.
              </p>
            </div>
            <div className={`bg-white border p-6 space-y-2.5 ${cardRadius}`}>
              <ShieldCheck className="w-6 h-6 text-[#2E2B8C]" />
              <h3 className="text-lg font-bold text-[#2E2B8C]">Repairs Come First</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Our primary objective is always forcing your landlord to complete thorough, permanent repairs—alongside claiming compensation.
              </p>
            </div>
            <div className={`bg-white border p-6 space-y-2.5 ${cardRadius}`}>
              <ShieldCheck className="w-6 h-6 text-[#679917]" />
              <h3 className="text-lg font-bold text-[#2E2B8C]">Protected Tenancy Rights</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                We explain every protection clearly so you proceed with confidence that your tenancy remains secure.
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('check-eligibility')}
              className={`inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#679917] hover:bg-[#568212] transition-colors cursor-pointer ${btnRadius}`}
            >
              Start Free Eligibility Check
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className={`px-6 py-3 text-sm font-semibold text-[#2E2B8C] bg-white border border-slate-300 hover:bg-slate-50 transition-colors cursor-pointer ${btnRadius}`}
            >
              Contact Our Legal Team
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
