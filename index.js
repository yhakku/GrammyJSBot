require('dotenv').config();
const { Bot, GrammyError, HttpError, Keyboard, InlineKeyboard } = require('grammy');
const { hydrate } = require('@grammyjs/hydrate');
const http = require('node:http');

const bot = new Bot(process.env.BOT_API_KEY);
bot.use(hydrate());

bot.api.setMyCommands([
  {
    command: 'start',
    description: 'Запуск бота',
  },
  {
    command: 'order',
    description: 'Информация о заказе',
  },
  {
    command: 'channel',
    description: 'Перейти в тг-канал',
  },
  {
    command: 'choice',
    description: 'Выбрать цифру из предложенных',
  },
  {
    command: 'saysomething',
    description: 'Получить от бота какое-либо сообщение для теста',
  },
  {
    command: 'id',
    description: 'Получить от бота свой ID телеграма',
  },
  {
    command: 'mood',
    description: 'Бот хочет узнать как у тебя настроение, нужно выбрать один из вариантов',
  },
  {
    command: 'share',
    description: 'Клавиатура с возможностью поделиться контактом, гео и создать опрос',
  },
]);

bot.command('start', async (ctx) => {
  await ctx.reply('Привет! Я — бот');
});

const orderKeyboard = new InlineKeyboard()
  .text('Статус заказа', 'order-status')
  .row()
  .text('Написать в поддержку', 'support');
const backKeyboard = new InlineKeyboard().text('Назад', 'back');

bot.command('order', async (ctx) => {
  await ctx.reply('Выберите пункт меню', {
    reply_markup: orderKeyboard,
  });
});

bot.callbackQuery('order-status', async (ctx) => {
  await ctx.answerCallbackQuery();
  await ctx.callbackQuery.message.editText('Статус заказа: Готовится', {
    reply_markup: backKeyboard,
  });
});

bot.callbackQuery('support', async (ctx) => {
  await ctx.answerCallbackQuery();
  await ctx.callbackQuery.message.editText('Напишите ваш вопрос', {
    reply_markup: backKeyboard,
  });
});

bot.callbackQuery('back', async (ctx) => {
  await ctx.answerCallbackQuery();
  await ctx.callbackQuery.message.editText('Выберите пункт меню', {
    reply_markup: orderKeyboard,
  });
});

bot.command('channel', async (ctx) => {
  const inlineKeyboard = new InlineKeyboard().url('Перейти в тг-канал', process.env.TG_CHANNEL);

  await ctx.reply('Нажми на кнопку', {
    reply_markup: inlineKeyboard,
  });
});

bot.command('choice', async (ctx) => {
  const inlineKeyboard = new InlineKeyboard()
    .text('1', 'button-1')
    .row()
    .text('2', 'button-2')
    .row()
    .text('3', 'button-3');

  await ctx.reply('Выберите цифру', {
    reply_markup: inlineKeyboard,
  });
});

bot.callbackQuery(/button-[1-3]/, async (ctx) => {
  await ctx.answerCallbackQuery();
  const digit = String(ctx.callbackQuery.data).slice(7);
  await ctx.reply(`Вы выбрали цифру ${digit}`);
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

bot.command('id').filter(
  (ctx) => {
    return ctx.from?.id === Number(process.env.ADMIN_TG_ID);
  },
  async (ctx) => {
    await ctx.reply(`Привет, админ! Твой ID: ${ctx.from.id}`);
  },
);

bot.command('id', async (ctx) => {
  await ctx.reply(`Ваш ID: ${ctx.from.id}`);
});

bot.command('mood', async (ctx) => {
  const moodLabels = ['Хорошо', 'Норм', 'Плохо'];
  const rows = moodLabels.map((label) => {
    return [Keyboard.text(label)];
  });

  const keyboard = Keyboard.from(rows).resized().placeholder('Надеюсь всё хорошо...').oneTime();
  await ctx.reply('Как настроение?', {
    reply_markup: keyboard,
  });
});

bot.command('share', async (ctx) => {
  const shareKeyboard = new Keyboard()
    .requestContact('Контакт')
    .requestLocation('Гео')
    .requestPoll('Опрос')
    .resized()
    .placeholder('Выбери вариант')
    .oneTime();

  await ctx.reply('Чем поделишься?', {
    reply_markup: shareKeyboard,
  });
});

bot.on(':location', async (ctx) => {
  await ctx.reply('Не завидую...');
});

bot.on(':contact', async (ctx) => {
  await ctx.reply('Красивый номер!');
});

bot.on(':poll', async (ctx) => {
  await ctx.reply('Интересно...');
});

bot.on('msg:media', async (ctx) => {
  return ctx.reply('Получил файл. Расскладываю на биты...');
});

const phrasesForVoiceHandler = [
  'Слышу вас. Уже расшифровываю...',
  'Слышу вас. Запускаю транскрибацию — вербализую аудиопоток в текст.',
  'Войс получен. Декодирую речь и бережно переношу её в буквенную форму.',
  'Аудио зафиксировано. Произвожу спич-ту-текст, не переключайтесь.',
  'Улавливаю интонации и лексику. Секунда — и вы получите расшифровку.',
  'Голосовое принято. Активирую распознавание речи, дабы ничего не упустить.',
  'Слушаю вдумчиво. Транскрибирую сказанное, сохраняя смысл и нюансы.',
  'Аудиопослание в работе. Конвертирую вербальный поток в читаемый формат.',
  'Принял войс. Произвожу семантическую расшифровку — без потерь и искажений.',
  'Речь зафиксирована. Осуществляю перевод из аудиоформата в текстовый эквивалент.',
  'Слышу каждое слово. Деликатно расшифровываю и структурирую ваше сообщение.',
];

bot.on(':voice', async (ctx) => {
  const index = Math.floor(Math.random() * 11);
  return ctx.reply(phrasesForVoiceHandler[index]);
});

bot.on(':file', async (ctx) => {
  return ctx.reply('Духи не знают усталости!');
});

bot.hears('Хорошо', async (ctx) => {
  await ctx.reply('Круто!');
});

bot.hears('Норм', async (ctx) => {
  await ctx.reply('Надеюсь скоро будет лучше');
});

bot.hears('Плохо', async (ctx) => {
  await ctx.reply('Крепись');
});

bot.on('msg', async (ctx) => {
  await ctx.reply('Пока что можно использовать только команды из меню и прислать медиа');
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

const server = http.createServer((req, res) => {
  res.writeHead(200, {
    'Content-Type': 'text/plain',
  });

  res.end('Bot is alive!');
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, '0.0.0.0', () => {
  console.log(`HTTP server is running on port ${PORT}`);
});

bot.start();
