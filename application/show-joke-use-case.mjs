import { jokeApiClient } from '../adapters/joke-api-client.mjs';
import { telegramApiClient } from '../adapters/telegram-api-client.mjs';

const categories = ['Any', 'Programming', 'Misc', 'Dark', 'Pun', 'Spooky', 'Christmas'];

export const showJokeUseCase = {
  async execute(chatId, args) {
    const category = args.length === 0
      ? 'Any'
      : categories.find((name) => name.toLowerCase() === args[0].toLowerCase());

    if (args.length > 1 || !category) {
      return telegramApiClient.sendMessage(chatId,
        `Неизвестная категория. Пример: /joke programming. Категории: ${categories.join(', ')}.`);
    }

    let text = 'Сервис шуток временно недоступен. Попробуй позже.';
    try {
      const joke = await jokeApiClient.getJoke(category);
      if (joke.type === 'single' && typeof joke.joke === 'string' && joke.joke.trim()) {
        text = joke.joke;
      } else if (joke.type === 'twopart' && typeof joke.setup === 'string' && joke.setup.trim() &&
                 typeof joke.delivery === 'string' && joke.delivery.trim()) {
        text = `${joke.setup}\n\n${joke.delivery}`;
      }
    } catch {
      // The default reply also covers HTTP and network errors.
    }

    return telegramApiClient.sendMessage(chatId, text);
  },
};
