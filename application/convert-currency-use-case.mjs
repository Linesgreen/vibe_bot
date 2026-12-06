import { frankfurterApiClient } from '../adapters/frankfurter-api-client.mjs';
import { telegramApiClient } from '../adapters/telegram-api-client.mjs';

export const convertCurrencyUseCase = {
  async execute(chatId, args) {
    const [input, base, quote] = args.map((arg) => arg.toUpperCase());
    const amount = Number(input);
    const code = /^[A-Z]{3}$/;
    if (args.length !== 3 || !Number.isFinite(amount) || amount <= 0 ||
        !code.test(base) || !code.test(quote)) {
      return telegramApiClient.sendMessage(chatId, 'Формат команды: /convert 100 USD EUR');
    }

    let text;
    try {
      const rate = await frankfurterApiClient.getRate(base, quote);
      const converted = amount * rate;
      if (!Number.isFinite(converted)) {
        text = 'Сумма слишком большая.';
      } else {
        const format = new Intl.NumberFormat('ru', { maximumFractionDigits: 2 });
        text = `${format.format(amount)} ${base} = ${format.format(converted)} ${quote}`;
      }
    } catch {
      text = 'Курс недоступен. Проверь коды валют или попробуй позже.';
    }

    return telegramApiClient.sendMessage(chatId, text);
  },
};
