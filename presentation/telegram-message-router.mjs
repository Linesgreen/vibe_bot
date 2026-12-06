import { convertCurrencyUseCase } from '../application/convert-currency-use-case.mjs';
import { showCommandsUseCase } from '../application/show-commands-use-case.mjs';
import { showJokeUseCase } from '../application/show-joke-use-case.mjs';
import { showWeatherUseCase } from '../application/show-weather-use-case.mjs';

export const telegramMessageRouter = {
  async handle(update) {
    const message = update?.message;
    if (typeof message?.text !== 'string' || !Number.isSafeInteger(message.chat?.id)) {
      return;
    }

    const [command, ...args] = message.text.trim().split(/\s+/);
    switch (command) {
      case '/start':
        await showCommandsUseCase.execute(message.chat.id);
        break;
      case '/convert':
        await convertCurrencyUseCase.execute(message.chat.id, args);
        break;
      case '/joke':
        await showJokeUseCase.execute(message.chat.id, args);
        break;
      case '/weather':
        await showWeatherUseCase.execute(message.chat.id, args.join(' '));
        break;
    }
  },
};
