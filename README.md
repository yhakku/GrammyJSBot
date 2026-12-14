# GrammyJSBot

Тестовый бот для изучения фреймворка Grammy

## Технологии

Node.js, grammY, dotenv, nodemon, Prettier

## Запуск

1. Установите [Node.js](https://nodejs.org/) (LTS-версию) и создайте бота через @BotFather в Telegram, чтобы получить токен.
2. Склонируйте репозиторий и перейдите в папку проекта:
   ```bash
   git clone https://github.com/yhakku/GrammyJSBot.git
   cd GrammyJSBot
   ```
3. Создайте файл `.env` на основе `.env.example` и впишите свой токен:
   ```bash
   cp .env.example .env
   ```
   ```
   BOT_API_KEY=ваш_токен
   ```
4. Установите зависимости:
   ```bash
   npm i
   ```
5. Запустите бота:
   ```bash
   npm start
   ```

## Команды бота

```bash
/start
```
