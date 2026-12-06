import { botToken, webhookSecret } from '../token.mjs';

export const telegramApiClient = {
  async request(method, payload) {
    try {
      const response = await fetch(`https://api.telegram.org/bot${botToken}/${method}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(10_000),
      });

      if (response.ok && (await response.json()).ok === true) {
        return;
      }
    } catch {
      // Keep transport errors from exposing the URL with the token.
    }

    throw new Error(`Запрос Telegram Bot API (${method}) завершился ошибкой.`);
  },

  setWebhook(url) {
    return this.request('setWebhook', { url, secret_token: webhookSecret });
  },

  sendMessage(chatId, text) {
    return this.request('sendMessage', { chat_id: chatId, text });
  },
};
