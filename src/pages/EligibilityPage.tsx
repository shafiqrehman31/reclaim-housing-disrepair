import React from 'react';
import { CheckCircle2, Lock, Phone, ShieldCheck } from 'lucide-react';
import { BRAND, IMAGES } from '../data/disrepairData';
import { ClaimEligibilityForm } from '../components/ClaimEligibilityForm';
import { ResilientImage } from '../components/ResilientImage';
import type { MockupId } from '../components/SiteHeader';

interface EligibilityPageProps {
  mockupId?: MockupId;
  preselectedIssue?: string | null;
}

export const EligibilityPage: React.FC<EligibilityPageProps> = ({
  mockupId = 1,
  preselectedIssue = null,
}) => {
  const cardRadius =
    mockupId === 2 ? 'rounded-none border-slate-300' : mockupId === 3 ? 'rounded-3xl border-slate-200' : 'rounded-xl border-slate-200';
  const pageBg =
    mockupId === 2 ? 'bg-[#F3F4F1]' : mockupId === 3 ? 'bg-[#EEF2FF]' : 'bg-[#F4F6FB]';

  return (
    <section className={`relative overflow-hidden py-10 sm:py-16 min-h-[calc(100vh-140px)] ${pageBg}`}>
      <div className="absolute inset-0 pointer-events-none">
        <ResilientImage
          src={IMAGES.ukHomes}
          alt=""
          className="w-full h-full object-cover opacity-[0.07]"
        />
      </div>
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <p className="text-xs sm:text-sm font-semibold text-[#4F7810]">
            Free Online Assessment · No Win No Fee
          </p>
          <h1 className="text-2xl sm:text-4xl font-bold text-[#2E2B8C] mt-2">
            Check Your Housing Disrepair Eligibility
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
            Tell us your landlord type, the repair issue you are experiencing, and how long ago you first reported it.
          </p>
        </div>

        <ClaimEligibilityForm
          mockupId={mockupId}
          variant="portal"
          preselectedIssue={preselectedIssue}
        />

        <div className="mt-8 grid sm:grid-cols-3 gap-4 text-xs sm:text-sm text-slate-600">
          <div className={`bg-white border p-4 flex items-start gap-3 ${cardRadius}`}>
            <ShieldCheck className="w-5 h-5 text-[#679917] shrink-0 mt-0.5" />
            <div>
              <div className="font-semibold text-[#2E2B8C]">Zero Upfront Fees</div>
              <div className="mt-0.5">No cost to check eligibility or instruct our surveyors.</div>
            </div>
          </div>
          <div className={`bg-white border p-4 flex items-start gap-3 ${cardRadius}`}>
            <CheckCircle2 className="w-5 h-5 text-[#679917] shrink-0 mt-0.5" />
            <div>
              <div className="font-semibold text-[#2E2B8C]">Same-Day Case Review</div>
              <div className="mt-0.5">A housing disrepair advisor calls back within 2 working hours.</div>
            </div>
          </div>
          <div className={`bg-white border p-4 flex items-start gap-3 ${cardRadius}`}>
            <Lock className="w-5 h-5 text-[#2E2B8C] shrink-0 mt-0.5" />
            <div>
              <div className="font-semibold text-[#2E2B8C]">100% Confidential</div>
              <div className="mt-0.5">We never contact your landlord without your instruction.</div>
            </div>
          </div>
        </div>

        <div className="mt-6 text-center text-xs sm:text-sm text-slate-600">
          Prefer to complete your check by phone? Call our free advice line on{' '}
          <a
            href={`tel:${BRAND.phone.replace(/\s+/g, '')}`}
            className="inline-flex items-center gap-1 font-bold text-[#2E2B8C] hover:underline tabular-nums"
          >
            <Phone className="w-3.5 h-3.5 text-[#679917]" />
            {BRAND.phone}
          </a>
        </div>
      </div>
    </section>
  );
};
