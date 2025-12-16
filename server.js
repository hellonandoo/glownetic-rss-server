// server.js
const express = require('express');
const RSSParser = require('rss-parser');
const cors = require('cors');
const app = express();
const parser = new RSSParser();
const PORT = process.env.PORT || 5000;

app.use(cors()); // ✅ penting

app.get('/get-rss', async (req, res) => {
  console.log('Request masuk dari:', req.headers['user-agent']);
  try {
    const feed = await parser.parseURL('https://editorial.femaledaily.com/blog/category/beauty/skincare/feed/');
    res.json(feed.items);
  } catch (error) {
    console.error('Gagal parse RSS:', error);
    res.status(500).send('Error parsing RSS feed');
  }
});


app.listen(PORT, () => console.log(`Server running on port ${PORT}`));


