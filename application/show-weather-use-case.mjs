import { telegramApiClient } from '../adapters/telegram-api-client.mjs';
import { weatherApiClient } from '../adapters/weather-api-client.mjs';

export const showWeatherUseCase = {
  async execute(chatId, city) {
    if (!city) {
      return telegramApiClient.sendMessage(chatId, 'Формат команды: /weather Minsk');
    }

    let text;
    try {
      const weather = await weatherApiClient.getCurrent(city);
      text = weather
        ? `${weather.city}: ${weather.temperature} ${weather.unit}`
        : 'Город не найден. Проверь название.';
    } catch {
      text = 'Сервис погоды временно недоступен. Попробуй позже.';
    }

    return telegramApiClient.sendMessage(chatId, text);
  },
};
