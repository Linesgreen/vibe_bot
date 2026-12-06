export const frankfurterApiClient = {
  async getRate(base, quote) {
    const url = new URL('https://api.frankfurter.dev/v2/rates');
    url.search = new URLSearchParams({ base, quotes: quote });
    const response = await fetch(url, { signal: AbortSignal.timeout(8_000) });
    if (!response.ok) {
      throw new Error('Frankfurter request failed');
    }

    const rates = await response.json();
    const rate = rates.find((row) => row.base === base && row.quote === quote)?.rate;
    if (!Number.isFinite(rate) || rate <= 0) {
      throw new Error('Frankfurter rate unavailable');
    }

    return rate;
  },
};
