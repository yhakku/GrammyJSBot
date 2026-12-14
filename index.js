require('dotenv').config();
const { Bot, GrammyError, HttpError } = require('grammy');

const bot = new Bot(process.env.BOT_API_KEY);

bot.api.setMyCommands([
  {
    command: 'start',
    description: 'Запуск бота',
  },
  {
    command: 'saysomething',
    description: 'Получить от бота какое-либо сообщение для теста',
  },
]);

bot.command('start', async (ctx) => {
  await ctx.reply('Привет! Я — бот');
});

const phrases = [
  'Жизнь как коробка шоколадных конфет: никогда не знаешь, какая начинка тебе попадется',
  'Мы ходим на работу, которую ненавидим, чтобы купить вещи, которые нам не нужны',
  'Признавать свои ошибки тяжело, особенно, когда долго ошибался',
  'Высказывать свои мысли вслух может быть опасно',
  'Знаете, забавно получается: начинаешь ценить радости жизни, только когда оказываешься вдали от дома',
  'Что бы делало твое добро, если бы не существовало зла, и как бы выглядела земля, если бы с нее исчезли тени?',
  'Я не хочу выживать. Я хочу жить',
  'У каждого свой ад — это не обязательно огонь и смола! Наш ад — это жизнь впустую',
  'Честность – понятие растяжимое. Сказала честно, а сделала подло',
  'Нет ничего лучше, чем быть дома',
  'Нет ничего лучше, чем быть дома',
  'Часто преступление для одного становится позором для другого',
  'Ты так долго носишь маску, что забываешь, кто ты был под ней',
  'Когда вы читаете, не пытайтесь угадывать, что думает автор. Думайте сами',
];

bot.command('saysomething', async (ctx) => {
  const index = Math.floor(Math.random() * phrases.length);
  await ctx.reply(phrases[index]);
});

bot.catch((err) => {
  const ctx = err.ctx;
  console.error(`Error while handling update ${ctx.update.update_id}:`);
  const e = err.error;
  if (e instanceof GrammyError) {
    console.error('Error in request:', e.description);
  } else if (e instanceof HttpError) {
    console.error('Could not contact Telegram:', e);
  } else {
    console.error('Unknown error:', e);
  }
});

bot.start();
