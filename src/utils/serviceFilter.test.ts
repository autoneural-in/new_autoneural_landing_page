import test from 'node:test';
import assert from 'node:assert/strict';
import { ALL_SERVICES } from '../data/services';
import { filterServices } from './serviceFilter';

test('ALL_SERVICES includes all 21 supplied services with autoneural.in URLs', () => {
  assert.equal(ALL_SERVICES.length, 21);
  for (const service of ALL_SERVICES) {
    assert.ok(service.url.startsWith('https://autoneural.in/'));
  }
});

test('filterServices filters accurately by category and search query', () => {
  const engineering = filterServices(ALL_SERVICES, 'engineering', '');
  assert.equal(engineering.length, 7);

  const whatsappResult = filterServices(ALL_SERVICES, 'all', 'whatsapp');
  assert.equal(whatsappResult.length, 1);
  assert.equal(whatsappResult[0].id, 'ai-agent-development');

  const emptyResult = filterServices(ALL_SERVICES, 'all', 'nonexistent-service-xyz');
  assert.equal(emptyResult.length, 0);

  const erpResult = filterServices(ALL_SERVICES, 'all', 'ERP');
  assert.ok(erpResult.some((s) => s.id === 'erp-development'));
});
