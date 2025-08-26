const express = require('express');
const path = require('path');
const app = express();

// Render назначает порт через process.env.PORT
const PORT = process.env.PORT || 3000;

// Абсолютный путь к папке с фронтендом
const frontendPath = path.join(__dirname, 'pool_final');

// Отдаём статические файлы (HTML, CSS, JS)
app.use(express.static(frontendPath));

// Любой маршрут возвращает index.html
app.get('*', (req, res) => {
  res.sendFile(path.join(frontendPath, 'index.html'));
});

// Запуск сервера
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

