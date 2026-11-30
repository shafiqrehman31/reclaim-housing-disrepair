import React from 'react';
import { ArrowRight, Mail, Phone } from 'lucide-react';
import { BRAND, type PageRoute } from '../data/disrepairData';
import type { MockupId } from './SiteHeader';

interface SiteFooterProps {
  mockupId: MockupId;
  onNavigate: (page: PageRoute, issueId?: string) => void;
}

export const SiteFooter: React.FC<SiteFooterProps> = ({ mockupId, onNavigate }) => {
  /* MOCKUP 2: Sharp Architectural Stone Footer */
  if (mockupId === 2) {
    return (
      <footer className="bg-[#F3F4F1] border-t-2 border-[#2E2B8C] text-slate-900 pt-14 pb-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-10 border-b border-slate-300">
            <div className="lg:col-span-5 space-y-4">
              <button type="button" onClick={() => onNavigate('home')} className="cursor-pointer">
                <img
                  src={BRAND.logoLightBg}
                  alt="Reclaim Housing Disrepair"
                  className="h-14 w-auto object-contain"
                />
              </button>
              <p className="text-sm text-slate-600 leading-relaxed max-w-md">
                Specialist UK housing disrepair practice enforcing Section 11 of the Landlord and Tenant Act 1985 for council and housing association tenants on a No Win No Fee basis.
              </p>
              <div className="text-xs font-semibold text-[#2E2B8C]">{BRAND.url}</div>
            </div>

            <div className="lg:col-span-3 space-y-2.5 text-sm">
              <h3 className="font-bold text-[#2E2B8C] pb-1 border-b border-slate-300">Practice Areas</h3>
              <ul className="space-y-2 text-slate-700">
                <li><button type="button" onClick={() => onNavigate('claims', 'damp_mould')} className="hover:text-[#2E2B8C] cursor-pointer">Damp &amp; Black Mould</button></li>
                <li><button type="button" onClick={() => onNavigate('claims', 'active_leaks')} className="hover:text-[#2E2B8C] cursor-pointer">Active Leaks &amp; Roofs</button></li>
                <li><button type="button" onClick={() => onNavigate('claims', 'broken_heating')} className="hover:text-[#2E2B8C] cursor-pointer">Heating &amp; Boilers</button></li>
                <li><button type="button" onClick={() => onNavigate('claims', 'faulty_electrics')} className="hover:text-[#2E2B8C] cursor-pointer">Faulty Electrics</button></li>
                <li><button type="button" onClick={() => onNavigate('claims', 'structural_damage')} className="hover:text-[#2E2B8C] cursor-pointer">Structural Defects</button></li>
              </ul>
            </div>

            <div className="lg:col-span-4 space-y-3 text-sm">
              <h3 className="font-bold text-[#2E2B8C] pb-1 border-b border-slate-300">Legal Chambers Desk</h3>
              <div className="space-y-2 text-slate-700">
                <a href={`tel:${BRAND.phone.replace(/\s+/g, '')}`} className="flex items-center gap-2 font-semibold tabular-nums hover:text-[#2E2B8C]">
                  <Phone className="w-4 h-4 text-[#679917]" />
                  {BRAND.phone}
                </a>
                <a href={`mailto:${BRAND.email}`} className="flex items-center gap-2 hover:text-[#2E2B8C] break-all">
                  <Mail className="w-4 h-4 text-[#679917]" />
                  {BRAND.email}
                </a>
                <p className="text-xs text-slate-500">{BRAND.hours}</p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#2E2B8C] hover:bg-[#211E6B] rounded-none transition-colors cursor-pointer"
              >
                Arrange Consultation
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-slate-500">
            <p>© {new Date().getFullYear()} {BRAND.name}.</p>
            <p>Section 11 Landlord &amp; Tenant Act 1985 · No Win No Fee Representation</p>
          </div>
        </div>
      </footer>
    );
  }

  /* MOCKUP 3: Deep Midnight Indigo Bento Footer */
  if (mockupId === 3) {
    return (
      <footer className="bg-[#15134D] text-white pt-14 pb-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="bg-[#252275] rounded-3xl p-6 sm:p-10 mb-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border border-white/10">
            <div>
              <p className="text-xs font-semibold text-[#A3D64A]">Free 60-Second Eligibility Check</p>
              <h3 className="text-xl sm:text-2xl font-bold mt-1">
                Ready to force repairs and claim compensation?
              </h3>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('check-eligibility')}
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#679917] hover:bg-[#568212] rounded-full transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Start Your Claim Now
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-white/15">
            <div className="lg:col-span-5 space-y-3">
              <img
                src={BRAND.logoDarkBg}
                alt="Reclaim Housing Disrepair"
                className="h-14 w-auto object-contain"
              />
              <p className="text-sm text-white/75 leading-relaxed max-w-sm">
                Helping council and housing association tenants restore safe, dry, warm homes on a No Win No Fee basis.
              </p>
            </div>
            <div className="lg:col-span-3 space-y-2 text-sm text-white/80">
              <div className="font-semibold text-white mb-2">Pages</div>
              <div><button type="button" onClick={() => onNavigate('home')} className="hover:text-white cursor-pointer">Home</button></div>
              <div><button type="button" onClick={() => onNavigate('claims')} className="hover:text-white cursor-pointer">Disrepair Claims</button></div>
              <div><button type="button" onClick={() => onNavigate('how-it-works')} className="hover:text-white cursor-pointer">How It Works</button></div>
              <div><button type="button" onClick={() => onNavigate('testimonials')} className="hover:text-white cursor-pointer">Client Stories</button></div>
            </div>
            <div className="lg:col-span-4 space-y-2 text-sm text-white/80">
              <div className="font-semibold text-white mb-2">Direct Advice</div>
              <div className="font-semibold text-[#A3D64A] tabular-nums">{BRAND.phone}</div>
              <div className="break-all">{BRAND.email}</div>
              <div className="text-xs text-white/60">{BRAND.url}</div>
            </div>
          </div>

          <div className="pt-6 text-xs text-white/60 flex flex-wrap justify-between gap-2">
            <span>© {new Date().getFullYear()} {BRAND.name}</span>
            <span>No Win No Fee · Confidential Tenant Consultation</span>
          </div>
        </div>
      </footer>
    );
  }

  /* MOCKUP 1: Classic Navy Footer */
  return (
    <footer className="bg-[#2E2B8C] text-white pt-14 pb-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-10 border-b border-white/15">
          <div className="lg:col-span-4 space-y-4">
            <button type="button" onClick={() => onNavigate('home')} className="cursor-pointer">
              <img
                src={BRAND.logoDarkBg}
                alt="Reclaim Housing Disrepair"
                className="h-14 w-auto object-contain"
              />
            </button>
            <p className="text-sm text-white/80 leading-relaxed">
              Specialist UK housing disrepair solicitors helping council and housing association tenants force essential repairs and claim No Win No Fee compensation under Section 11 of the Landlord and Tenant Act 1985.
            </p>
            <div className="text-xs text-white/70">{BRAND.url}</div>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-white">Disrepair Claims</h3>
            <ul className="space-y-2 text-sm text-white/80">
              <li><button type="button" onClick={() => onNavigate('claims', 'damp_mould')} className="hover:underline cursor-pointer">Damp &amp; Black Mould</button></li>
              <li><button type="button" onClick={() => onNavigate('claims', 'active_leaks')} className="hover:underline cursor-pointer">Active Leaks &amp; Water Damage</button></li>
              <li><button type="button" onClick={() => onNavigate('claims', 'broken_heating')} className="hover:underline cursor-pointer">Broken Heating &amp; Boilers</button></li>
              <li><button type="button" onClick={() => onNavigate('claims', 'faulty_electrics')} className="hover:underline cursor-pointer">Faulty Electrics &amp; Wiring</button></li>
              <li><button type="button" onClick={() => onNavigate('claims', 'structural_damage')} className="hover:underline cursor-pointer">Structural Damage</button></li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-sm font-semibold text-white">Information</h3>
            <ul className="space-y-2 text-sm text-white/80">
              <li><button type="button" onClick={() => onNavigate('how-it-works')} className="hover:underline cursor-pointer">How It Works</button></li>
              <li><button type="button" onClick={() => onNavigate('testimonials')} className="hover:underline cursor-pointer">Client Stories</button></li>
              <li><button type="button" onClick={() => onNavigate('about')} className="hover:underline cursor-pointer">About Us</button></li>
              <li><button type="button" onClick={() => onNavigate('check-eligibility')} className="hover:underline cursor-pointer">Free Claim Check</button></li>
              <li><button type="button" onClick={() => onNavigate('contact')} className="hover:underline cursor-pointer">Contact &amp; Consultation</button></li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-white">Speak With an Advisor</h3>
            <div className="space-y-2.5 text-sm text-white/85">
              <a href={`tel:${BRAND.phone.replace(/\s+/g, '')}`} className="flex items-center gap-2 hover:underline">
                <Phone className="w-4 h-4 text-[#A3D64A] shrink-0" />
                <span className="tabular-nums font-semibold">{BRAND.phone}</span>
              </a>
              <a href={`mailto:${BRAND.email}`} className="flex items-center gap-2 hover:underline break-all">
                <Mail className="w-4 h-4 text-[#A3D64A] shrink-0" />
                <span>{BRAND.email}</span>
              </a>
              <p className="text-xs text-white/70">{BRAND.hours}</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('check-eligibility')}
              className="mt-2 inline-flex items-center justify-center px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#679917] hover:bg-[#568212] rounded-lg transition-colors cursor-pointer"
            >
              Check Your Claim Free
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-white/65">
          <p>© {new Date().getFullYear()} {BRAND.name}. All rights reserved.</p>
          <p>No Win No Fee · Section 11 Landlord &amp; Tenant Act 1985</p>
        </div>
      </div>
    </footer>
  );
};
