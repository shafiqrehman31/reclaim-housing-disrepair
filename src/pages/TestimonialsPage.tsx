import React, { useState } from 'react';
import { ArrowRight, Star } from 'lucide-react';
import { IMAGES, TESTIMONIALS, type PageRoute } from '../data/disrepairData';
import { ResilientImage } from '../components/ResilientImage';
import type { MockupId } from '../components/SiteHeader';

interface TestimonialsPageProps {
  mockupId?: MockupId;
  onNavigate: (page: PageRoute) => void;
}

export const TestimonialsPage: React.FC<TestimonialsPageProps> = ({
  mockupId = 1,
  onNavigate,
}) => {
  const [filter, setFilter] = useState<'all' | 'council' | 'housing_association'>('all');

  const filtered =
    filter === 'all'
      ? TESTIMONIALS
      : TESTIMONIALS.filter((item) => item.landlordType === filter);

  const cardRadius =
    mockupId === 2 ? 'rounded-none border-slate-300' : mockupId === 3 ? 'rounded-3xl border-slate-200' : 'rounded-2xl border-slate-200';
  const btnRadius =
    mockupId === 2 ? 'rounded-none' : mockupId === 3 ? 'rounded-full' : 'rounded-lg';
  const surfaceBg =
    mockupId === 2 ? 'bg-[#F3F4F1]' : mockupId === 3 ? 'bg-[#EEF2FF]' : 'bg-[#F8FAFC]';

  return (
    <div>
      <section
        className={`py-12 sm:py-16 ${
          mockupId === 2
            ? 'bg-[#F3F4F1] text-slate-900 border-b border-slate-300'
            : mockupId === 3
            ? 'bg-[#1B1960] text-white'
            : 'bg-[#2E2B8C] text-white'
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-3">
            <p className={`text-sm font-semibold ${mockupId === 2 ? 'text-[#4F7810]' : 'text-[#A3D64A]'}`}>
              Verified Client Outcomes · England &amp; Wales
            </p>
            <h1 className={`text-3xl sm:text-4xl font-bold ${mockupId === 2 ? 'text-[#2E2B8C]' : ''}`}>
              Real Repairs Completed &amp; Compensation Awarded
            </h1>
            <p className={`text-base leading-relaxed max-w-2xl ${mockupId === 2 ? 'text-slate-600' : 'text-white/85'}`}>
              See how Reclaim Housing Disrepair has helped council and housing association tenants force overdue building works and recover damages.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className={`overflow-hidden border aspect-[16/9] ${mockupId === 2 ? 'rounded-none border-slate-300' : 'rounded-2xl border-white/15'}`}>
              <ResilientImage
                src={IMAGES.heroSolicitor}
                alt="Reclaim Housing Disrepair legal specialist reviewing case outcome with tenant"
                fallbackTitle="Client Consultation"
              />
            </div>
          </div>
        </div>
      </section>

      <section className={`py-12 sm:py-16 ${surfaceBg}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-slate-200">
            <div className={`inline-flex items-center gap-1 p-1 bg-slate-200/70 ${mockupId === 2 ? 'rounded-none' : 'rounded-lg'}`}>
              <button
                type="button"
                onClick={() => setFilter('all')}
                className={`px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  mockupId === 2 ? 'rounded-none' : 'rounded-md'
                } ${filter === 'all' ? 'bg-white text-[#2E2B8C] shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
              >
                All Tenants ({TESTIMONIALS.length})
              </button>
              <button
                type="button"
                onClick={() => setFilter('council')}
                className={`px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  mockupId === 2 ? 'rounded-none' : 'rounded-md'
                } ${filter === 'council' ? 'bg-white text-[#2E2B8C] shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
              >
                Council Tenants
              </button>
              <button
                type="button"
                onClick={() => setFilter('housing_association')}
                className={`px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  mockupId === 2 ? 'rounded-none' : 'rounded-md'
                } ${filter === 'housing_association' ? 'bg-white text-[#2E2B8C] shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
              >
                Housing Association
              </button>
            </div>

            <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
              <div className="flex text-[#679917]">
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star key={n} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <span>4.9/5 Verified Tenant Feedback</span>
            </div>
          </div>

          <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((item) => (
              <article key={item.id} className={`bg-white border p-6 flex flex-col justify-between ${cardRadius}`}>
                <div>
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
                    <span className="text-xs font-medium text-slate-500">{item.location}</span>
                    <span className="text-sm font-bold text-[#4F7810] tabular-nums">{item.compensation}</span>
                  </div>
                  <h2 className="text-base font-bold text-[#2E2B8C] mt-4">{item.issue}</h2>
                  <p className="text-sm text-slate-600 mt-3 leading-relaxed">“{item.quote}”</p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100 space-y-1 text-xs text-slate-500">
                  <div className="font-semibold text-slate-900 text-sm">{item.name}</div>
                  <div>{item.landlordContext}</div>
                  <div className="text-[#4F7810] font-medium pt-0.5">{item.repairOutcome}</div>
                </div>
              </article>
            ))}
          </div>

          <div className={`mt-12 bg-[#2E2B8C] text-white p-6 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 ${cardRadius}`}>
            <div>
              <h3 className="text-xl sm:text-2xl font-bold">
                Experiencing similar disrepair in your rented home?
              </h3>
              <p className="text-sm text-white/80 mt-1">
                Find out in 60 seconds if you qualify for repairs and No Win No Fee compensation.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('check-eligibility')}
              className={`inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#679917] hover:bg-[#568212] transition-colors cursor-pointer whitespace-nowrap shrink-0 ${btnRadius}`}
            >
              Check Eligibility Free
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
