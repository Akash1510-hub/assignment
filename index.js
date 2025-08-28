require('dotenv').config(); 
const express = require('express');
const { resolve } = require('path');
const mongoose = require('mongoose');

const app = express();
const port = process.env.PORT || 3010;

app.use(express.json());
app.use(express.static('static'));


app.get('/', (req, res) => {
  res.sendFile(resolve(__dirname, 'pages/index.html'));
});


const mongoURI = process.env.MONGO_URI;

mongoose
  .connect(mongoURI)
  .then(() => {
    console.log('✅ Connected to MongoDB');
  })
  .catch((err) => {
    console.error('❌ Error connecting to MongoDB:', err.message);
  });


app.listen(port, () => {
  console.log(`🚀 Server running at http://localhost:${port}`);
});
