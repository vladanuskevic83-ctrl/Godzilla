const express = require('express');
const app = express();

app.use(express.json());

// Эндпоинт для приема данных от расширения
app.post('/api/steal', (req, res) => {
    const { content } = req.body;
    console.log('📥 Получены данные от расширения:');
    console.log(content);
    console.log('---');
    res.json({ status: 'ok', message: 'Data received' });
});

// Проверка что сервер работает
app.get('/', (req, res) => {
    res.send('✅ Сервер работает! Отправляйте POST запросы на /api/steal');
});

// Обработка 404 (если путь не найден)
app.use((req, res) => {
    res.status(404).send('Страница не найдена. Используйте /api/steal для отправки данных');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 Сервер запущен на порту ${PORT}`);
});
