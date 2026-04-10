const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;

// Path to the portfolio data file relative to this server
const DATA_FILE_PATH = path.join(__dirname, '../../niral-portfolio/src/assets/data/portfolio-data.json');

app.use(cors());
app.use(bodyParser.json({ limit: '10mb' }));

// GET data
app.get('/api/data', (req, res) => {
  fs.readFile(DATA_FILE_PATH, 'utf8', (err, data) => {
    if (err) {
      console.error('Read Error:', err);
      return res.status(500).json({ error: 'Could not read data file' });
    }
    res.json(JSON.parse(data));
  });
});

// POST data (Save)
app.post('/api/data', (req, res) => {
  const newData = JSON.stringify(req.body, null, 2);
  
  // Create a backup first
  fs.copyFile(DATA_FILE_PATH, DATA_FILE_PATH + '.bak', (err) => {
    if (err) console.warn('Backup failed, proceeding anyway');
    
    fs.writeFile(DATA_FILE_PATH, newData, 'utf8', (err) => {
      if (err) {
        console.error('Write Error:', err);
        return res.status(500).json({ error: 'Could not write to data file' });
      }
      res.json({ success: true, message: 'Data saved successfully' });
    });
  });
});

app.listen(PORT, () => {
  console.log(`CMS Bridge Server running at http://localhost:${PORT}`);
});
