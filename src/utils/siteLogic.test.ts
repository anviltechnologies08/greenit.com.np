import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppUrl,
  calculateGreenRoi,
  filterByCategory,
  resolveRoute,
  resolveRouteState,
  validateCareerApplication,
  validateContactForm,
} from './siteLogic';

test('resolveRoute and resolveRouteState map top-level and individual solution routes', () => {
  assert.equal(resolveRoute('/'), 'home');
  assert.equal(resolveRoute('/solutions'), 'solutions');
  assert.equal(resolveRoute('#/services'), 'services');
  assert.equal(resolveRoute('#/customers'), 'customers');
  assert.equal(resolveRoute('/CUSTOMERS/'), 'customers');
  assert.equal(resolveRoute('/CAREERS/'), 'careers');
  assert.equal(resolveRoute('/about?tab=qrt'), 'about');
  assert.equal(resolveRoute('/non-existent'), 'home');

  assert.deepEqual(resolveRouteState('#/solutions/virtualization'), {
    page: 'solutions',
    solutionSlug: 'virtualization',
  });
  assert.deepEqual(resolveRouteState('/solutions/email-security/'), {
    page: 'solutions',
    solutionSlug: 'email-security',
  });
  assert.deepEqual(resolveRouteState('#/solutions'), {
    page: 'solutions',
    solutionSlug: null,
  });
});

test('calculateGreenRoi computes server consolidation, energy savings, and messaging TCO', () => {
  const result = calculateGreenRoi(24, 300);
  assert.equal(result.physicalServers, 24);
  assert.equal(result.consolidatedHosts, 5);
  assert.equal(result.serversRetired, 19);
  assert.ok(result.annualKwhSaved > 50000);
  assert.ok(result.annualCo2KgReduced > 15000);
  assert.ok(result.messagingThreeYearSavingsUsd > 40000);

  // Small inputs clamp safely and never return negative savings
  const small = calculateGreenRoi(1, 5);
  assert.equal(small.physicalServers, 2);
  assert.ok(small.annualKwhSaved >= 0);
  assert.ok(small.messagingThreeYearSavingsUsd >= 0);
});

test('filterByCategory filters cleanly by category and department', () => {
  const items = [
    { id: '1', category: 'Virtualization', department: 'Engineering & Support' },
    { id: '2', category: 'Enterprise Email', department: 'Growth & Advisory' },
    { id: '3', category: 'Virtualization', department: 'Engineering & Support' },
  ];

  assert.equal(filterByCategory(items, 'All', 'category').length, 3);
  assert.equal(filterByCategory(items, 'Virtualization', 'category').length, 2);
  assert.equal(filterByCategory(items, 'Growth & Advisory', 'department').length, 1);
});

test('validateContactForm catches invalid inputs and passes valid submissions', () => {
  const invalidErrors = validateContactForm({
    fullName: '',
    organization: '',
    email: 'not-an-email',
    phone: '123',
    topic: '',
    message: 'Too short',
  });

  assert.ok(invalidErrors.fullName);
  assert.ok(invalidErrors.organization);
  assert.ok(invalidErrors.email);
  assert.ok(invalidErrors.phone);
  assert.ok(invalidErrors.topic);
  assert.ok(invalidErrors.message);

  const validErrors = validateContactForm({
    fullName: 'Aarav Paudel',
    organization: 'Himalayan Finance Ltd.',
    email: 'aarav@himalayanfinance.com.np',
    phone: '+977-9851034042',
    topic: 'Server Virtualization & Consolidation',
    message: 'We want to consolidate 18 physical servers and review AMS options.',
  });

  assert.deepEqual(validErrors, {});
});

test('validateCareerApplication validates required fields and note length', () => {
  const invalid = validateCareerApplication({
    roleId: 'systems-integration-engineer',
    fullName: 'A',
    email: 'bad@',
    phone: 'abc',
    experienceYears: '',
    coverNote: 'Short note',
  });

  assert.ok(invalid.fullName);
  assert.ok(invalid.email);
  assert.ok(invalid.phone);
  assert.ok(invalid.experienceYears);
  assert.ok(invalid.coverNote);

  const valid = validateCareerApplication({
    roleId: 'systems-integration-engineer',
    fullName: 'Nabin Gurung',
    email: 'nabin.gurung@example.com',
    phone: '+977-9841002233',
    experienceYears: '3 years',
    coverNote: 'Three years administering enterprise hypervisor clusters, SAN storage, and corporate messaging systems.',
  });

  assert.deepEqual(valid, {});
});

test('buildWhatsAppUrl strips formatting characters and encodes optional message text', () => {
  assert.equal(buildWhatsAppUrl('+977-9851034042'), 'https://wa.me/9779851034042');
  assert.equal(
    buildWhatsAppUrl('+977 985-103-4042', '  Hello Green IT Solutions  '),
    'https://wa.me/9779851034042?text=Hello%20Green%20IT%20Solutions'
  );
  assert.equal(buildWhatsAppUrl('9779851034042', '   '), 'https://wa.me/9779851034042');
});
