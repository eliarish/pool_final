const express = require('express');
const path = require('path');
const app = express();

// Render назначает порт через process.env.PORT
const PORT = process.env.PORT || 3000;

// Подключаем статические файлы (HTML, CSS, JS)
app.use(express.static(path.join(__dirname, 'pool_final')));

// Все маршруты перенаправляем на index.html
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'pool_final', 'index.html'));
});

// Запуск сервера
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
