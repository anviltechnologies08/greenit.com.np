import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Globe,
  Mail,
  MapPin,
  Phone,
  Send,
  ShieldAlert,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/greenItContent';
import { GreenItOfficeMap } from '../components/GreenItOfficeMap';
import { WhatsAppIcon } from '../components/WhatsAppButton';
import {
  buildWhatsAppUrl,
  validateContactForm,
  type ContactFormData,
  type ValidationErrors,
} from '../utils/siteLogic';

interface ContactPageProps {
  preselectedTopic: string;
}

const TOPIC_OPTIONS = [
  'IT Consultation (SWOT, TCO & ROI)',
  'Baseline Survey & Scientific Reporting',
  '24/7 Visible Network Monitoring',
  'Annual Maintenance Services (AMS) & QRT',
  'Enterprise IT & Staff Corporate Training',
  'Resident Engineering & Technical Outsourcing',
  'Virtualization',
  'Database Management',
  'Storage',
  'Business Continuity Plan',
  'Security',
  'Active Directory Solutions',
  'Email Solution',
  'Email Security',
  'Virtual Desktop Infrastructure (VDI)',
  'Servers',
  'Essential Care AMS Inquiry',
  'Enterprise QRT AMS Inquiry',
  'Mission-Critical 24/7 Inquiry',
  'Infrastructure Modernization & AMS',
];

interface SubmittedInquiry extends ContactFormData {
  referenceId: string;
  submittedAt: string;
}

