import { test as base } from '@playwright/test';
import { HNClient } from '../lib/apiClient.js';

export const test = base.extend({
  hn: async ({ request, baseURL }, use) => {
    const client = new HNClient(request, baseURL, { timeoutMs: 10_000, retries: 2, backoffMs: 300 });
    await use(client);
  }
});

export const expect = base.expect;
