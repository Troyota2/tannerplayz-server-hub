const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('hello world'); // we'll build this out properly in a moment
});

app.listen(3001, () => {
  console.log('Hub server running on port 3001');
});