export function ContactPage({ preselectedTopic }: ContactPageProps) {
  const [formData, setFormData] = useState<ContactFormData>({
    fullName: '',
    organization: '',
    email: '',
    phone: '',
    topic: preselectedTopic || 'IT Consultation (SWOT, TCO & ROI)',
    message: '',
  });
  const [errors, setErrors] = useState<ValidationErrors<ContactFormData>>({});
  const [inquiries, setInquiries] = useState<SubmittedInquiry[]>([]);

  useEffect(() => {
    if (preselectedTopic) {
      setFormData((prev) => ({ ...prev, topic: preselectedTopic }));
    }
  }, [preselectedTopic]);

  const topicList = TOPIC_OPTIONS.includes(formData.topic)
    ? TOPIC_OPTIONS
    : [formData.topic, ...TOPIC_OPTIONS];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateContactForm(formData);
    setErrors(validation);
    if (Object.keys(validation).length > 0) {
      return;
    }

    const refNumber = `GIT-${String(1042 + inquiries.length * 17)}`;
    const record: SubmittedInquiry = {
      ...formData,
      fullName: formData.fullName.trim(),
      organization: formData.organization.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      message: formData.message.trim(),
      referenceId: refNumber,
      submittedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setInquiries((prev) => [record, ...prev]);
    setFormData({
      fullName: '',
      organization: '',
      email: '',
      phone: '',
      topic: preselectedTopic || 'IT Consultation (SWOT, TCO & ROI)',
      message: '',
    });
    setErrors({});
  };

  return (
    <div className="animate-page-enter">
      <section className="mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 pb-14 pt-8 sm:px-8 sm:pb-18 sm:pt-12 lg:px-10 lg:pb-20 lg:pt-14 xl:px-12">
        <div className="max-w-2xl space-y-3.5 sm:space-y-4">
          <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#057A55]">
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>Contact Green IT Solutions</span>
          </p>
          <h1 className="font-display text-[clamp(1.85rem,3.6vw,3.25rem)] font-bold leading-[1.12] tracking-tight text-[#0E1714]">
            Speak directly with our Kathmandu engineering desk.
          </h1>
          <p className="text-[15px] sm:text-base leading-relaxed text-[#4A5B54]">
            Request a baseline infrastructure survey, vendor-neutral SWOT/TCO sizing review, storage architecture brief, sovereign messaging comparison, or Annual Maintenance Service (AMS) quote.
          </p>
        </div>

        <div className="mt-8 sm:mt-12 grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
          {/* Left Column: Validated Inquiry Form */}
          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-2xl border border-[#DCE5E0] bg-white p-5 sm:p-8">
              <h2 className="font-display text-xl font-bold text-[#0E1714]">
                Project & Consultation Brief
              </h2>
              <p className="mt-1 text-sm text-[#4A5B54]">
                All fields are required so we can assign the right solutions architect.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-[#2F3E38]"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="e.g., Aarav Paudel"
                      className="mt-1.5 w-full rounded-lg border border-[#D4DDD8] bg-[#F8FAF9] px-3.5 py-2.5 text-sm text-[#0E1714] transition-colors focus:border-[#057A55] focus:bg-white focus:outline-none"
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-org"
                      className="block text-xs font-semibold text-[#2F3E38]"
                    >
                      Organization / Company
                    </label>
                    <input
                      id="contact-org"
                      type="text"
                      value={formData.organization}
                      onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                      placeholder="e.g., National Commercial Bank"
                      className="mt-1.5 w-full rounded-lg border border-[#D4DDD8] bg-[#F8FAF9] px-3.5 py-2.5 text-sm text-[#0E1714] transition-colors focus:border-[#057A55] focus:bg-white focus:outline-none"
                    />
                    {errors.organization && (
                      <p className="mt-1 text-xs text-red-600">{errors.organization}</p>
                    )}
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-[#2F3E38]"
                    >
                      Work Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="name@company.com.np"
                      className="mt-1.5 w-full rounded-lg border border-[#D4DDD8] bg-[#F8FAF9] px-3.5 py-2.5 text-sm text-[#0E1714] transition-colors focus:border-[#057A55] focus:bg-white focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold text-[#2F3E38]"
                    >
                      Phone Number
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+977-9851034042"
                      className="mt-1.5 w-full rounded-lg border border-[#D4DDD8] bg-[#F8FAF9] px-3.5 py-2.5 text-sm text-[#0E1714] transition-colors focus:border-[#057A55] focus:bg-white focus:outline-none"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-red-600">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-topic"
                    className="block text-xs font-semibold text-[#2F3E38]"
                  >
                    Solution or Service Area
                  </label>
                  <select
                    id="contact-topic"
                    value={formData.topic}
                    onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                    className="mt-1.5 w-full rounded-lg border border-[#D4DDD8] bg-[#F8FAF9] px-3.5 py-2.5 text-sm text-[#0E1714] transition-colors focus:border-[#057A55] focus:bg-white focus:outline-none"
                  >
                    {topicList.map((topic) => (
                      <option key={topic} value={topic}>
                        {topic}
                      </option>
                    ))}
                  </select>
                  {errors.topic && (
                    <p className="mt-1 text-xs text-red-600">{errors.topic}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-[#2F3E38]"
                  >
                    Project Scope & Requirements
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Share your server count, storage capacity, mailbox volume, branch locations, or AMS timeline..."
                    className="mt-1.5 w-full rounded-lg border border-[#D4DDD8] bg-[#F8FAF9] px-3.5 py-2.5 text-sm text-[#0E1714] transition-colors focus:border-[#057A55] focus:bg-white focus:outline-none"
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-red-600">{errors.message}</p>
                  )}
                </div>

                <div className="pt-1">
                  <button
                    type="submit"
                    className="inline-flex min-h-[46px] w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-[#057A55] px-6 py-2.5 text-sm font-semibold text-white transition-all hover:bg-[#046C4E] cursor-pointer"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    Submit Consultation Request
                  </button>
                </div>
              </form>
            </div>

            {inquiries.length > 0 && (
              <div
                role="status"
                data-testid="submitted-inquiries"
                className="space-y-3 rounded-2xl border border-[#057A55]/35 bg-[#E6F4EE] p-6 animate-panel-fade"
              >
                <div className="flex items-center gap-2.5 text-[#057A55]">
                  <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                  <h3 className="font-display text-base font-bold">
                    Inquiry logged ({inquiries[0].referenceId})
                  </h3>
                </div>
                <p className="text-sm text-[#2F3E38]">
                  Thank you, <span className="font-semibold">{inquiries[0].fullName}</span> (
                  {inquiries[0].organization}). Your brief regarding{' '}
                  <span className="font-semibold">{inquiries[0].topic}</span> has been queued for
                  our Kathmandu solutions team. We will contact you at {inquiries[0].email}.
                </p>
              </div>
            )}
          </div>

          {/* Right Column: Official Kathmandu Office & QRT Details */}
          <aside className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-[#DCE5E0] bg-white p-6 sm:p-7 space-y-6">
              <div>
                <h2 className="font-display text-xl font-bold text-[#0E1714]">
                  Kathmandu Headquarters
                </h2>
                <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#5E7068]">
                  <Clock className="h-3.5 w-3.5 text-[#057A55]" aria-hidden="true" />
                  <span>{COMPANY_INFO.officeHours}</span>
                </p>
              </div>

              <dl className="space-y-5 text-sm">
                <div className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#E6F4EE] text-[#057A55]">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <dt className="text-xs font-semibold text-[#5E7068]">
                      Office Address
                    </dt>
                    <dd className="mt-0.5 text-[#0E1714]">
                      {COMPANY_INFO.address}
                      <span className="block text-xs text-[#4A5B54]">
                        {COMPANY_INFO.poBox}
                      </span>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#E6F4EE] text-[#057A55]">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <dt className="text-xs font-semibold text-[#5E7068]">
                      Telephone & Fax
                    </dt>
                    <dd className="mt-0.5 space-y-1 font-mono tabular-nums text-[#0E1714]">
                      <span className="block">{COMPANY_INFO.phones.join(' / ')}</span>
                      <span className="block text-xs text-[#4A5B54]">
                        Fax: {COMPANY_INFO.fax}
                      </span>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#E6F4EE] text-[#057A55]">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <dt className="text-xs font-semibold text-[#5E7068]">
                      Email & Careers
                    </dt>
                    <dd className="mt-0.5 space-y-1 text-[#0E1714]">
                      <a
                        href={`mailto:${COMPANY_INFO.email}`}
                        className="block font-medium text-[#057A55] hover:underline"
                      >
                        {COMPANY_INFO.email}
                      </a>
                      <a
                        href={`mailto:${COMPANY_INFO.careersEmail}`}
                        className="block text-xs text-[#4A5B54] hover:text-[#057A55]"
                      >
                        Careers: {COMPANY_INFO.careersEmail}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#E6F4EE] text-[#057A55]">
                    <Globe className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <dt className="text-xs font-semibold text-[#5E7068]">
                      Official Portal
                    </dt>
                    <dd className="mt-0.5 text-sm text-[#0E1714]">
                      https://{COMPANY_INFO.website}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="rounded-2xl border border-[#057A55]/25 bg-[#F4FBF7] p-6 sm:p-7 space-y-4">
              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#057A55]">
                  <ShieldAlert className="h-4 w-4" aria-hidden="true" />
                  <span>Quick Response Team (QRT) Hotline</span>
                </div>
                <p className="font-mono text-2xl font-semibold tabular-nums text-[#0E1714]">
                  {COMPANY_INFO.qrtMobile}
                </p>
                <p className="text-sm leading-relaxed text-[#4A5B54]">
                  Dedicated direct line for existing Annual Maintenance Services (AMS) clients needing urgent infrastructure troubleshooting or on-site Kathmandu Valley dispatch.
                </p>
              </div>
              <div className="pt-1">
                <a
                  href={buildWhatsAppUrl(
                    COMPANY_INFO.whatsappNumber,
                    COMPANY_INFO.whatsappDefaultMessage
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2.5 rounded-lg bg-[#128C7E] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0E7367] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#057A55] whitespace-nowrap"
                >
                  <WhatsAppIcon className="h-5 w-5 shrink-0" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>
          </aside>
        </div>

        {/* Interactive Kathmandu Headquarters Map */}
        <GreenItOfficeMap />
      </section>
    </div>
  );
}
