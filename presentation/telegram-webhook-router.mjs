import { Hono } from 'hono';
import { webhookSecret } from '../token.mjs';
import { telegramMessageRouter } from './telegram-message-router.mjs';

export const telegramWebhookRouter = new Hono();

telegramWebhookRouter.post('/webhook', async (context) => {
  const secret = context.req.header('X-Telegram-Bot-Api-Secret-Token');
  if (!webhookSecret || secret !== webhookSecret) {
    return context.text('Unauthorized', 401);
  }

  let update;
  try {
    update = await context.req.json();
  } catch {
    return context.text('Bad Request', 400);
  }

  await telegramMessageRouter.handle(update);
  return context.body(null, 204);
});
