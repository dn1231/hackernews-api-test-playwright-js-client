// Centralized API client for HackerNews using Playwright's request fixture

export class HNClient {
  /**
   * @param {import('@playwright/test').APIRequestContext} request
   * @param {string} baseURL
   * @param {{timeoutMs?: number, retries?: number, backoffMs?: number}} [opts]
   */
  constructor(request, baseURL, opts = {}) {
    this.request = request;
    this.baseURL = baseURL?.replace(/\/$/, '') || 'https://hacker-news.firebaseio.com/v0';
    this.timeoutMs = opts.timeoutMs ?? 10_000;
    this.retries = opts.retries ?? 2;
    this.backoffMs = opts.backoffMs ?? 300;
  }

  _sleep(ms) {
    return new Promise(res => setTimeout(res, ms));
  }

  async _get(path) {
    const url = `${this.baseURL}/${path.replace(/^\//, '')}`;
    let attempt = 0;
    let lastErr;
    while (attempt <= this.retries) {
      try {
        const res = await this.request.get(url, { timeout: this.timeoutMs });
        if (res.status() >= 500) {
          // retry on server errors
          throw new Error(`Server ${res.status()} ${res.statusText()}`);
        }
        return res;
      } catch (err) {
        lastErr = err;
        if (attempt === this.retries) break;
        await this._sleep(this.backoffMs * Math.max(1, attempt + 1));
        attempt++;
      }
    }
    throw new Error(`GET ${url} failed after ${this.retries + 1} attempts: ${lastErr}`);
  }

  async getTopStoriesIds() {
    const res = await this._get('topstories.json');
    if (!res.ok()) throw new Error(`topstories failed: ${res.status()}`);
    const data = await res.json();
    if (!Array.isArray(data)) throw new Error('Expected array of IDs');
    return data.map(x => Number(x));
  }

  async getItem(id) {
    const res = await this._get(`item/${Number(id)}.json`);
    // HN returns 200 with JSON null when item doesn't exist
    const data = await res.json();
    return data;
  }
}
