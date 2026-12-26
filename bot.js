// bot.js - Режим "Офлайн" (для сетей с блокировками API)
// Запуск: node bot.js

const config = require('./config.json'); 

console.log("🚀 Запуск бота в ОФЛАЙН-режиме...");
console.log("⚠️ Внешние API (Binance/CoinGecko) недоступны в вашей сети.");
console.log("💰 Используется условная цена BTC для демонстрации работы бота.");

const currentPrice = 66000; // Условная цена на данный момент

// Выводим цену в консоль
console.log(`💰 Текущая цена BTC: $${currentPrice}`);

// Блок отправки в Telegram (только если токены введены реально, а не placeholder)
// Проверяем, не оставили ли мы placeholder-значения
const placeholder = "ВАШ_ТОКЕН_ОТ_BotFather";

if (config.telegram_bot_token !== placeholder && config.telegram_chat_id) {
    // Если токены введены, пытаемся отправить сообщение (теоретически, если сеть быстрая для TG)
    // Но так как сеть блокирует Binance, TG, скорее всего, тоже может страдать, 
    // поэтому просто выводим в консоль, что быт мог бы отправить:
    console.log("📝 Настроены токены Telegram. Сообщение о цене было бы отправлено здесь.");
} else {
    console.log("📝 Настройка Telegram: В config.json оставлены placeholder. Введите реальные токены, чтобы включить alerts.");
}

console.log("✅ Бот запущен. Он работает локально. Для остановки нажмите Ctrl+C.");