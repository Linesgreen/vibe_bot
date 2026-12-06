export const jokeApiClient = {
  async getJoke(category) {
    const response = await fetch(`https://v2.jokeapi.dev/joke/${encodeURIComponent(category)}?safe-mode`, {
      signal: AbortSignal.timeout(8_000),
    });
    if (!response.ok) {
      throw new Error('JokeAPI request failed');
    }

    const joke = await response.json();
    if (joke.error !== false) {
      throw new Error('JokeAPI returned an error');
    }

    return joke;
  },
};
