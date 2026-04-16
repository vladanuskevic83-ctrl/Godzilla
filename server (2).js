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

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`🚀 Сервер запущен на порту ${PORT}`);
});