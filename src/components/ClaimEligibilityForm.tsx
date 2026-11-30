import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  Clock,
  CloudRain,
  Droplets,
  Flame,
  Hammer,
  Home,
  Lock,
  ShieldCheck,
  UserCheck,
  Zap,
} from 'lucide-react';
import {
  LANDLORD_OPTIONS,
  REPAIR_ISSUES,
  REPORT_DURATIONS,
  type LandlordOption,
} from '../data/disrepairData';
import type { MockupId } from './SiteHeader';

export interface ClaimEligibilityFormProps {
  mockupId?: MockupId;
  variant?: 'funnel' | 'chamber' | 'portal';
  preselectedLandlord?: LandlordOption['id'] | null;
  preselectedIssue?: string | null;
}

const ISSUE_ICONS: Record<string, React.ReactNode> = {
  damp_mould: <CloudRain className="w-5 h-5" />,
  active_leaks: <Droplets className="w-5 h-5" />,
  broken_heating: <Flame className="w-5 h-5" />,
  faulty_electrics: <Zap className="w-5 h-5" />,
  structural_damage: <Hammer className="w-5 h-5" />,
};

const LANDLORD_ICONS: Record<LandlordOption['id'], React.ReactNode> = {
  council: <Building2 className="w-5 h-5" />,
  housing_association: <Home className="w-5 h-5" />,
  private: <UserCheck className="w-5 h-5" />,
};

