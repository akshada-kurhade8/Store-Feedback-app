const express = require('express');
const cors = require('cors');
require('dotenv').config();

const { pool } = require('./config/database');
const authRoutes = require('./routes/auth');

const app = express();

app.use(cors());
app.use(express.json());

// routes MUST be here
app.use('/api/auth', authRoutes);

app.get('/', (req, res) => {
  res.send('API Running');
});

pool.connect()
  .then(() => console.log("DB Connected"))
  .catch(err => console.log(err));

const PORT = 5001;

app.listen(PORT, () => {
  console.log("Server running on port", PORT);
});