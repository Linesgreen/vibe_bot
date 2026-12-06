import { telegramApiClient } from '../adapters/telegram-api-client.mjs';

export const showCommandsUseCase = {
  execute(chatId) {
    const text = [
      'Привет! Доступные команды:',
      '/start — показать эту подсказку',
      '/convert 100 USD EUR — конвертировать валюту',
      '/weather Minsk — узнать текущую температуру',
      '/joke или /joke programming — получить случайную шутку',
    ].join('\n');
    return telegramApiClient.sendMessage(chatId, text);
  },
};
