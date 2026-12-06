import { serve } from '@hono/node-server';
import { telegramApiClient } from './adapters/telegram-api-client.mjs';
import { httpApp } from './presentation/http-app.mjs';
import { botToken, webhookSecret } from './token.mjs';

if (!botToken || !/^[A-Za-z0-9_-]{1,256}$/.test(webhookSecret)) {
  console.error('Заполни botToken и webhookSecret в локальном token.mjs.');
  process.exit(1);
}

let webhookUrl;
try {
  const baseUrl = new URL(process.env.WEBHOOK_BASE_URL);
  if (baseUrl.protocol !== 'https:') {
    throw new Error('HTTPS required');
  }

  webhookUrl = new URL('/telegram/webhook', baseUrl);
} catch {
  console.error('Укажи публичный HTTPS-адрес туннеля в WEBHOOK_BASE_URL.');
  process.exit(1);
}

const port = Number(process.env.PORT ?? 3002);
const server = serve({ fetch: httpApp.fetch, port }, async (info) => {
  try {
    await telegramApiClient.setWebhook(webhookUrl.href);
    console.log(`Сервер слушает порт ${info.port}. Вебхук зарегистрирован.`);
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
    server.close();
  }
});
