const express = require('express');
const fs = require('fs');
const path = require('path');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'messages.json');

// 中间件
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// 获取留言
app.get('/api/messages', (req, res) => {
    fs.readFile(DATA_FILE, (err, data) => {
        if (err) return res.status(500).json({ error: '读取留言失败' });
        res.json(JSON.parse(data || '[]'));
    });
});

// 添加留言
app.post('/api/messages', (req, res) => {
    const { text } = req.body;
    if (!text || !text.trim()) {
        return res.status(400).json({ error: '留言不能为空' });
    }

    fs.readFile(DATA_FILE, (err, data) => {
        let messages = [];
        if (!err && data.length > 0) {
            messages = JSON.parse(data);
        }
        const newMessage = { text: text.trim(), time: new Date().toLocaleString() };
        messages.push(newMessage);

        fs.writeFile(DATA_FILE, JSON.stringify(messages, null, 2), err => {
            if (err) return res.status(500).json({ error: '保存留言失败' });
            res.json(newMessage);
        });
    });
});

app.listen(PORT, () => {
    console.log(`留言墙运行在 http://localhost:${PORT}`);
});
