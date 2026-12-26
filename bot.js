// bot.js - Реальная работа с ценой BTC (через http модуль)
// Запуск: node bot.js

const http = require('http');
const config = require('./config.json');

console.log("🚀 Запуск бота с realesnymi ценами...");

const options = {
  hostname: 'api.binance.com',
  path: '/api/v3/ticker/price?symbol=BTCUSDT',
  method: 'GET'
};

const req = http.request(options, (res) => {
  let data = '';
  res.on('data', (chunk) => { data += chunk; });
  res.on('end', () => {
    try {
      const parsed = JSON.parse(data);
      console.log(`💰 Текущая цена BTC: $${parsed.price}`);
      
      // Попытка отправить сообщение в Telegram (если настроены данные)
      if (config.telegram_bot_token && config.telegram_chat_id && config.telegram_bot_token !== "ВАШ_ТОКЕН_ОТ_BotFather") {
        const apiUrl = `https://api.telegram.org/bot${config.telegram_bot_token}/sendMessage`;
        const sendReq = http.request({
          hostname: 'api.telegram.org',
          path: `/bot${config.telegram_bot_token}/sendMessage`,
          method: 'POST',
          headers: { 'Content-Type': 'application/json' }
        }, (sendRes) => {
          let sendData = '';
          sendRes.on('data', (chunk) => { sendData += chunk; });
          sendRes.on('end', () => console.log("📤 Сообщение отправлено в Telegram"));
        });
        sendReq.write(JSON.stringify({ chat_id: config.telegram_chat_id, text: `💰 BTC Price Update: $${parsed.price} USD` }));
        sendReq.end();
      } else {
        console.log("⚠️ Настройка Telegram: проверьте config.json, чтобы включить alerts.");
      }
    } catch (e) { console.error("❌ Ошибка парсинга:", e.message); }
  });
});

req.on('error', (e) => { console.error("❌ Сетевая ошибка:", e.message); });
req.end();
