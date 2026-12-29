import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Award,
  Briefcase,
  Building2,
  Check,
  CheckCircle2,
  Clock,
  MapPin,
  Users,
  X,
} from 'lucide-react';
import { CAREER_ROLES, COMPANY_INFO, type CareerRole } from '../data/greenItContent';
import {
  filterByCategory,
  validateCareerApplication,
  type CareerApplicationData,
  type ValidationErrors,
} from '../utils/siteLogic';

const DEPARTMENTS = ['All', 'Engineering & Support', 'Growth & Advisory'] as const;

interface SubmittedApplication {
  roleId: string;
  roleTitle: string;
  applicantName: string;
  email: string;
}

export function CareersPage() {
  const [selectedDept, setSelectedDept] = useState<string>('All');
  const [activeRole, setActiveRole] = useState<CareerRole | null>(null);
  const [submittedApps, setSubmittedApps] = useState<SubmittedApplication[]>([]);

  const [formData, setFormData] = useState<CareerApplicationData>({
    roleId: '',
    fullName: '',
    email: '',
    phone: '',
    experienceYears: '',
    coverNote: '',
  });
  const [errors, setErrors] = useState<ValidationErrors<CareerApplicationData>>({});

  const visibleRoles = filterByCategory(CAREER_ROLES, selectedDept, 'department');

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveRole(null);
      }
    };
    if (activeRole) {
      window.addEventListener('keydown', handleEsc);
      return () => window.removeEventListener('keydown', handleEsc);
    }
  }, [activeRole]);

  const openApplication = (role: CareerRole) => {
    setActiveRole(role);
    setFormData({
      roleId: role.id,
      fullName: '',
      email: '',
      phone: '',
      experienceYears: '',
      coverNote: '',
    });
    setErrors({});
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeRole) return;

    const validation = validateCareerApplication(formData);
    setErrors(validation);
    if (Object.keys(validation).length > 0) {
      return;
    }

    setSubmittedApps((prev) => [
      ...prev.filter((app) => app.roleId !== activeRole.id),
      {
        roleId: activeRole.id,
        roleTitle: activeRole.title,
        applicantName: formData.fullName.trim(),
        email: formData.email.trim(),
      },
    ]);
    setActiveRole(null);
  };

  return (
    <div className="animate-page-enter">
      {/* Page Hero */}
      <section className="mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 pb-12 pt-8 sm:px-8 sm:pb-14 sm:pt-12 lg:px-10 lg:pt-14 xl:px-12">
        <div className="max-w-3xl space-y-3.5 sm:space-y-4">
          <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#057A55]">
            <Briefcase className="h-4 w-4" aria-hidden="true" />
            <span>Careers at Green IT Solutions · Kathmandu</span>
          </p>
          <h1 className="font-display text-[clamp(1.85rem,3.6vw,3.25rem)] font-bold leading-[1.12] tracking-tight text-[#0E1714]">
            Build Nepal’s most dependable enterprise infrastructure.
          </h1>
          <p className="text-[15px] sm:text-base leading-relaxed text-[#4A5B54]">
            We recruit dynamic full-time and part-time engineers, technicians, technical sales leaders, and analysts who value precision troubleshooting, vendor-certified skills, and long-term client trust.
          </p>
        </div>

        {/* Culture Highlights */}
        <div className="mt-8 sm:mt-10 grid gap-4 sm:gap-5 sm:grid-cols-3">
          <div className="card-interactive rounded-2xl border border-[#DCE5E0] bg-white p-6">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E6F4EE] text-[#057A55]">
              <Award className="h-5 w-5" aria-hidden="true" />
            </span>
            <p className="mt-4 font-display text-lg font-bold text-[#0E1714]">
              Multi-Domain Certification Path
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-[#4A5B54]">
              Hands-on production exposure across enterprise virtualization, SAN/NAS storage, sovereign messaging, core networking, backup systems, and cybersecurity.
            </p>
          </div>
          <div className="card-interactive rounded-2xl border border-[#DCE5E0] bg-white p-6">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E6F4EE] text-[#057A55]">
              <Building2 className="h-5 w-5" aria-hidden="true" />
            </span>
            <p className="mt-4 font-display text-lg font-bold text-[#0E1714]">
              Real Enterprise Scale
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-[#4A5B54]">
              Architect and maintain critical data centers serving Nepal’s banks, hydropower utilities, manufacturing groups, and national agencies.
            </p>
          </div>
          <div className="card-interactive rounded-2xl border border-[#DCE5E0] bg-white p-6">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E6F4EE] text-[#057A55]">
              <Users className="h-5 w-5" aria-hidden="true" />
            </span>
            <p className="mt-4 font-display text-lg font-bold text-[#0E1714]">
              Direct QRT Mentorship
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-[#4A5B54]">
              Work side by side with senior QRT leads at our Adarsha Nagar, Kathmandu office with flexible full-time and part-time tracks.
            </p>
          </div>
        </div>
      </section>

      {/* Open Roles Directory */}
      <section className="border-t border-[#E2E8E5] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-8 lg:px-10 xl:px-12">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="space-y-1">
              <h2 className="font-display text-2xl font-bold text-[#0E1714]">
                Open Positions
              </h2>
              <p className="text-sm text-[#4A5B54]">
                <span className="font-mono font-semibold tabular-nums text-[#0E1714]">
                  {visibleRoles.length}
                </span>{' '}
                openings available · You may also send your CV directly to{' '}
                <a
                  href={`mailto:${COMPANY_INFO.careersEmail}`}
                  className="font-semibold text-[#057A55] hover:underline"
                >
                  {COMPANY_INFO.careersEmail}
                </a>
              </p>
            </div>

            <div
              role="group"
              aria-label="Filter open roles by department"
              className="flex flex-wrap items-center gap-1 rounded-lg bg-[#E9F0EC] p-1"
            >
              {DEPARTMENTS.map((dept) => {
                const active = selectedDept === dept;
                return (
                  <button
                    key={dept}
                    type="button"
                    onClick={() => setSelectedDept(dept)}
                    aria-pressed={active}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-white text-[#0E1714] shadow-xs'
                        : 'text-[#4A5B54] hover:text-[#0E1714]'
                    }`}
                  >
                    {dept}
                  </button>
                );
              })}
            </div>
          </div>

          {submittedApps.length > 0 && (
            <div
              role="status"
              className="mt-6 flex items-start gap-3 rounded-xl border border-[#057A55]/30 bg-[#E6F4EE] p-4 text-sm text-[#0E1714] animate-panel-fade"
            >
              <CheckCircle2
                className="mt-0.5 h-5 w-5 shrink-0 text-[#057A55]"
                aria-hidden="true"
              />
              <div>
                <p className="font-semibold">
                  Application received ({submittedApps.length} submitted in this session)
                </p>
                <p className="mt-0.5 text-xs text-[#2F3E38]">
                  Latest: {submittedApps[submittedApps.length - 1].applicantName} for{' '}
                  {submittedApps[submittedApps.length - 1].roleTitle}. Our Kathmandu recruitment team will respond to{' '}
                  {submittedApps[submittedApps.length - 1].email}.
                </p>
              </div>
            </div>
          )}

          <div className="mt-8 space-y-5">
            {visibleRoles.map((role) => {
              const appliedRecord = submittedApps.find((a) => a.roleId === role.id);
              return (
                <article
                  key={role.id}
                  className="card-interactive rounded-2xl border border-[#DCE5E0] bg-white p-6 sm:p-7 animate-panel-fade"
                >
                  <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                    <div className="max-w-3xl space-y-3">
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#5E7068]">
                        <span className="font-semibold text-[#057A55]">{role.department}</span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                          {role.employmentType}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                          {role.location}
                        </span>
                        <span>{role.experience}</span>
                      </div>

                      <h3 className="font-display text-xl font-bold text-[#0E1714] sm:text-2xl">
                        {role.title}
                      </h3>

                      <p className="text-sm leading-relaxed text-[#4A5B54]">
                        {role.summary}
                      </p>

                      <ul className="space-y-1.5 border-t border-[#EDF2EF] pt-3.5 text-sm text-[#2F3E38]">
                        {role.requirements.map((req) => (
                          <li key={req} className="flex items-start gap-2">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#057A55]" aria-hidden="true" />
                            <span>{req}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="shrink-0">
                      {appliedRecord ? (
                        <div className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#057A55]/40 bg-[#E6F4EE] px-4 py-2 text-xs font-semibold text-[#057A55]">
                          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                          Applied as {appliedRecord.applicantName}
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => openApplication(role)}
                          aria-label={`Apply for ${role.title}`}
                          className="inline-flex min-h-[42px] w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-[#057A55] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#046C4E] whitespace-nowrap cursor-pointer"
                        >
                          Apply for Role
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Accessible Application Modal */}
      {activeRole && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="apply-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0E1714]/55 p-4 backdrop-blur-xs"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setActiveRole(null);
            }
          }}
        >
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-[#DCE5E0] bg-white p-6 sm:p-7 shadow-xl animate-panel-fade">
            <div className="flex items-start justify-between gap-4 border-b border-[#E2E8E5] pb-4">
              <div>
                <p className="text-xs font-semibold text-[#057A55]">
                  {activeRole.department} · {activeRole.employmentType}
                </p>
                <h2
                  id="apply-modal-title"
                  className="mt-1 font-display text-xl font-bold text-[#0E1714]"
                >
                  Apply: {activeRole.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveRole(null)}
                aria-label="Close application dialog"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#DCE5E0] text-[#4A5B54] hover:text-[#0E1714] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="apply-name"
                  className="block text-xs font-semibold text-[#2F3E38]"
                >
                  Full Name
                </label>
                <input
                  id="apply-name"
                  type="text"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  placeholder="e.g., Nabin Gurung"
                  className="mt-1.5 w-full rounded-lg border border-[#D4DDD8] bg-[#F8FAF9] px-3.5 py-2.5 text-sm text-[#0E1714] focus:border-[#057A55] focus:bg-white focus:outline-none"
                />
                {errors.fullName && (
                  <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>
                )}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="apply-email"
                    className="block text-xs font-semibold text-[#2F3E38]"
                  >
                    Email Address
                  </label>
                  <input
                    id="apply-email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="you@domain.com"
                    className="mt-1.5 w-full rounded-lg border border-[#D4DDD8] bg-[#F8FAF9] px-3.5 py-2.5 text-sm text-[#0E1714] focus:border-[#057A55] focus:bg-white focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="apply-phone"
                    className="block text-xs font-semibold text-[#2F3E38]"
                  >
                    Phone Number
                  </label>
                  <input
                    id="apply-phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+977-98XXXXXXXX"
                    className="mt-1.5 w-full rounded-lg border border-[#D4DDD8] bg-[#F8FAF9] px-3.5 py-2.5 text-sm text-[#0E1714] focus:border-[#057A55] focus:bg-white focus:outline-none"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-red-600">{errors.phone}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="apply-exp"
                  className="block text-xs font-semibold text-[#2F3E38]"
                >
                  Relevant Experience
                </label>
                <input
                  id="apply-exp"
                  type="text"
                  value={formData.experienceYears}
                  onChange={(e) => setFormData({ ...formData, experienceYears: e.target.value })}
                  placeholder="e.g., 3 years enterprise virtualization, storage & networking"
                  className="mt-1.5 w-full rounded-lg border border-[#D4DDD8] bg-[#F8FAF9] px-3.5 py-2.5 text-sm text-[#0E1714] focus:border-[#057A55] focus:bg-white focus:outline-none"
                />
                {errors.experienceYears && (
                  <p className="mt-1 text-xs text-red-600">
                    {errors.experienceYears}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="apply-note"
                  className="block text-xs font-semibold text-[#2F3E38]"
                >
                  Short Experience Note
                </label>
                <textarea
                  id="apply-note"
                  rows={4}
                  value={formData.coverNote}
                  onChange={(e) => setFormData({ ...formData, coverNote: e.target.value })}
                  placeholder="Briefly summarize your certifications, infrastructure projects, or technical sales/analysis background..."
                  className="mt-1.5 w-full rounded-lg border border-[#D4DDD8] bg-[#F8FAF9] px-3.5 py-2.5 text-sm text-[#0E1714] focus:border-[#057A55] focus:bg-white focus:outline-none"
                />
                {errors.coverNote && (
                  <p className="mt-1 text-xs text-red-600">{errors.coverNote}</p>
                )}
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setActiveRole(null)}
                  className="min-h-[42px] rounded-lg border border-[#DCE5E0] px-4 py-2 text-sm font-medium text-[#4A5B54] hover:text-[#0E1714] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="min-h-[42px] rounded-lg bg-[#057A55] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#046C4E] cursor-pointer"
                >
                  Submit Application
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
