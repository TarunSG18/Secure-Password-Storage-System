const express = require('express');
const path = require('path');
const app = express();

app.use(express.static(path.join(__dirname, 'src')));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'src', 'index.html'));
});

const PORT = 4200;
app.listen(PORT, () => {
  console.log(`Simple server running at http://localhost:${PORT}`);
});
