# Telegram-бот для week1

## Локальный запуск

Понадобятся Node.js 24, npm и `cloudflared`.

1. Установи зависимости через `npm ci`.
2. Создай бота через @BotFather. Скопируй `token.example.mjs` в `token.mjs` и заполни `botToken` и `webhookSecret`. Для отдельного секрета вебхука можно сгенерировать UUID командой `node -p "require('node:crypto').randomUUID()"`.
3. В первом терминале запусти `cloudflared tunnel --url http://localhost:3002`.
4. Во втором терминале передай выданный туннелем HTTPS-адрес и запусти бота.

   ```bash
   WEBHOOK_BASE_URL=https://example.trycloudflare.com npm start
   ```

5. После регистрации вебхука отправь боту `/start` в Telegram. Если адрес туннеля поменялся, перезапусти бота с новым адресом.
