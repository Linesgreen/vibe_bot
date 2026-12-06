export const weatherApiClient = {
  async read(url) {
    const response = await fetch(url, { signal: AbortSignal.timeout(4_000) });
    if (!response.ok) {
      throw new Error('Open-Meteo request failed');
    }
    return response.json();
  },

  async getCurrent(city) {
    const search = new URL('https://geocoding-api.open-meteo.com/v1/search');
    search.search = new URLSearchParams({ name: city, count: '1' });
    const geocoding = await this.read(search);
    if (geocoding.error) {
      throw new Error('Open-Meteo geocoding error');
    }

    const place = geocoding.results?.[0];
    if (!place) {
      return null;
    }

    const forecast = new URL('https://api.open-meteo.com/v1/forecast');
    forecast.search = new URLSearchParams({
      latitude: place.latitude,
      longitude: place.longitude,
      current: 'temperature_2m',
    });
    const weather = await this.read(forecast);
    const temperature = weather.current?.temperature_2m;
    const unit = weather.current_units?.temperature_2m;
    if (!Number.isFinite(temperature) || typeof unit !== 'string') {
      throw new Error('Open-Meteo temperature unavailable');
    }

    return { city: place.name, temperature, unit };
  },
};
