const { Bot, InlineKeyboard } = require("grammy");

const bot = new Bot("8550135425:AAGPUPOUQWIvk7CaZ9Fpexvn6sP_isAkrYc");
const userStatistics = new Map();

const menuKeyboard = new InlineKeyboard()
    .text("Начать игру", "start_game")
    .text("Статистика", "statistic");

const playKeyboard = new InlineKeyboard()
    .text("Орел", "orel")
    .text("Решка", "reshka");

const playAgainKeyboard = new InlineKeyboard()
    .text("Сыграть еще раз", "play_again");

bot.command("start", (ctx) => {
    const userId = ctx.from.id;
    if (!userStatistics.has(userId)) {
        userStatistics.set(userId, { wins: 0, losses: 0 });
    }
    ctx.reply("Привет! Я бот для игры в орла и решку.", { reply_markup: menuKeyboard });
});

bot.callbackQuery("start_game", (ctx) => {
    ctx.deleteMessage();
    ctx.answerCallbackQuery();
    ctx.reply("Выберите сторону монеты:", { reply_markup: playKeyboard });
});

bot.callbackQuery("statistic", (ctx) => {
    ctx.deleteMessage();
    ctx.answerCallbackQuery();
    const userId = ctx.from.id;
    const user = userStatistics.get(userId);
    if (user) {
        ctx.reply(`Ваша статистика:\nПобед: ${user.wins}\nПоражений: ${user.losses}`);
    } else {
        ctx.reply("Статистика не найдена.");
    }
});

bot.callbackQuery("orel", async (ctx) => {
    ctx.deleteMessage();
    ctx.answerCallbackQuery();
    const result = Math.random() < 0.5 ? "орел" : "решка";
    const userId = ctx.from.id;
    const user = userStatistics.get(userId);
    
    if (result === "орел") {
        if (user) user.wins++;
        await ctx.reply(`Выпал орел! Вы победили!`, { reply_markup: playAgainKeyboard });
    } else {
        if (user) user.losses++;
        await ctx.reply(`Выпала решка. Вы проиграли.`, { reply_markup: playAgainKeyboard });
    }
});

bot.callbackQuery("reshka", async (ctx) => {
    ctx.deleteMessage();
    ctx.answerCallbackQuery();
    const result = Math.random() < 0.5 ? "орел" : "решка";
    const userId = ctx.from.id;
    const user = userStatistics.get(userId);
    
    if (result === "решка") {
        if (user) user.wins++;
        await ctx.reply(`Выпала решка! Вы победили!`, { reply_markup: playAgainKeyboard });
    } else {
        if (user) user.losses++;
        await ctx.reply(`Выпал орел. Вы проиграли.`, { reply_markup: playAgainKeyboard });
    }
});

bot.callbackQuery("play_again", (ctx) => {
    ctx.deleteMessage();
    ctx.answerCallbackQuery();
    ctx.reply("Выберите сторону монеты:", { reply_markup: playKeyboard });
});

bot.start();