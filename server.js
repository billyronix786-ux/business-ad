const express = require('express');
const path = require('path');
const fs = require('fs').promises;
const cors = require('cors');
require('dotenv').config();

const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'data', 'submissions.json');

const app = express();
app.use(cors());
app.use(express.json());

// Serve the static front-end (index.html and assets)
app.use(express.static(path.join(__dirname, '/')));

// Contact API
app.post('/api/contact', async (req, res) => {
  const { name, email, message } = req.body || {};
  if (!name || !email) {
    return res.status(400).json({ error: 'Name and email are required.' });
  }

  try {
    await fs.mkdir(path.join(__dirname, 'data'), { recursive: true });
    let data = [];
    try {
      const txt = await fs.readFile(DATA_FILE, 'utf8');
      data = JSON.parse(txt || '[]');
    } catch (e) {
      data = [];
    }

    const entry = { id: Date.now(), name, email, message: message || '', createdAt: new Date().toISOString() };
    data.push(entry);
    await fs.writeFile(DATA_FILE, JSON.stringify(data, null, 2), 'utf8');

    res.json({ success: true, entry });
  } catch (err) {
    console.error('Failed to save submission', err);
    res.status(500).json({ error: 'Failed to save submission' });
  }
});

app.get('/api/submissions', async (req, res) => {
  try {
    const txt = await fs.readFile(DATA_FILE, 'utf8');
    res.json(JSON.parse(txt || '[]'));
  } catch (e) {
    res.json([]);
  }
});

app.listen(PORT, () => console.log(`Server listening on http://localhost:${PORT}`));
