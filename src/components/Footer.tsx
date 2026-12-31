import { Clock, Globe, Mail, MapPin, Phone, ShieldAlert } from 'lucide-react';
import { COMPANY_INFO, type PageKey } from '../data/greenItContent';
import { buildWhatsAppUrl } from '../utils/siteLogic';
import { WhatsAppIcon } from './WhatsAppButton';

interface FooterProps {
  onNavigate: (page: PageKey) => void;
  onSelectSolution: (slug: string) => void;
}

const FOOTER_LINKS: { key: PageKey; label: string }[] = [
  { key: 'home', label: 'Home' },
  { key: 'about', label: 'About Us' },
  { key: 'solutions', label: 'Solutions' },
  { key: 'services', label: 'Services' },
  { key: 'customers', label: 'Customers' },
  { key: 'careers', label: 'Careers' },
  { key: 'contact', label: 'Contact' },
];

const SOLUTION_QUICK_LINKS: { slug: string; label: string }[] = [
  { slug: 'virtualization', label: 'Virtualization' },
  { slug: 'storage', label: 'Storage' },
  { slug: 'business-continuity-plan', label: 'Business Continuity Plan' },
  { slug: 'security', label: 'Security & Firewalls' },
  { slug: 'active-directory-solutions', label: 'Active Directory Solutions' },
  { slug: 'email-solution', label: 'Email Solution & Security' },
  { slug: 'virtual-desktop-infrastructure-vdi', label: 'Virtual Desktop (VDI)' },
];

export function Footer({ onNavigate, onSelectSolution }: FooterProps) {
  return (
    <footer className="border-t border-[#E2E8E5] bg-white">
      <div className="mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 py-12 sm:px-8 sm:py-14 lg:px-10 xl:px-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          <div className="sm:col-span-2 lg:col-span-4 space-y-4">
            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              aria-label={COMPANY_INFO.name}
              className="inline-flex items-center rounded-lg transition-opacity duration-150 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#057A55]"
            >
              <img
                src="/assets/aistudio/Gemini_Generated_Image_da95e3deffccff02_19df69c7.png"
                alt={COMPANY_INFO.name}
                className="h-16 sm:h-20 w-auto object-contain"
              />
            </a>
            <p className="max-w-sm text-sm leading-relaxed text-[#4A5B54]">
              {COMPANY_INFO.mission} Independent, vendor-neutral systems integrator delivering green virtualization, enterprise storage, resilient networking, cybersecurity, and 24/7 Quick Response Team support in Nepal.
            </p>
            <div className="space-y-1.5 text-xs text-[#5E7068]">
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#057A55]" aria-hidden="true" />
                <span>{COMPANY_INFO.address} · {COMPANY_INFO.poBox}</span>
              </p>
              <p className="flex items-start gap-2">
                <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#057A55]" aria-hidden="true" />
                <span>{COMPANY_INFO.officeHours}</span>
              </p>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h2 className="font-display text-sm font-bold text-[#0E1714]">
              Company
            </h2>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_LINKS.map((item) => (
                <li key={item.key}>
                  <a
                    href={`#/${item.key === 'home' ? '' : item.key}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.key);
                    }}
                    className="text-[#4A5B54] transition-colors hover:text-[#057A55]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h2 className="font-display text-sm font-bold text-[#0E1714]">
              Enterprise Solutions
            </h2>
            <ul className="space-y-2.5 text-sm">
              {SOLUTION_QUICK_LINKS.map((item) => (
                <li key={item.slug}>
                  <a
                    href={`#/solutions/${item.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectSolution(item.slug);
                    }}
                    className="text-[#4A5B54] transition-colors hover:text-[#057A55]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="sm:col-span-2 lg:col-span-3 space-y-3">
            <h2 className="font-display text-sm font-bold text-[#0E1714]">
              Direct Channels
            </h2>
            <dl className="space-y-3 text-sm">
              <div className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#057A55]" aria-hidden="true" />
                <div>
                  <dt className="text-xs text-[#5E7068]">Office Telephone</dt>
                  <dd className="font-mono text-xs sm:text-sm tabular-nums text-[#0E1714]">
                    {COMPANY_INFO.phones.join(' / ')}
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#057A55]" aria-hidden="true" />
                <div>
                  <dt className="text-xs text-[#5E7068]">Quick Response Team (QRT)</dt>
                  <dd className="font-mono font-semibold tabular-nums text-[#057A55]">
                    {COMPANY_INFO.qrtMobile}
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <WhatsAppIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#1EBE5D]" />
                <div>
                  <dt className="text-xs text-[#5E7068]">WhatsApp Desk</dt>
                  <dd className="font-mono text-xs sm:text-sm tabular-nums text-[#0E1714]">
                    <a
                      href={buildWhatsAppUrl(
                        COMPANY_INFO.whatsappNumber,
                        COMPANY_INFO.whatsappDefaultMessage
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-[#0E1714] hover:text-[#057A55] transition-colors"
                    >
                      {COMPANY_INFO.whatsappDisplay}
                    </a>
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#057A55]" aria-hidden="true" />
                <div>
                  <dt className="text-xs text-[#5E7068]">Email & Careers</dt>
                  <dd className="space-y-0.5 text-[#0E1714]">
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="block hover:text-[#057A55] transition-colors"
                    >
                      {COMPANY_INFO.email}
                    </a>
                    <a
                      href={`mailto:${COMPANY_INFO.careersEmail}`}
                      className="block text-xs text-[#4A5B54] hover:text-[#057A55] transition-colors"
                    >
                      {COMPANY_INFO.careersEmail}
                    </a>
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Globe className="mt-0.5 h-4 w-4 shrink-0 text-[#057A55]" aria-hidden="true" />
                <div>
                  <dt className="text-xs text-[#5E7068]">Web & Fax</dt>
                  <dd className="text-xs text-[#4A5B54]">
                    {COMPANY_INFO.website} · Fax {COMPANY_INFO.fax}
                  </dd>
                </div>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-10 sm:mt-12 flex flex-col gap-3 border-t border-[#E2E8E5] pt-6 text-xs text-[#5E7068] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {COMPANY_INFO.name} All rights reserved.</p>
          <p>Kathmandu, Nepal · {COMPANY_INFO.slogan}</p>
        </div>
      </div>
    </footer>
  );
}
