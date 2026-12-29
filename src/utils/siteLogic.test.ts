import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateGreenRoi,
  filterByCategory,
  resolveRoute,
  validateCareerApplication,
  validateContactForm,
} from './siteLogic';

test('resolveRoute maps valid routes and defaults unknown paths to home', () => {
  assert.equal(resolveRoute('/'), 'home');
  assert.equal(resolveRoute('/solutions'), 'solutions');
  assert.equal(resolveRoute('#/services'), 'services');
  assert.equal(resolveRoute('/CAREERS/'), 'careers');
  assert.equal(resolveRoute('/about?tab=qrt'), 'about');
  assert.equal(resolveRoute('/non-existent'), 'home');
});

test('calculateGreenRoi computes server consolidation, energy savings, and Exchange TCO', () => {
  const result = calculateGreenRoi(24, 300);
  assert.equal(result.physicalServers, 24);
  assert.equal(result.consolidatedHosts, 5);
  assert.equal(result.serversRetired, 19);
  assert.ok(result.annualKwhSaved > 50000);
  assert.ok(result.annualCo2KgReduced > 15000);
  assert.ok(result.exchangeThreeYearSavingsUsd > 40000);

  // Small inputs clamp safely and never return negative savings
  const small = calculateGreenRoi(1, 5);
  assert.equal(small.physicalServers, 2);
  assert.ok(small.annualKwhSaved >= 0);
  assert.ok(small.exchangeThreeYearSavingsUsd >= 0);
});

test('filterByCategory filters cleanly by category and department', () => {
  const items = [
    { id: '1', category: 'Virtualization', department: 'Engineering & Support' },
    { id: '2', category: 'Enterprise Email', department: 'Growth & Content' },
    { id: '3', category: 'Virtualization', department: 'Engineering & Support' },
  ];

  assert.equal(filterByCategory(items, 'All', 'category').length, 3);
  assert.equal(filterByCategory(items, 'Virtualization', 'category').length, 2);
  assert.equal(filterByCategory(items, 'Growth & Content', 'department').length, 1);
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
    topic: 'Server & Desktop Virtualization',
    message: 'We want to consolidate 18 physical servers and review AMS options.',
  });

  assert.deepEqual(validErrors, {});
});

test('validateCareerApplication validates required fields and note length', () => {
  const invalid = validateCareerApplication({
    roleId: 'support-engineer-vmware',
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
    roleId: 'support-engineer-vmware',
    fullName: 'Nabin Gurung',
    email: 'nabin.gurung@example.com',
    phone: '+977-9841002233',
    experienceYears: '3 years',
    coverNote: 'Three years administering VMware vSphere clusters, Veeam backups, and Microsoft Exchange.',
  });

  assert.deepEqual(valid, {});
});
