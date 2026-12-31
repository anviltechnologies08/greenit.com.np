import type { PageKey } from '../data/greenItContent';

export interface GreenRoiResult {
  physicalServers: number;
  consolidatedHosts: number;
  serversRetired: number;
  annualKwhSaved: number;
  annualCo2KgReduced: number;
  annualPowerCostSavedNpr: number;
  messagingThreeYearSavingsUsd: number;
}

export interface ContactFormData {
  fullName: string;
  organization: string;
  email: string;
  phone: string;
  topic: string;
  message: string;
}

export interface CareerApplicationData {
  roleId: string;
  fullName: string;
  email: string;
  phone: string;
  experienceYears: string;
  coverNote: string;
}

export type ValidationErrors<T> = Partial<Record<keyof T, string>>;

const VALID_PAGES: PageKey[] = ['home', 'about', 'solutions', 'services', 'customers', 'careers', 'contact'];

export interface RouteState {
  page: PageKey;
  solutionSlug: string | null;
}

export function resolveRouteState(pathnameOrHash: string): RouteState {
  const cleaned = pathnameOrHash
    .replace(/^#/, '')
    .split('?')[0]
    .replace(/^\/+|\/+$/g, '')
    .toLowerCase();

  if (!cleaned || cleaned === 'index.html') {
    return { page: 'home', solutionSlug: null };
  }

  const segments = cleaned.split('/').filter(Boolean);
  const head = segments[0];

  if (head === 'solutions' && segments[1]) {
    return { page: 'solutions', solutionSlug: segments[1] };
  }

  if (VALID_PAGES.includes(head as PageKey)) {
    return { page: head as PageKey, solutionSlug: null };
  }

  return { page: 'home', solutionSlug: null };
}

export function resolveRoute(pathnameOrHash: string): PageKey {
  return resolveRouteState(pathnameOrHash).page;
}

export function calculateGreenRoi(physicalServers: number, mailboxes: number): GreenRoiResult {
  const safeServers = Math.max(2, Math.min(200, Math.round(physicalServers)));
  const safeMailboxes = Math.max(10, Math.min(5000, Math.round(mailboxes)));

  // Target 7:1 consolidation ratio with minimum N+1 (2 hosts) for HA resilience
  const consolidatedHosts = Math.max(2, Math.ceil(safeServers / 7) + 1);
  const effectiveHosts = Math.min(safeServers, consolidatedHosts);
  const serversRetired = Math.max(0, safeServers - effectiveHosts);

  // Typical enterprise physical server draws ~320W + 1.5 PUE cooling = ~480W continuous (4,205 kWh/year)
  // Consolidated virtualization host draws slightly higher (~520W * 1.4 = 728W)
  const legacyAnnualKwh = safeServers * 0.48 * 8760;
  const virtualAnnualKwh = effectiveHosts * 0.728 * 8760;
  const annualKwhSaved = Math.max(0, Math.round(legacyAnnualKwh - virtualAnnualKwh));

  // Blended commercial grid + diesel backup factor in Nepal (~0.35 kg CO2 per kWh saved)
  const annualCo2KgReduced = Math.round(annualKwhSaved * 0.35);

  // Blended commercial tariff + backup inverter/generator cost (~NPR 16 / kWh)
  const annualPowerCostSavedNpr = annualKwhSaved * 16;

  // Per-user SaaS email (~$6/user/mo -> $216 over 3 yrs) vs sovereign on-premises enterprise mail infrastructure
  const saasThreeYearUsd = safeMailboxes * 6 * 36;
  const localMessagingThreeYearUsd = 4800 + safeMailboxes * 42;
  const messagingThreeYearSavingsUsd = Math.max(0, Math.round(saasThreeYearUsd - localMessagingThreeYearUsd));

  return {
    physicalServers: safeServers,
    consolidatedHosts: effectiveHosts,
    serversRetired,
    annualKwhSaved,
    annualCo2KgReduced,
    annualPowerCostSavedNpr,
    messagingThreeYearSavingsUsd,
  };
}

export function filterByCategory<T extends { category?: string; department?: string }>(
  items: T[],
  selected: string,
  field: 'category' | 'department' = 'category'
): T[] {
  if (!selected || selected === 'All') {
    return items;
  }
  return items.filter((item) => item[field] === selected);
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^[+]?[\d\s()-]{7,20}$/;

export function validateContactForm(data: ContactFormData): ValidationErrors<ContactFormData> {
  const errors: ValidationErrors<ContactFormData> = {};

  if (!data.fullName.trim() || data.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }
  if (!data.organization.trim()) {
    errors.organization = 'Please provide your company or institution name.';
  }
  if (!EMAIL_PATTERN.test(data.email.trim())) {
    errors.email = 'Please enter a valid work email address.';
  }
  if (!PHONE_PATTERN.test(data.phone.trim())) {
    errors.phone = 'Please enter a valid phone number (e.g., +977-9851034042).';
  }
  if (!data.topic.trim()) {
    errors.topic = 'Please select a service or solution area.';
  }
  if (!data.message.trim() || data.message.trim().length < 12) {
    errors.message = 'Please share a brief description of your requirement (at least 12 characters).';
  }

  return errors;
}

export function validateCareerApplication(
  data: CareerApplicationData
): ValidationErrors<CareerApplicationData> {
  const errors: ValidationErrors<CareerApplicationData> = {};

  if (!data.fullName.trim() || data.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }
  if (!EMAIL_PATTERN.test(data.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!PHONE_PATTERN.test(data.phone.trim())) {
    errors.phone = 'Please enter a valid contact number.';
  }
  if (!data.experienceYears.trim()) {
    errors.experienceYears = 'Please indicate your years of experience.';
  }
  if (!data.coverNote.trim() || data.coverNote.trim().length < 20) {
    errors.coverNote = 'Please include a short note on your relevant experience (at least 20 characters).';
  }

  return errors;
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat('en-US').format(value);
}

export function buildWhatsAppUrl(phoneNumber: string, message?: string): string {
  const digits = phoneNumber.replace(/\D/g, '');
  const baseUrl = `https://wa.me/${digits}`;
  const trimmed = message?.trim();
  if (!trimmed) {
    return baseUrl;
  }
  return `${baseUrl}?text=${encodeURIComponent(trimmed)}`;
}
