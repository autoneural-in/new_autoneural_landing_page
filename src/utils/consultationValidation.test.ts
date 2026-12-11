import test from 'node:test';
import assert from 'node:assert/strict';
import { validateConsultationInput } from './consultationValidation';

test('validateConsultationInput accepts complete valid enquiry', () => {
  const result = validateConsultationInput({
    fullName: 'Aarav Sen',
    email: 'aarav@example.com',
    phone: '+91 98300 11223',
    company: 'Bengal Logistics Pvt Ltd',
    requiredService: 'AI Agent Development',
    projectDetails: 'Need a bilingual WhatsApp assistant linked to our ERP stock system.',
  });

  assert.equal(result.valid, true);
  assert.deepEqual(result.errors, {});
  assert.equal(result.data.fullName, 'Aarav Sen');
});

test('validateConsultationInput flags missing and malformed fields without silent fallbacks', () => {
  const result = validateConsultationInput({
    fullName: 'A',
    email: 'not-an-email',
    phone: '123',
    company: '',
    requiredService: '',
    projectDetails: 'short',
  });

  assert.equal(result.valid, false);
  assert.ok(result.errors.fullName);
  assert.ok(result.errors.email);
  assert.ok(result.errors.phone);
  assert.ok(result.errors.requiredService);
  assert.ok(result.errors.projectDetails);
});