export const ClaimEligibilityForm: React.FC<ClaimEligibilityFormProps> = ({
  mockupId = 1,
  variant = 'funnel',
  preselectedLandlord = null,
  preselectedIssue = null,
}) => {
  const [step, setStep] = useState<number>(1);
  const [landlordType, setLandlordType] = useState<LandlordOption['id'] | null>(preselectedLandlord);
  const [selectedIssues, setSelectedIssues] = useState<string[]>(
    preselectedIssue ? [preselectedIssue] : []
  );
  const [reportDuration, setReportDuration] = useState<string | null>(null);

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [postcode, setPostcode] = useState('');
  const [notes, setNotes] = useState('');
  const [consent, setConsent] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedLandlord) {
      setLandlordType(preselectedLandlord);
      setStep(2);
    }
  }, [preselectedLandlord]);

  useEffect(() => {
    if (preselectedIssue) {
      setSelectedIssues((prev) =>
        prev.includes(preselectedIssue) ? prev : [...prev, preselectedIssue]
      );
    }
  }, [preselectedIssue]);

  const toggleIssue = (id: string) => {
    setErrorMsg('');
    setSelectedIssues((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSelectLandlord = (id: LandlordOption['id']) => {
    setErrorMsg('');
    setLandlordType(id);
    setStep(2);
  };

  const handleSelectDuration = (id: string) => {
    setErrorMsg('');
    setReportDuration(id);
    setStep(4);
  };

  const handleNextFromStep2 = () => {
    if (selectedIssues.length === 0) {
      setErrorMsg('Please select at least one repair issue affecting your home.');
      return;
    }
    setErrorMsg('');
    setStep(3);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const cleanName = fullName.trim();
    const cleanPhone = phone.replace(/\s+/g, '');
    const cleanEmail = email.trim();
    const cleanPostcode = postcode.trim();

    if (cleanName.length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!/^(\+44|0)[0-9]{9,10}$/.test(cleanPhone)) {
      setErrorMsg('Please enter a valid UK telephone or mobile number (e.g. 07700 900123).');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (cleanPostcode.length < 5) {
      setErrorMsg('Please enter your UK property postcode.');
      return;
    }
    if (!consent) {
      setErrorMsg('Please confirm permission for a specialist advisor to contact you.');
      return;
    }

    const randomCode = Math.floor(100000 + Math.random() * 900000);
    setSubmittedRef(`RHD-${randomCode}`);
  };

  const handleReset = () => {
    setSubmittedRef(null);
    setStep(1);
    setLandlordType(null);
    setSelectedIssues([]);
    setReportDuration(null);
    setFullName('');
    setPhone('');
    setEmail('');
    setPostcode('');
    setNotes('');
    setErrorMsg('');
  };

  const selectedLandlordObj = LANDLORD_OPTIONS.find((l) => l.id === landlordType);
  const selectedDurationObj = REPORT_DURATIONS.find((d) => d.id === reportDuration);
  const progressPercent = submittedRef ? 100 : (step / 4) * 100;
  const isPortal = variant === 'portal';

  const cardRadius =
    mockupId === 2 ? 'rounded-none border-slate-300 shadow-none' : mockupId === 3 ? 'rounded-3xl border-slate-200 shadow-2xl shadow-[#1B1960]/15' : 'rounded-2xl border-slate-200 shadow-xl shadow-slate-900/12';

  const itemRadius =
    mockupId === 2 ? 'rounded-none' : mockupId === 3 ? 'rounded-2xl' : 'rounded-xl';

  const buttonRadius =
    mockupId === 2 ? 'rounded-none' : mockupId === 3 ? 'rounded-full' : 'rounded-lg';

  const headerBg =
    mockupId === 2 ? 'bg-[#F3F4F1] text-[#2E2B8C] border-b border-slate-300' : mockupId === 3 ? 'bg-[#1B1960] text-white' : 'bg-[#2E2B8C] text-white';

  if (submittedRef) {
    return (
      <div className={`bg-white border p-6 sm:p-8 ${cardRadius}`}>
        <div className="flex items-start gap-4">
          <div className={`w-12 h-12 bg-[#679917]/15 text-[#4F7810] flex items-center justify-center shrink-0 ${itemRadius}`}>
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#4F7810]">
              Preliminary Eligibility Confirmed
            </p>
            <h3 className="text-xl sm:text-2xl font-bold text-[#2E2B8C] mt-1">
              Thank you, {fullName.split(' ')[0]}
            </h3>
            <p className="text-sm text-slate-600 mt-1">
              Reference <span className="font-semibold text-slate-900 tabular-nums">{submittedRef}</span> · Free No Win No Fee Consultation
            </p>
          </div>
        </div>

        <div className={`mt-6 bg-slate-50 border border-slate-200 p-4 sm:p-5 space-y-2.5 text-sm ${itemRadius}`}>
          <div className="flex flex-wrap justify-between gap-2">
            <span className="text-slate-500">Landlord Type</span>
            <span className="font-semibold text-slate-900">{selectedLandlordObj?.label}</span>
          </div>
          <div className="flex flex-wrap justify-between gap-2">
            <span className="text-slate-500">Reported Issues</span>
            <span className="font-semibold text-slate-900 text-right">
              {selectedIssues
                .map((id) => REPAIR_ISSUES.find((r) => r.id === id)?.shortLabel)
                .filter(Boolean)
                .join(', ')}
            </span>
          </div>
          <div className="flex flex-wrap justify-between gap-2">
            <span className="text-slate-500">First Reported</span>
            <span className="font-semibold text-slate-900">{selectedDurationObj?.label}</span>
          </div>
        </div>

        <div className="mt-5 text-sm text-slate-600 leading-relaxed">
          {landlordType === 'private' ? (
            <p>
              A housing disrepair advisor will call you on <strong className="text-slate-900">{phone}</strong> within 2 working hours to review your private tenancy agreement and Section 11 repair options.
            </p>
          ) : (
            <p>
              Your claim matches our Section 11 Landlord and Tenant Act 1985 criteria. A dedicated legal specialist will call you on <strong className="text-slate-900">{phone}</strong> within 2 working hours to arrange your free independent surveyor assessment.
            </p>
          )}
        </div>

        <div className="mt-6 pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs text-slate-500 flex items-center gap-1.5">
            <Lock className="w-3.5 h-3.5 text-[#4F7810]" />
            No upfront cost · Zero obligation
          </span>
          <button
            type="button"
            onClick={handleReset}
            className="text-sm font-medium text-[#2E2B8C] hover:underline cursor-pointer"
          >
            Start another check
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-white border overflow-hidden ${cardRadius}`}>
      {/* Form Header + Progress */}
      <div className={`px-5 sm:px-7 py-5 ${headerBg}`}>
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className={`text-xs font-medium ${mockupId === 2 ? 'text-[#4F7810]' : 'text-white/80'}`}>
              Free 60-Second Eligibility Check · No Win No Fee
            </p>
            <h3 className="text-lg sm:text-xl font-bold mt-0.5 leading-snug">
              {step === 1 && 'Who is your landlord?'}
              {step === 2 && 'What repair issues are you facing?'}
              {step === 3 && 'When did you first report the issue?'}
              {step === 4 && 'Where should we send your assessment?'}
            </h3>
          </div>
          <div className="text-right shrink-0">
            <span className={`text-xs font-semibold tabular-nums ${mockupId === 2 ? 'text-[#2E2B8C]' : 'text-white/90'}`}>
              Step {step} of 4
            </span>
          </div>
        </div>
        <div className={`mt-4 h-2 w-full overflow-hidden ${mockupId === 2 ? 'bg-slate-300 rounded-none' : 'bg-white/15 rounded-full'}`}>
          <div
            className={`h-full bg-[#679917] transition-all duration-300 ease-out ${mockupId === 2 ? 'rounded-none' : 'rounded-full'}`}
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Form Body */}
      <div className="p-5 sm:p-7">
        {step === 1 && (
          <div className="space-y-3">
            <p className="text-sm text-slate-600 mb-3">
              Select your landlord type to check protection under Section 11 of the Landlord and Tenant Act 1985.
            </p>
            {preselectedIssue && (
              <div className={`mb-3 px-3.5 py-2.5 bg-[#679917]/10 text-xs font-medium text-[#4F7810] ${itemRadius}`}>
                Pre-selected repair issue: {REPAIR_ISSUES.find((i) => i.id === preselectedIssue)?.label}
              </div>
            )}
            {LANDLORD_OPTIONS.map((option) => {
              const active = landlordType === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => handleSelectLandlord(option.id)}
                  className={`w-full text-left p-4 border transition-all duration-150 flex items-center justify-between gap-4 cursor-pointer min-h-[64px] ${itemRadius} ${
                    active
                      ? 'border-[#2E2B8C] bg-[#2E2B8C]/5'
                      : 'border-slate-200 hover:border-[#2E2B8C]/60 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <div
                      className={`w-10 h-10 flex items-center justify-center shrink-0 mt-0.5 ${
                        mockupId === 2 ? 'rounded-none' : 'rounded-lg'
                      } ${active ? 'bg-[#2E2B8C] text-white' : 'bg-[#2E2B8C]/8 text-[#2E2B8C]'}`}
                    >
                      {LANDLORD_ICONS[option.id]}
                    </div>
                    <div>
                      <div className="font-semibold text-slate-900 text-sm sm:text-base">{option.label}</div>
                      <div className="text-xs sm:text-sm text-slate-600 mt-0.5">{option.description}</div>
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-slate-400 shrink-0" />
                </button>
              );
            })}
          </div>
        )}

        {step === 2 && (
          <div>
            <p className="text-sm text-slate-600 mb-4">
              Select all disrepair issues currently affecting your home.
            </p>

            {landlordType === 'private' && (
              <div className={`mb-4 p-3.5 bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-700 ${itemRadius}`}>
                <strong className="text-[#2E2B8C]">Private Tenant Note:</strong> We specialise in council and housing association claims, and also screen private landlord claims where severe Section 11 disrepair persists after written notice.
              </div>
            )}

            <div className={`grid gap-2.5 ${isPortal ? 'sm:grid-cols-2' : 'grid-cols-1'}`}>
              {REPAIR_ISSUES.map((issue) => {
                const checked = selectedIssues.includes(issue.id);
                return (
                  <button
                    key={issue.id}
                    type="button"
                    onClick={() => toggleIssue(issue.id)}
                    className={`w-full text-left p-3.5 border transition-all duration-150 flex items-center justify-between gap-3 cursor-pointer min-h-[54px] ${itemRadius} ${
                      checked
                        ? 'border-[#679917] bg-[#679917]/8'
                        : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-9 h-9 flex items-center justify-center shrink-0 ${
                          mockupId === 2 ? 'rounded-none' : 'rounded-lg'
                        } ${checked ? 'bg-[#679917] text-white' : 'bg-slate-100 text-[#2E2B8C]'}`}
                      >
                        {ISSUE_ICONS[issue.id]}
                      </div>
                      <div>
                        <div className="font-semibold text-sm text-slate-900">{issue.label}</div>
                        <div className="text-xs text-slate-500 line-clamp-1">{issue.summary}</div>
                      </div>
                    </div>
                    <div
                      className={`w-5 h-5 border flex items-center justify-center shrink-0 ${
                        mockupId === 2 ? 'rounded-none' : 'rounded-md'
                      } ${
                        checked
                          ? 'bg-[#679917] border-[#679917] text-white'
                          : 'border-slate-300 bg-white'
                      }`}
                    >
                      {checked && <Check className="w-3.5 h-3.5" />}
                    </div>
                  </button>
                );
              })}
            </div>

            {errorMsg && (
              <p className="mt-3 text-xs sm:text-sm font-medium text-red-700" role="alert">
                {errorMsg}
              </p>
            )}

            <div className="mt-5 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  setErrorMsg('');
                  setStep(1);
                }}
                className={`inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-slate-700 hover:text-slate-900 border border-slate-200 hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap ${buttonRadius}`}
              >
                <ArrowLeft className="w-4 h-4" />
                Back
              </button>
              <button
                type="button"
                onClick={handleNextFromStep2}
                className={`inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold text-white bg-[#679917] hover:bg-[#568212] transition-colors cursor-pointer whitespace-nowrap ${buttonRadius}`}
              >
                Continue
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <p className="text-sm text-slate-600 mb-4">
              How long ago did you first report these repair issues to your landlord?
            </p>
            <div className="grid sm:grid-cols-2 gap-2.5">
              {REPORT_DURATIONS.map((dur) => {
                const active = reportDuration === dur.id;
                return (
                  <button
                    key={dur.id}
                    type="button"
                    onClick={() => handleSelectDuration(dur.id)}
                    className={`w-full text-left p-3.5 border transition-all duration-150 flex items-center justify-between gap-3 cursor-pointer min-h-[58px] ${itemRadius} ${
                      active
                        ? 'border-[#2E2B8C] bg-[#2E2B8C]/5'
                        : 'border-slate-200 hover:border-[#2E2B8C]/60 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <Clock className="w-4 h-4 text-[#679917] shrink-0 mt-0.5" />
                      <div>
                        <div className="font-semibold text-sm text-slate-900">{dur.label}</div>
                        <div className="text-xs text-slate-500 mt-0.5">{dur.sublabel}</div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-5 flex items-center justify-start">
              <button
                type="button"
                onClick={() => setStep(2)}
                className={`inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-slate-700 hover:text-slate-900 border border-slate-200 hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap ${buttonRadius}`}
              >
                <ArrowLeft className="w-4 h-4" />
                Back
              </button>
            </div>
          </div>
        )}

        {step === 4 && (
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div className={`p-3.5 bg-[#679917]/10 border border-[#679917]/30 flex items-start gap-3 ${itemRadius}`}>
              <ShieldCheck className="w-5 h-5 text-[#4F7810] shrink-0 mt-0.5" />
              <div className="text-xs sm:text-sm text-slate-800">
                <span className="font-semibold text-[#2E2B8C]">
                  {selectedDurationObj?.priorityLevel === 'advisory'
                    ? 'Free Notice & Legal Guidance Available:'
                    : 'Strong Qualifying Indicators:'}
                </span>{' '}
                {selectedLandlordObj?.label} · {selectedIssues.length} issue
                {selectedIssues.length === 1 ? '' : 's'} · {selectedDurationObj?.label}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-3.5">
              <div>
                <label htmlFor={`name-${variant}-${mockupId}`} className="block text-xs font-semibold text-slate-700 mb-1">
                  Full Name *
                </label>
                <input
                  id={`name-${variant}-${mockupId}`}
                  type="text"
                  required
                  placeholder="e.g. Sarah Jenkins"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className={`w-full px-3.5 py-2.5 text-sm border border-slate-300 bg-white text-slate-900 focus:outline-none focus:border-[#2E2B8C] ${mockupId === 2 ? 'rounded-none' : 'rounded-lg'}`}
                />
              </div>

              <div>
                <label htmlFor={`phone-${variant}-${mockupId}`} className="block text-xs font-semibold text-slate-700 mb-1">
                  UK Phone Number *
                </label>
                <input
                  id={`phone-${variant}-${mockupId}`}
                  type="tel"
                  required
                  placeholder="e.g. 07700 900123"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className={`w-full px-3.5 py-2.5 text-sm border border-slate-300 bg-white text-slate-900 focus:outline-none focus:border-[#2E2B8C] ${mockupId === 2 ? 'rounded-none' : 'rounded-lg'}`}
                />
              </div>

              <div>
                <label htmlFor={`email-${variant}-${mockupId}`} className="block text-xs font-semibold text-slate-700 mb-1">
                  Email Address *
                </label>
                <input
                  id={`email-${variant}-${mockupId}`}
                  type="email"
                  required
                  placeholder="sarah@example.co.uk"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={`w-full px-3.5 py-2.5 text-sm border border-slate-300 bg-white text-slate-900 focus:outline-none focus:border-[#2E2B8C] ${mockupId === 2 ? 'rounded-none' : 'rounded-lg'}`}
                />
              </div>

              <div>
                <label htmlFor={`postcode-${variant}-${mockupId}`} className="block text-xs font-semibold text-slate-700 mb-1">
                  Property Postcode *
                </label>
                <input
                  id={`postcode-${variant}-${mockupId}`}
                  type="text"
                  required
                  placeholder="e.g. M1 4BT"
                  value={postcode}
                  onChange={(e) => setPostcode(e.target.value.toUpperCase())}
                  className={`w-full px-3.5 py-2.5 text-sm border border-slate-300 bg-white text-slate-900 focus:outline-none focus:border-[#2E2B8C] ${mockupId === 2 ? 'rounded-none' : 'rounded-lg'}`}
                />
              </div>
            </div>

            <div>
              <label htmlFor={`notes-${variant}-${mockupId}`} className="block text-xs font-semibold text-slate-700 mb-1">
                Brief Description (Optional)
              </label>
              <textarea
                id={`notes-${variant}-${mockupId}`}
                rows={2}
                placeholder="e.g. Black mould in two bedrooms and boiler fault since January..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className={`w-full px-3.5 py-2 text-sm border border-slate-300 bg-white text-slate-900 focus:outline-none focus:border-[#2E2B8C] ${mockupId === 2 ? 'rounded-none' : 'rounded-lg'}`}
              />
            </div>

            <label className="flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-0.5 rounded border-slate-300 text-[#2E2B8C] focus:ring-[#2E2B8C]"
              />
              <span>
                I agree to Reclaim Housing Disrepair contacting me by phone or email for a free, confidential consultation regarding my housing disrepair claim.
              </span>
            </label>

            {errorMsg && (
              <p className="text-xs sm:text-sm font-medium text-red-700" role="alert">
                {errorMsg}
              </p>
            )}

            <div className="pt-1 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  setErrorMsg('');
                  setStep(3);
                }}
                className={`inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-slate-700 hover:text-slate-900 border border-slate-200 hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap ${buttonRadius}`}
              >
                <ArrowLeft className="w-4 h-4" />
                Back
              </button>
              <button
                type="submit"
                className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#679917] hover:bg-[#568212] transition-colors cursor-pointer whitespace-nowrap ${buttonRadius}`}
              >
                Request Free Consultation
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}

        <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <span>No Win, No Fee</span>
          <span aria-hidden="true">·</span>
          <span>100% Confidential</span>
          <span aria-hidden="true">·</span>
          <span>Section 11 Specialists</span>
        </div>
      </div>
    </div>
  );
};
